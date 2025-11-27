#!/usr/bin/env node
import { build } from 'esbuild';
import { execSync } from 'child_process';

// Run TypeScript compiler for type declarations
execSync('tsc', { stdio: 'inherit' });

const isDevelopment = process.env.NODE_ENV === 'development';

// Build all JavaScript/TypeScript files
async function buildJs(entrypoint, opts = {}) {
  try {
    await build({
      entryPoints: [entrypoint],
      outdir: 'dist',
      platform: 'browser',
      format: 'esm',
      minify: !isDevelopment,
      sourcemap: isDevelopment ? 'inline' : false,
      bundle: true,
      ...opts,
    });
    console.log(`✓ Built ${entrypoint}`);
  } catch (error) {
    console.error(`Build failed for ${entrypoint}:`, error);
    throw error;
  }
}

await Promise.all([
  buildJs('src/app.ts', { outdir: 'dist/src' }),
  buildJs('src/app-bridge.ts', {
    outdir: 'dist/src',
    external: ['@modelcontextprotocol/sdk/*'],
  }),
  buildJs('src/react/index.tsx', {
    outdir: 'dist/src/react',
    external: ['react', 'react-dom'],
  }),
]);

console.log('✓ Build complete');
