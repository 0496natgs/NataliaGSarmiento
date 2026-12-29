import { promises } from "fs"
import path from "path"
import esbuild from "esbuild"
import { styleText } from "util"
import { sassPlugin } from "esbuild-sass-plugin"
import fs from "fs"
import { intro, outro, select, text } from "@clack/prompts"
import { rm } from "fs/promises"
import chokidar from "chokidar"
import prettyBytes from "pretty-bytes"
import { execSync, spawnSync } from "child_process"
import http from "http"
import serveHandler from "serve-handler"
import { WebSocketServer } from "ws"
import { randomUUID } from "crypto"
import { Mutex } from "async-mutex"
import { CreateArgv } from "./args.js"
import { globby } from "globby"
import {
  clashingFiles,
  exitIfCancel,
  escapePath,
  gitPull,
  gitQuiet,
  popContentFolder,
  stashContentFolder,
  symlinkOrCopy,
  unresolvedFiles,
} from "./helpers.js"
import {
  handlePluginRestore,
  handlePluginCheck,
  handlePluginResolve,
} from "./plugin-git-handlers.js"
import {
  configExists,
  createConfigFromDefault,
  createConfigFromTemplate,
  readPluginsJson,
  writePluginsJson,
  extractPluginName,
  updateGlobalConfig,
  LOCKFILE_PATH,
} from "./plugin-data.js"
import {
  UPSTREAM_NAME,
  QUARTZ_SOURCE_BRANCH,
  QUARTZ_SOURCE_REPO,
  ORIGIN_NAME,
  version,
  fp,
  cacheFile,
  cwd,
} from "./constants.js"

/**
 * Resolve content directory path
 * @param contentPath path to resolve
 */
function resolveContentPath(contentPath) {
  if (path.isAbsolute(contentPath)) return path.relative(cwd, contentPath)
  return path.join(cwd, contentPath)
}

/**
 * Handles `npx quartz create`
 * @param {*} argv arguments for `create`
 */
