// Runs Vitest from the real casing of the project folder. On Windows a terminal opened at "d:\..." (lower-case drive,
// e.g. VS Code) makes Vitest load its modules twice (once as d:\, once as D:\) and every test file fails with
// "Cannot read properties of undefined (reading 'config')". So: switch to the real path and load Vitest from there.
import { realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = realpathSync.native(fileURLToPath(new URL('..', import.meta.url)))
process.chdir(root)

const require = createRequire(join(root, 'package.json'))
const { startVitest } = await import(pathToFileURL(require.resolve('vitest/node')).href)
const vitest = await startVitest('test', process.argv.slice(2), { run: true, root })
await vitest?.close()
if (!vitest || vitest.state.getCountOfFailedTests() > 0 || vitest.state.getUnhandledErrors().length > 0) {
  process.exitCode = 1
}
