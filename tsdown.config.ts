const baseConfig = {
  entry: {
    'my-lib': 'index.ts'
  },
  format: ['iife'],
  outDir: 'dist-tsdown',
  globalName: 'MyLib'
}

export default [
  {
    ...baseConfig,
    outExtensions() {
      return {
        js: '.global.js'
      }
    }
  }, {
    ...baseConfig,
    minify: true,
    outExtensions() {
      return {
        js: '.global.prod.js'
      }
    }
  }
]
