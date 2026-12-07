import { defineConfig } from 'tsdown'

// tsdown 只做转译与打包，不做类型检查。
// 双入口：lib 为宿主半（Node ESM），client 为浏览器半（CJS 闭包）。

/** 宿主半：Node 库，输出 lib/index.js。 */
const lib = {
  entry: ['src/index.ts'],
  outDir: 'lib',
  format: ['esm'],
  platform: 'node',
  target: 'es2024',
  dts: false,
  clean: true,
  fixedExtension: false,
}

/**
 * 浏览器半：产物必须是 __ModuleLoader__.load 握手格式（banner/footer/intro）。
 * 面板为纯 DOM 实现，无第三方 UI 依赖，全部内联打包。
 */
const client = {
  name: '@chixiaoming/dsh-plugin-finder/client',
  entry: { client: 'src/client/index.ts' },
  outDir: 'lib',
  format: 'cjs',
  platform: 'browser',
  dts: false,
  clean: false,
  sourcemap: true,
  outputOptions: {
    entryFileNames: 'client.js',
    banner: 'window.__ModuleLoader__.load({ id: "@chixiaoming/dsh-plugin-finder", factory: (require) => {',
    footer: 'return module.exports; } });',
    intro: 'var module = { exports: {} }; var exports = module.exports;',
  },
}

export default defineConfig([lib, client])
