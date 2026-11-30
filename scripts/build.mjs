// Builds the site and its Pagefind search index.
//
// Pagefind indexes the HTML that `next build` writes. On Vercel, Next.js builds
// through an adapter (NEXT_ADAPTER_PATH) that copies public/ to the deployment
// while `next build` is still running, so an index written afterwards would be
// left out, and the HTML is no longer in .next/server/app by then. In that case
// build without the adapter first to create the index, then build for real.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);

function run(bin, args, env = process.env) {
    const { status, error } = spawnSync(process.execPath, [bin, ...args], { stdio: 'inherit', env });
    if (error) {
        throw error;
    }
    if (status !== 0) {
        process.exit(status ?? 1);
    }
}

const nextBin = require.resolve('next/dist/bin/next');
const pagefindBin = fileURLToPath(new URL('runner/bin.cjs', import.meta.resolve('pagefind')));
const { NEXT_ADAPTER_PATH, ...plainEnv } = process.env;

rmSync('public/_pagefind', { recursive: true, force: true });
run(nextBin, ['build', '--webpack'], plainEnv);
run(pagefindBin, ['--site', '.next/server/app', '--output-path', 'public/_pagefind']);

if (NEXT_ADAPTER_PATH) {
    run(nextBin, ['build', '--webpack']);
}
