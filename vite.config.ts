/// <reference types="vite-plus/test" />
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { VitePWA } from 'vite-plugin-pwa'
import { configDefaults, defineConfig, lazyPlugins } from 'vite-plus'

// https://vitejs.dev/config/
export default defineConfig({
  define: {
    // All application components use the Composition API.
    __VUE_OPTIONS_API__: false,
  },
  lint: {
    plugins: ['oxc', 'typescript', 'unicorn', 'vue', 'import'],
    jsPlugins: [
      {
        name: 'vite-plus',
        specifier: 'vite-plus/oxlint-plugin',
      },
    ],
    categories: {
      correctness: 'warn',
    },
    env: {
      builtin: true,
    },
    ignorePatterns: [
      '**/dist/**',
      '**/dist-ssr/**',
      '**/coverage/**',
      '**/.build/**',
      '**/.esbuild/**',
      '**/.history/**',
      'mobile/**/public/**',
      'mobile/.gradle',
      'mobile/android',
      'playwright-report/**',
      '.vite-ssg-temp/**',
    ],
    rules: {
      'vue/no-arrow-functions-in-watch': 'error',
      'vue/no-async-in-computed-properties': 'error',
      'vue/no-computed-properties-in-data': 'error',
      'vue/no-deprecated-data-object-declaration': 'error',
      'vue/no-deprecated-delete-set': 'error',
      'vue/no-deprecated-destroyed-lifecycle': 'error',
      'vue/no-deprecated-events-api': 'error',
      'vue/no-deprecated-model-definition': 'error',
      'vue/no-deprecated-props-default-this': 'error',
      'vue/no-deprecated-vue-config-keycodes': 'error',
      'vue/no-dupe-keys': 'error',
      'vue/no-export-in-script-setup': 'error',
      'vue/no-expose-after-await': 'error',
      'vue/no-lifecycle-after-await': 'error',
      'vue/no-reserved-component-names': 'error',
      'vue/no-reserved-keys': 'error',
      'vue/no-reserved-props': 'error',
      'vue/no-shared-component-data': 'error',
      'vue/no-side-effects-in-computed-properties': 'error',
      'vue/no-watch-after-await': 'error',
      'vue/prefer-import-from-vue': 'error',
      'vue/require-prop-type-constructor': 'error',
      'vue/require-render-return': 'error',
      'vue/require-slots-as-functions': 'error',
      'vue/return-in-computed-property': 'error',
      'vue/return-in-emits-validator': 'error',
      'vue/valid-define-emits': 'error',
      'vue/valid-define-options': 'error',
      'vue/valid-define-props': 'error',
      'vue/valid-next-tick': 'error',
      'no-array-constructor': 'error',
      'no-unused-expressions': 'error',
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
      'no-console': [
        'error',
        {
          allow: ['warn', 'error'],
        },
      ],
      'typescript/ban-ts-comment': 'error',
      'typescript/no-duplicate-enum-values': 'error',
      'typescript/no-empty-object-type': 'warn',
      'typescript/no-explicit-any': 'error',
      'typescript/no-extra-non-null-assertion': 'error',
      'typescript/no-misused-new': 'error',
      'typescript/no-namespace': 'error',
      'typescript/no-non-null-asserted-optional-chain': 'warn',
      'typescript/no-require-imports': 'error',
      'typescript/no-this-alias': 'error',
      'typescript/no-unnecessary-type-constraint': 'error',
      'typescript/no-unsafe-declaration-merging': 'error',
      'typescript/no-unsafe-function-type': 'error',
      'typescript/no-wrapper-object-types': 'error',
      'typescript/prefer-as-const': 'error',
      'typescript/prefer-namespace-keyword': 'error',
      'typescript/triple-slash-reference': 'error',
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    overrides: [
      {
        files: ['**/*.cjs'],
        rules: {
          // CommonJS configuration files use require() by design.
          'typescript/no-require-imports': 'off',
        },
      },
      {
        files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts', '**/*.vue'],
        rules: {
          'constructor-super': 'off',
          'getter-return': 'off',
          'no-class-assign': 'off',
          'no-const-assign': 'off',
          'no-dupe-class-members': 'off',
          'no-dupe-keys': 'off',
          'no-func-assign': 'off',
          'no-import-assign': 'off',
          'no-new-native-nonconstructor': 'off',
          'no-obj-calls': 'off',
          'no-redeclare': 'off',
          'no-setter-return': 'off',
          'no-this-before-super': 'off',
          'no-undef': 'off',
          'no-unreachable': 'off',
          'no-unsafe-negation': 'off',
          'no-var': 'error',
          'no-with': 'off',
          'prefer-const': 'error',
          'prefer-rest-params': 'error',
          'prefer-spread': 'error',
        },
      },
      {
        files: ['src/**/__tests__/*', '**/*.{test,spec}.{ts}'],
        rules: {
          'vitest/expect-expect': 'error',
          'vitest/no-commented-out-tests': 'error',
          'vitest/no-conditional-expect': 'error',
          'vitest/no-disabled-tests': 'warn',
          'vitest/no-focused-tests': 'error',
          'vitest/no-identical-title': 'error',
          'vitest/no-import-node-test': 'error',
          'vitest/no-interpolation-in-snapshots': 'error',
          'vitest/no-mocks-import': 'error',
          'vitest/no-standalone-expect': 'error',
          'vitest/no-unneeded-async-expect-function': 'error',
          'vitest/prefer-called-exactly-once-with': 'error',
          'vitest/require-local-test-context-for-concurrent-snapshots': 'error',
          'vitest/valid-describe-callback': 'error',
          'vitest/valid-expect': 'error',
          'vitest/valid-expect-in-promise': 'error',
          'vitest/valid-title': 'error',
        },
        plugins: ['vitest'],
      },
      {
        files: ['e2e/**/*.{test,spec}.{js,ts}'],
        rules: {
          'no-empty-pattern': 'off',
          'playwright/consistent-spacing-between-blocks': 'warn',
          'playwright/expect-expect': 'warn',
          'playwright/max-nested-describe': 'warn',
          'playwright/missing-playwright-await': 'error',
          'playwright/no-conditional-expect': 'warn',
          'playwright/no-conditional-in-test': 'warn',
          'playwright/no-duplicate-hooks': 'warn',
          'playwright/no-duplicate-slow': 'warn',
          'playwright/no-element-handle': 'warn',
          'playwright/no-eval': 'warn',
          'playwright/no-focused-test': 'error',
          'playwright/no-force-option': 'warn',
          'playwright/no-identical-title': 'warn',
          'playwright/no-nested-step': 'warn',
          'playwright/no-networkidle': 'error',
          'playwright/no-page-pause': 'warn',
          'playwright/no-skipped-test': 'warn',
          'playwright/no-standalone-expect': 'error',
          'playwright/no-unnecessary-assertions': 'error',
          'playwright/no-unsafe-references': 'error',
          'playwright/no-unused-locators': 'error',
          'playwright/no-useless-await': 'warn',
          'playwright/no-useless-not': 'warn',
          'playwright/no-wait-for-navigation': 'error',
          'playwright/no-wait-for-selector': 'warn',
          'playwright/no-wait-for-timeout': 'warn',
          'playwright/prefer-hooks-in-order': 'warn',
          'playwright/prefer-hooks-on-top': 'warn',
          'playwright/prefer-locator': 'warn',
          'playwright/prefer-to-have-count': 'warn',
          'playwright/prefer-to-have-length': 'warn',
          'playwright/prefer-web-first-assertions': 'error',
          'playwright/valid-describe-callback': 'error',
          'playwright/valid-expect': 'error',
          'playwright/valid-expect-in-promise': 'error',
          'playwright/valid-test-tags': 'error',
          'playwright/valid-title': 'error',
        },
        jsPlugins: ['eslint-plugin-playwright'],
        globals: {
          AbortController: 'readonly',
          AbortSignal: 'readonly',
          AsyncDisposableStack: 'readonly',
          atob: 'readonly',
          Blob: 'readonly',
          BroadcastChannel: 'readonly',
          btoa: 'readonly',
          ByteLengthQueuingStrategy: 'readonly',
          clearInterval: 'readonly',
          clearTimeout: 'readonly',
          CloseEvent: 'readonly',
          CompressionStream: 'readonly',
          console: 'readonly',
          CountQueuingStrategy: 'readonly',
          crypto: 'readonly',
          Crypto: 'readonly',
          CryptoKey: 'readonly',
          CustomEvent: 'readonly',
          DecompressionStream: 'readonly',
          DisposableStack: 'readonly',
          DOMException: 'readonly',
          ErrorEvent: 'readonly',
          Event: 'readonly',
          EventTarget: 'readonly',
          fetch: 'readonly',
          File: 'readonly',
          FormData: 'readonly',
          Headers: 'readonly',
          localStorage: 'readonly',
          MessageChannel: 'readonly',
          MessageEvent: 'readonly',
          MessagePort: 'readonly',
          navigator: 'readonly',
          Navigator: 'readonly',
          performance: 'readonly',
          Performance: 'readonly',
          PerformanceEntry: 'readonly',
          PerformanceMark: 'readonly',
          PerformanceMeasure: 'readonly',
          PerformanceObserver: 'readonly',
          PerformanceObserverEntryList: 'readonly',
          PerformanceResourceTiming: 'readonly',
          queueMicrotask: 'readonly',
          ReadableByteStreamController: 'readonly',
          ReadableStream: 'readonly',
          ReadableStreamBYOBReader: 'readonly',
          ReadableStreamBYOBRequest: 'readonly',
          ReadableStreamDefaultController: 'readonly',
          ReadableStreamDefaultReader: 'readonly',
          Request: 'readonly',
          Response: 'readonly',
          sessionStorage: 'readonly',
          setInterval: 'readonly',
          setTimeout: 'readonly',
          Storage: 'readonly',
          structuredClone: 'readonly',
          SubtleCrypto: 'readonly',
          SuppressedError: 'readonly',
          TextDecoder: 'readonly',
          TextDecoderStream: 'readonly',
          TextEncoder: 'readonly',
          TextEncoderStream: 'readonly',
          TransformStream: 'readonly',
          TransformStreamDefaultController: 'readonly',
          URL: 'readonly',
          URLPattern: 'readonly',
          URLSearchParams: 'readonly',
          WebAssembly: 'readonly',
          WebSocket: 'readonly',
          WritableStream: 'readonly',
          WritableStreamDefaultController: 'readonly',
          WritableStreamDefaultWriter: 'readonly',
        },
      },
    ],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    semi: false,
    singleQuote: true,
    trailingComma: 'all',
    printWidth: 80,
    sortPackageJson: false,
    sortImports: {
      groups: [
        ['builtin', 'external'],
        'components',
        'internal',
        'tests',
        ['parent', 'sibling', 'index'],
        'unknown',
      ],
      customGroups: [
        { groupName: 'components', elementNamePattern: ['./components/**'] },
        { groupName: 'tests', elementNamePattern: ['@tests', '@tests/**'] },
      ],
      internalPattern: ['@/', '@src/'],
    },
    ignorePatterns: [
      'pnpm-lock.yaml',
      'mobile/android/**',
      'mobile/.gradle/**',
      'desktop/src-tauri/target/**',
      'playwright-report/**',
      'test-results/**',
      '.vite-ssg-temp/**',
    ],
  },
  plugins: lazyPlugins(() => [
    tailwindcss(),
    vue(),
    VitePWA({
      devOptions: {
        enabled: false,
        disableRuntimeConfig: true,
      },
      registerType: 'autoUpdate',
      manifest: {
        name: 'Ethio-European Date Converter',
        short_name: 'Ethiopian Date',
        description:
          'Convert dates between Ethiopian and European calendar offline.',
        background_color: '#fff', // Background colour for flattened icons. `string`
        theme_color: '#157878', // Theme color for browser chrome. `string`
        display: 'standalone', // Android display: "browser" or "standalone". `string`
        orientation: 'portrait', // Android orientation: "portrait" or "landscape". `string`
        start_url: '/', // Android start application's URL. `string` todo: /?homescreen=1 not getting serviceworker
        icons: [
          {
            src: '/icons-b23883c8/android-chrome-36x36.png',
            sizes: '36x36',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-48x48.png',
            sizes: '48x48',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-72x72.png',
            sizes: '72x72',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-96x96.png',
            sizes: '96x96',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-144x144.png',
            sizes: '144x144',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-256x256.png',
            sizes: '256x256',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-384x384.png',
            sizes: '384x384',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/android-chrome-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons-b23883c8/icons.svg',
            sizes: 'any',
            type: 'image/svg+xml',
          },
          {
            src: '/icons-b23883c8/windows11/LargeTile.scale-100.png',
            sizes: '310x310',
          },
          {
            src: '/icons-b23883c8/windows11/LargeTile.scale-125.png',
            sizes: '388x388',
          },
          {
            src: '/icons-b23883c8/windows11/LargeTile.scale-150.png',
            sizes: '465x465',
          },
          {
            src: '/icons-b23883c8/windows11/LargeTile.scale-200.png',
            sizes: '620x620',
          },
          {
            src: '/icons-b23883c8/windows11/LargeTile.scale-400.png',
            sizes: '1240x1240',
          },
          {
            src: '/icons-b23883c8/android/android-launchericon-512-512.png',
            sizes: '512x512',
          },
          {
            src: '/icons-b23883c8/android/android-launchericon-192-192.png',
            sizes: '192x192',
          },
          {
            src: '/icons-b23883c8/android/android-launchericon-144-144.png',
            sizes: '144x144',
          },
          {
            src: '/icons-b23883c8/android/android-launchericon-96-96.png',
            sizes: '96x96',
          },
          {
            src: '/icons-b23883c8/android/android-launchericon-72-72.png',
            sizes: '72x72',
          },
          {
            src: '/icons-b23883c8/android/android-launchericon-48-48.png',
            sizes: '48x48',
          },
          {
            src: '/icons-b23883c8/ios/16.png',
            sizes: '16x16',
          },
          {
            src: '/icons-b23883c8/ios/20.png',
            sizes: '20x20',
          },
          {
            src: '/icons-b23883c8/ios/29.png',
            sizes: '29x29',
          },
          {
            src: '/icons-b23883c8/ios/32.png',
            sizes: '32x32',
          },
          {
            src: '/icons-b23883c8/ios/40.png',
            sizes: '40x40',
          },
          {
            src: '/icons-b23883c8/ios/50.png',
            sizes: '50x50',
          },
          {
            src: '/icons-b23883c8/ios/57.png',
            sizes: '57x57',
          },
          {
            src: '/icons-b23883c8/ios/58.png',
            sizes: '58x58',
          },
          {
            src: '/icons-b23883c8/ios/60.png',
            sizes: '60x60',
          },
          {
            src: '/icons-b23883c8/ios/64.png',
            sizes: '64x64',
          },
          {
            src: '/icons-b23883c8/ios/72.png',
            sizes: '72x72',
          },
          {
            src: '/icons-b23883c8/ios/76.png',
            sizes: '76x76',
          },
          {
            src: '/icons-b23883c8/ios/80.png',
            sizes: '80x80',
          },
          {
            src: '/icons-b23883c8/ios/87.png',
            sizes: '87x87',
          },
          {
            src: '/icons-b23883c8/ios/100.png',
            sizes: '100x100',
          },
          {
            src: '/icons-b23883c8/ios/114.png',
            sizes: '114x114',
          },
          {
            src: '/icons-b23883c8/ios/120.png',
            sizes: '120x120',
          },
          {
            src: '/icons-b23883c8/ios/128.png',
            sizes: '128x128',
          },
          {
            src: '/icons-b23883c8/ios/144.png',
            sizes: '144x144',
          },
          {
            src: '/icons-b23883c8/ios/152.png',
            sizes: '152x152',
          },
          {
            src: '/icons-b23883c8/ios/167.png',
            sizes: '167x167',
          },
          {
            src: '/icons-b23883c8/ios/180.png',
            sizes: '180x180',
          },
          {
            src: '/icons-b23883c8/ios/192.png',
            sizes: '192x192',
          },
          {
            src: '/icons-b23883c8/ios/256.png',
            sizes: '256x256',
          },
          {
            src: '/icons-b23883c8/ios/512.png',
            sizes: '512x512',
          },
          {
            src: '/icons-b23883c8/ios/1024.png',
            sizes: '1024x1024',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x48.png',
            sizes: '48x48',
            purpose: 'maskable',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x72.png',
            sizes: '72x72',
            purpose: 'maskable',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x96.png',
            sizes: '96x96',
            purpose: 'maskable',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x128.png',
            sizes: '128x128',
            purpose: 'maskable',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x192.png',
            sizes: '192x192',
            purpose: 'maskable',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x384.png',
            sizes: '384x384',
            purpose: 'maskable',
          },
          {
            src: './icons-b23883c8/maskable/maskable_icon_x512.png',
            sizes: '512x512',
            purpose: 'maskable',
          },
        ],
        categories: ['utilities'],
      },
    }),
  ]),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    assetsInlineLimit: 512,
    // Tauri uses Chromium on Windows and WebKit on macOS and Linux
    target: process.env.TAURI_PLATFORM
      ? process.env.TAURI_PLATFORM == 'windows'
        ? 'chrome105'
        : 'safari13'
      : undefined,
    // don't minify for debug builds
    minify: process.env.TAURI_DEBUG ? false : undefined,
    // produce sourcemaps for debug builds
    sourcemap: process.env.TAURI_DEBUG
      ? true
      : process.env.TAURI_PLATFORM
        ? false
        : undefined,
  },
  test: {
    exclude: [
      ...configDefaults.exclude,
      '.gradle',
      'mobile',
      '.cache',
      'packages',
      'e2e',
    ],
    root: fileURLToPath(new URL('./', import.meta.url)),
  },
  base: process.env.BASE_URL, // github pages root url
  // prevent vite from obscuring rust errors
  clearScreen: process.env.TAURI_PLATFORM ? false : undefined,
})
