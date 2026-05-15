const baseConfig = {
  entry: {
    'my-lib': 'index.ts'
  },
  format: ['iife'],
  outDir: 'dist-tsup',
  globalName: 'MyLib'
}

export default [
  {
    ...baseConfig
  }, {
    ...baseConfig,
    minify: true,
    outExtension() {
      return {
        js: '.global.prod.js'
      }
    }
  }
]