export async function handleCreate(argv) {
  console.log()
  intro(styleText(["bgGreen", "black"], ` Quartz v${version} `))
  const contentFolder = resolveContentPath(argv.directory)
  let setupStrategy = argv.strategy?.toLowerCase()
  let linkResolutionStrategy = argv.links?.toLowerCase()
  const sourceDirectory = argv.source
  let template = argv.template?.toLowerCase()
  let baseUrl = argv.baseUrl

  // If all cmd arguments were provided, check if they're valid
  if (setupStrategy && linkResolutionStrategy) {
    // If setup isn't, "new", source argument is required
    if (setupStrategy !== "new") {
      // Error handling
      if (!sourceDirectory) {
        outro(
          styleText(
            "red",
            `Setup strategies (arg '${styleText(
              "yellow",
              `-${CreateArgv.strategy.alias[0]}`,
            )}') other than '${styleText(
              "yellow",
              "new",
            )}' require content folder argument ('${styleText(
              "yellow",
              `-${CreateArgv.source.alias[0]}`,
            )}') to be set`,
          ),
        )
        process.exit(1)
      } else {
        if (!fs.existsSync(sourceDirectory)) {
          outro(
            styleText(
              "red",
              `Input directory to copy/symlink 'content' from not found ('${styleText(
                "yellow",
                sourceDirectory,
              )}', invalid argument "${styleText("yellow", `-${CreateArgv.source.alias[0]}`)})`,
            ),
          )
          process.exit(1)
        } else if (!fs.lstatSync(sourceDirectory).isDirectory()) {
          outro(
            styleText(
              "red",
              `Source directory to copy/symlink 'content' from is not a directory (found file at '${styleText(
                "yellow",
                sourceDirectory,
              )}', invalid argument ${styleText("yellow", `-${CreateArgv.source.alias[0]}`)}")`,
            ),
          )
          process.exit(1)
        }
      }
    }
  }

  // Template selection
  if (!template) {
    template = exitIfCancel(
      await select({
        message: "Choose a template for your Quartz configuration",
        options: [
          { value: "default", label: "Default", hint: "clean Quartz setup with sensible defaults" },
          {
            value: "obsidian",
            label: "Obsidian",
            hint: "optimized for Obsidian vaults with full OFM support",
          },
          {
            value: "ttrpg",
            label: "TTRPG",
            hint: "Obsidian + map plugin + ITS Theme for D&D/TTRPG wikis",
          },
          {
            value: "blog",
            label: "Blog",
            hint: "recent notes and comments enabled for blogging",
          },
        ],
      }),
    )
  }
  // Use cli process if cmd args werent provided
  if (!setupStrategy) {
    setupStrategy = exitIfCancel(
      await select({
        message: `Choose how to initialize the content in \`${contentFolder}\``,
        options: [
          { value: "new", label: "Empty Quartz" },
          { value: "copy", label: "Copy an existing folder", hint: "overwrites `content`" },
          {
            value: "symlink",
            label: "Symlink an existing folder",
            hint: "don't select this unless you know what you are doing!",
          },
        ],
      }),
    )
  }

  async function rmContentFolder() {
    const contentStat = await fs.promises.lstat(contentFolder)
    if (contentStat.isSymbolicLink()) {
      await fs.promises.unlink(contentFolder)
    } else {
      await rm(contentFolder, { recursive: true, force: true })
    }
  }

  const gitkeepPath = path.join(contentFolder, ".gitkeep")
  if (fs.existsSync(gitkeepPath)) {
    await fs.promises.unlink(gitkeepPath)
  }
  if (setupStrategy === "copy" || setupStrategy === "symlink") {
    let originalFolder = sourceDirectory

    // If input directory was not passed, use cli
    if (!sourceDirectory) {
      originalFolder = escapePath(
        exitIfCancel(
          await text({
            message: "Enter the full path to existing content folder",
            placeholder:
              "On most terminal emulators, you can drag and drop a folder into the window and it will paste the full path",
            validate(fp) {
              const fullPath = escapePath(fp)
              if (!fs.existsSync(fullPath)) {
                return "The given path doesn't exist"
              } else if (!fs.lstatSync(fullPath).isDirectory()) {
                return "The given path is not a folder"
              }
            },
          }),
        ),
      )
    }

    await rmContentFolder()
    if (setupStrategy === "copy") {
      await fs.promises.cp(originalFolder, contentFolder, {
        recursive: true,
        preserveTimestamps: true,
      })
    } else if (setupStrategy === "symlink") {
      await symlinkOrCopy(originalFolder, contentFolder)
    }
  } else if (setupStrategy === "new") {
    await fs.promises.writeFile(
      path.join(contentFolder, "index.md"),
      `---
title: Welcome to Quartz
---

This is a blank Quartz installation.
See the [documentation](https://quartz.jzhao.xyz) for how to get started.
`,
    )
  }

  // Obsidian and TTRPG templates auto-set link resolution to "shortest"
  const skipLinkPrompt = template === "obsidian" || template === "ttrpg"
  if (skipLinkPrompt) {
    linkResolutionStrategy = "shortest"
  }

  // Use cli process if cmd args werent provided
  if (!linkResolutionStrategy) {
    // get a preferred link resolution strategy
    linkResolutionStrategy = exitIfCancel(
      await select({
        message: `Choose how Quartz should resolve links in your content. This should match Obsidian's link format. You can change this later in \`quartz.config.yaml\`.`,
        options: [
          {
            value: "shortest",
            label: "Treat links as shortest path",
            hint: "(default)",
          },
          {
            value: "absolute",
            label: "Treat links as absolute path",
          },
          {
            value: "relative",
            label: "Treat links as relative paths",
          },
        ],
      }),
    )
  }

  // Base URL prompt
  if (!baseUrl) {
    baseUrl = exitIfCancel(
      await text({
        message: "Enter the base URL for your Quartz site (e.g. mysite.github.io/quartz)",
        placeholder: "mysite.github.io",
        validate(value) {
          if (!value || value.trim().length === 0) {
            return "Base URL cannot be empty"
          }
        },
      }),
    )
  }

  // Strip protocol prefix if user included it
  baseUrl = baseUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")

  if (template && template !== "default") {
    createConfigFromTemplate(template)
    console.log(styleText("green", `Created quartz.config.yaml from '${template}' template`))
  } else {
    createConfigFromTemplate("default")
    console.log(styleText("green", "Created quartz.config.yaml from defaults"))
  }

  // Update markdownLinkResolution in the crawl-links plugin options via YAML config
  const json = readPluginsJson()
  if (json?.plugins) {
    const crawlLinksIndex = json.plugins.findIndex(
      (p) => extractPluginName(p.source) === "crawl-links",
    )
    if (crawlLinksIndex !== -1) {
      json.plugins[crawlLinksIndex].options = {
        ...json.plugins[crawlLinksIndex].options,
        markdownLinkResolution: linkResolutionStrategy,
      }
      writePluginsJson(json)
    }
  }

  // Update baseUrl in configuration
  updateGlobalConfig({ baseUrl })

  // install plugins referenced in the template config
  await handlePluginResolve()

  // setup remote
  execSync(`git remote show upstream || git remote add upstream ${QUARTZ_SOURCE_REPO}`, {
    stdio: "ignore",
  })

  outro(`You're all set! Not sure what to do next? Try:
  • Customizing Quartz a bit more by editing \`quartz.config.yaml\`
  • Running \`npx quartz build --serve\` to preview your Quartz locally
  • Hosting your Quartz online (see: https://quartz.jzhao.xyz/hosting)
`)
}

