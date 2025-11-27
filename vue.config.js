module.exports = {
  devServer: {
    proxy: {
      '/api': {
        target: 'http://api.wq11.cc',   // 后端地址
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  }
}