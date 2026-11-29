import { defineConfig } from 'vite-plus'

import packageJson from './package.json'

export default defineConfig({
  base: './',
  pack: {
    entry: { [packageJson.name]: './src/ethiopianCalendarDateConverter.ts' },
    tsconfig: 'tsconfig.json',
    format: ['esm', 'cjs', 'iife'],
    platform: 'neutral',
    // Preserve the browser targets used by the previous Vite library builds.
    target: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    minify: true,
    dts: true,
    globalName: packageJson.name.replace(/-./g, (char) =>
      char[1].toUpperCase(),
    ),
    outExtensions: ({ format }) => ({
      js: format === 'es' ? '.mjs' : format === 'cjs' ? '.cjs' : '.js',
      dts: format === 'cjs' ? '.d.cts' : '.d.ts',
    }),
  },
})