/**
 * Handles `npx quartz build`
 * @param {*} argv arguments for `build`
 */
export async function handleBuild(argv) {
  if (argv.concurrency !== undefined && argv.concurrency < 1) {
    console.error("Concurrency must be at least 1")
    process.exit(1)
  }

  if (argv.serve) {
    argv.watch = true
  }

  console.log(`\n${styleText(["bgGreen", "black"], ` Quartz v${version} `)} \n`)
  const ctx = await esbuild.context({
    entryPoints: [fp],
    outfile: cacheFile,
    bundle: true,
    keepNames: true,
    minifyWhitespace: true,
    minifySyntax: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    jsxImportSource: "preact",
    packages: "external",
    metafile: true,
    sourcemap: true,
    sourcesContent: false,
    logOverride: {
      "direct-eval": "silent",
      "equals-negative-zero": "silent",
      "duplicate-object-key": "silent",
    },
    plugins: [
      sassPlugin({
        type: "css-text",
        cssImports: true,
      }),
      sassPlugin({
        filter: /\.inline\.scss$/,
        type: "css",
        cssImports: true,
      }),
      {
        name: "inline-script-loader",
        setup(build) {
          build.onLoad({ filter: /\.inline\.(ts|js)$/ }, async (args) => {
            let text = await promises.readFile(args.path, "utf8")

            // remove default exports that we manually inserted
            text = text.replace("export default", "")
            text = text.replace("export", "")

            const sourcefile = path.relative(path.resolve("."), args.path)
            const resolveDir = path.dirname(sourcefile)
            const transpiled = await esbuild.build({
              stdin: {
                contents: text,
                loader: "ts",
                resolveDir,
                sourcefile,
              },
              write: false,
              bundle: true,
              minify: true,
              platform: "browser",
              format: "esm",
            })
            const rawMod = transpiled.outputFiles[0].text
            return {
              contents: rawMod,
              loader: "text",
            }
          })
        },
      },
    ],
  })

  const buildMutex = new Mutex()
  let lastBuildMs = 0
  let cleanupBuild = null
  const build = async (clientRefresh) => {
    const buildStart = new Date().getTime()
    lastBuildMs = buildStart
    const release = await buildMutex.acquire()
    if (lastBuildMs > buildStart) {
      release()
      return
    }

    if (cleanupBuild) {
      console.log(styleText("yellow", "Detected a source code change, doing a hard rebuild..."))
      await cleanupBuild()
    }

    const result = await ctx.rebuild().catch((err) => {
      console.error(
        `${styleText("red", "Failed to build Quartz.")} Check for syntax errors in your configuration or plugins.`,
      )
      console.log(`Reason: ${styleText("gray", err.message ?? String(err))}`)
      process.exit(1)
    })
    release()

    if (argv.bundleInfo) {
      const outputFileName = "quartz/.quartz-cache/transpiled-build.mjs"
      const meta = result.metafile.outputs[outputFileName]
      console.log(
        `Successfully transpiled ${Object.keys(meta.inputs).length} files (${prettyBytes(
          meta.bytes,
        )})`,
      )
      console.log(await esbuild.analyzeMetafile(result.metafile, { color: true }))
    }

    // bypass module cache
    // https://github.com/nodejs/modules/issues/307
    const { default: buildQuartz } = await import(`../../${cacheFile}?update=${randomUUID()}`)
    // ^ this import is relative, so base "cacheFile" path can't be used

    cleanupBuild = await buildQuartz(argv, buildMutex, clientRefresh)
    clientRefresh()
  }

  let clientRefresh = () => {}
  if (argv.serve) {
    const connections = []
    clientRefresh = () => connections.forEach((conn) => conn.send("rebuild"))

    if (argv.baseDir !== "" && !argv.baseDir.startsWith("/")) {
      argv.baseDir = "/" + argv.baseDir
    }

    await build(clientRefresh)
    const server = http.createServer(async (req, res) => {
      if (argv.baseDir && !req.url?.startsWith(argv.baseDir)) {
        console.log(
          styleText(
            "red",
            `[404] ${req.url} (warning: link outside of site, this is likely a Quartz bug)`,
          ),
        )
        res.writeHead(404)
        res.end()
        return
      }

      // strip baseDir prefix
      req.url = req.url?.slice(argv.baseDir.length)

      const serve = async () => {
        const release = await buildMutex.acquire()
        await serveHandler(req, res, {
          public: argv.output,
          directoryListing: false,
          headers: [
            {
              source: "**/*.*",
              headers: [{ key: "Content-Disposition", value: "inline" }],
            },
            {
              source: "**/*.webp",
              headers: [{ key: "Content-Type", value: "image/webp" }],
            },
            // fixes bug where avif images are displayed as text instead of images (future proof)
            {
              source: "**/*.avif",
              headers: [{ key: "Content-Type", value: "image/avif" }],
            },
          ],
        })
        const status = res.statusCode
        const statusString =
          status >= 200 && status < 300
            ? styleText("green", `[${status}]`)
            : styleText("red", `[${status}]`)
        console.log(statusString + styleText("gray", ` ${argv.baseDir}${req.url}`))
        release()
      }

      const redirect = (newFp) => {
        newFp = argv.baseDir + newFp
        res.writeHead(302, {
          Location: newFp,
        })
        console.log(
          styleText("yellow", "[302]") +
            styleText("gray", ` ${argv.baseDir}${req.url} -> ${newFp}`),
        )
        res.end()
      }

      let fp = req.url?.split("?")[0] ?? "/"

      // handle redirects
      if (fp.endsWith("/")) {
        // /trailing/
        // does /trailing/index.html exist? if so, serve it
        const indexFp = path.posix.join(fp, "index.html")
        if (fs.existsSync(path.posix.join(argv.output, indexFp))) {
          req.url = fp
          return serve()
        }

        // does /trailing.html exist? if so, redirect to /trailing
        let base = fp.slice(0, -1)
        if (path.extname(base) === "") {
          base += ".html"
        }
        if (fs.existsSync(path.posix.join(argv.output, base))) {
          return redirect(fp.slice(0, -1))
        }
      } else {
        // /regular
        // does /regular.html exist? if so, serve it
        let base = fp
        if (path.extname(base) === "") {
          base += ".html"
        }
        if (fs.existsSync(path.posix.join(argv.output, base))) {
          req.url = fp
          return serve()
        }

        // does /regular/index.html exist? if so, redirect to /regular/
        let indexFp = path.posix.join(fp, "index.html")
        if (fs.existsSync(path.posix.join(argv.output, indexFp))) {
          return redirect(fp + "/")
        }
      }

      return serve()
    })

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(
          `Port ${argv.port} is already in use. Try a different port with --port <number>`,
        )
        process.exit(1)
      }
      throw err
    })
    server.listen(argv.port)
    const wss = new WebSocketServer({ port: argv.wsPort })
    wss.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(
          `WebSocket port ${argv.wsPort} is already in use. Try a different port with --wsPort <number>`,
        )
        process.exit(1)
      }
      throw err
    })
    wss.on("connection", (ws) => connections.push(ws))
    console.log(
      styleText(
        "cyan",
        `Started a Quartz server listening at http://localhost:${argv.port}${argv.baseDir}`,
      ),
    )
  } else {
    await build(clientRefresh)
    ctx.dispose()
  }

  if (argv.watch) {
    const paths = await globby([
      "**/*.ts",
      "quartz/cli/*.js",
      "quartz/static/**/*",
      "**/*.tsx",
      "**/*.scss",
      "package.json",
      "quartz.config.yaml",
      "quartz.config.default.yaml",
    ])
    chokidar
      .watch(paths, { ignoreInitial: true })
      .on("add", () => build(clientRefresh))
      .on("change", () => build(clientRefresh))
      .on("unlink", () => build(clientRefresh))

    console.log(styleText("gray", "hint: exit with ctrl+c"))
  }
}

/**
 * Handles `npx quartz upgrade`
 * Upgrades the Quartz framework itself by pulling latest changes from upstream.
 * @param {*} argv arguments for `upgrade`
 */
export async function handleUpgrade(argv) {
  const contentFolder = resolveContentPath(argv.directory)
  console.log(`\n${styleText(["bgGreen", "black"], ` Quartz v${version} `)} \n`)
  console.log("Backing up your content")
  execSync(`git remote show upstream || git remote add upstream ${QUARTZ_SOURCE_REPO}`)
  await stashContentFolder(contentFolder)

  const lockfileBackup = LOCKFILE_PATH + ".bak"
  const hasLockfile = fs.existsSync(LOCKFILE_PATH)
  if (hasLockfile) {
    fs.copyFileSync(LOCKFILE_PATH, lockfileBackup)
  }

  console.log(
    "Pulling updates... you may need to resolve some `git` conflicts if you've made changes to components or plugins.",
  )

  let pullOk = false
  try {
    gitPull(UPSTREAM_NAME, QUARTZ_SOURCE_BRANCH)
    pullOk = true
  } catch {
    if (hasLockfile) {
      try {
        fs.copyFileSync(lockfileBackup, LOCKFILE_PATH)
        execSync(`git add ${LOCKFILE_PATH}`)
        const remaining = execSync("git diff --name-only --diff-filter=U", {
          encoding: "utf-8",
        }).trim()
        if (remaining.length === 0) {
          execSync("git commit --no-edit")
          pullOk = true
          console.log(styleText("cyan", "Resolved quartz.lock.json merge conflict automatically."))
        }
      } catch {
        // Could not auto-resolve, fall through to manual resolution
      }
    }

    if (!pullOk) {
      console.log(
        styleText("red", "An error occurred while pulling updates.") +
          "\nCheck your network connection and git credentials. If you see merge conflicts, resolve them manually and run `npx quartz sync --no-pull`.",
      )
      await popContentFolder(contentFolder)
      if (fs.existsSync(lockfileBackup)) fs.unlinkSync(lockfileBackup)
      return
    }
  }

  if (hasLockfile && fs.existsSync(lockfileBackup)) {
    fs.copyFileSync(lockfileBackup, LOCKFILE_PATH)
    fs.unlinkSync(lockfileBackup)
  }

  await popContentFolder(contentFolder)

  // Read the new version after pulling
  const newPkg = JSON.parse(fs.readFileSync("./package.json").toString())
  const newVersion = newPkg.version
  if (newVersion !== version) {
    console.log(styleText("cyan", `Upgraded Quartz: v${version} → v${newVersion}`))
  } else {
    console.log(styleText("gray", `Quartz is already up to date (v${version})`))
  }

  console.log("Ensuring dependencies are up to date")

  /*
  On Windows, if the command `npm` is really `npm.cmd', this call fails
  as it will be unable to find `npm`. This is often the case on systems
  where `npm` is installed via a package manager.

  This means `npx quartz upgrade` will not actually update dependencies
  on Windows, without a manual `npm i` from the caller.

  However, by spawning a shell, we are able to call `npm.cmd`.
  See: https://nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows
  */

  const opts = { stdio: "inherit" }
  if (process.platform === "win32") {
    opts.shell = true
  }

  const res = spawnSync("npm", ["i"], opts)
  if (res.status === 0) {
    console.log(styleText("green", "Dependencies updated!"))
  } else {
    console.log(
      styleText("red", "An error occurred while installing dependencies.") +
        "\nTry running `npm install` manually to see detailed errors.",
    )
  }

  console.log("Restoring plugins from lockfile...")
  await handlePluginRestore()

  console.log("Checking plugin compatibility...")
  await handlePluginCheck()

  console.log(styleText("green", "Done!"))
}

/**
 * Handles `npx quartz restore`
 * @param {*} argv arguments for `restore`
 */
export async function handleRestore(argv) {
  const contentFolder = resolveContentPath(argv.directory)
  await popContentFolder(contentFolder)
}

/** Ends a sync that could not finish, saying why. Nothing has been sent to GitHub at that point. */
function stopSync(...lines) {
  console.log(styleText("red", "\nNothing was published."))
  for (const line of lines) console.log(line)
  process.exitCode = 1
}

/**
 * Handles `npx quartz sync`
 *
 * This site is also edited on github.com, so sync works differently from the original Quartz one:
 * it saves this computer's changes, combines them with GitHub's and only then publishes. It never
 * puts old copies of the pages back and never forces the push, so it cannot erase an online edit.
 * (If `content` is a link to another folder, that folder is still taken as the good copy.)
 * @param {*} argv arguments for `sync`
 */
export async function handleSync(argv) {
  const contentFolder = resolveContentPath(argv.directory)
  console.log(`\n${styleText(["bgGreen", "black"], ` Quartz v${version} `)}\n`)

  const unresolved = unresolvedFiles()
  if (unresolved.length > 0) {
    stopSync(
      "These files were edited in two places and are still waiting for you to combine them:",
      ...unresolved.map((file) => `  - ${file}`),
      "Keep the text you want, delete the lines that start with <<<<<<<, ======= and >>>>>>>, and run",
      "`npx quartz sync` again. To go back to how your page was before, run `git merge --abort`.",
    )
    return
  }

  const contentStat = await fs.promises.lstat(contentFolder)
  const isLinked = contentStat.isSymbolicLink()

  if (argv.commit) {
    console.log("Saving your changes")
    if (isLinked) {
      const linkTarg = await fs.promises.readlink(contentFolder)
      console.log(styleText("yellow", "Detected symlink, trying to dereference before committing"))

      // stash symlink file
      await stashContentFolder(contentFolder)

      // follow symlink and copy content
      await fs.promises.cp(linkTarg, contentFolder, {
        recursive: true,
        preserveTimestamps: true,
      })
    }

    const currentTimestamp = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    })
    const commitMessage = argv.message ?? `Quartz sync: ${currentTimestamp}`
    const added = spawnSync("git", ["add", "."], { stdio: "inherit" }).status === 0
    const combining = gitQuiet("rev-parse", "-q", "--verify", "MERGE_HEAD").ok
    const nothingNew = added && !combining && gitQuiet("diff", "--cached", "--quiet").ok
    const saved =
      nothingNew ||
      (added &&
        spawnSync("git", ["commit", "-m", commitMessage], { stdio: "inherit" }).status === 0)

    if (isLinked) {
      // put symlink back
      await popContentFolder(contentFolder)
    }

    if (nothingNew) console.log("No new changes on this computer")
    if (!saved) {
      stopSync("Git could not save your changes; the reason is above. Your files are untouched.")
      return
    }
  }

  if (argv.pull) {
    console.log("Getting the changes made on GitHub")
    // The pages stay in place, so git can combine both versions. Only a linked folder has to be
    // moved out of the way.
    if (isLinked) await stashContentFolder(contentFolder)
    let pulled = false
    let clashes = []
    try {
      gitPull(ORIGIN_NAME, QUARTZ_SOURCE_BRANCH, { autostash: isLinked })
      pulled = true
    } catch {
      clashes = clashingFiles()
      if (clashes.length > 0) gitQuiet("merge", "--abort")
    }
    if (isLinked) await popContentFolder(contentFolder)

    if (clashes.length > 0) {
      stopSync(
        "The same part of these files was edited here and on GitHub:",
        ...clashes.map((file) => `  - ${file}`),
        "Both versions are safe: yours on this computer, the other one on GitHub.",
        "To combine them, run `git pull --no-rebase`, open each file, keep the text you want, delete the",
        "lines that start with <<<<<<<, ======= and >>>>>>>, and run `npx quartz sync` again.",
      )
      return
    }
    if (!pulled) {
      stopSync(
        "The changes from GitHub could not be downloaded; the reason is above.",
        "Check your connection and that you are signed in. Your changes are safe on this computer.",
      )
      return
    }
  }

  if (argv.push) {
    console.log("Publishing your changes")
    const currentBranch = execSync("git rev-parse --abbrev-ref HEAD").toString().trim()
    const res = spawnSync("git", ["push", "-u", ORIGIN_NAME, currentBranch], {
      stdio: "inherit",
    })
    if (res.status !== 0) {
      stopSync(
        "GitHub did not accept the changes; the reason is above. They are safe on this computer.",
        "If it says `rejected`, GitHub has newer changes: run `npx quartz sync`, without `--no-pull`.",
      )
      return
    }
  }

  console.log(styleText("green", "Done!"))
}
