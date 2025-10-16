const { defineConfig } = require('@vue/cli-service')
const path = require('path')
const resolve = function (dir) {
  return path.join(__dirname, dir)
}

const webpack = require('webpack')
const CompressionWebpackPlugin = require('compression-webpack-plugin');
const productionGzipExtensions = ['js', 'css'];
const isProduction = process.env.NODE_ENV === 'production';
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: './',
  // 打包的目录
  outputDir: 'dist',

  // 在保存时校验格式
  lintOnSave: true,

  // 生产环境是否生成 SourceMap
  productionSourceMap: false,
  chainWebpack: (config) => {
    config.resolve.alias.set('@', resolve('src'));
  },
  configureWebpack: (config) => {
    if (isProduction) {
      config.plugins.push(
        new CompressionWebpackPlugin({
          algorithm: 'gzip',
          test: new RegExp('\\.(' + productionGzipExtensions.join('|') + ')$'),
          threshold: 10240,
          minRatio: 0.8
        })
      );
    }
  },
  devServer: {
    headers: {
      // 'Access-Control-Allow-Origin': 'http://localhost:3000',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS,PUT,DELETE,FETCH',
      'Access-Control-Allow-Headers':
        'DNT,User-Agent,X-Requested-With,If-Modified-Since,Cache-Control,Content-Type,Range,Authorization,token,source'
    },
    open: false, // 启动服务后是否打开浏览器
    port: 7002, // 服务端口
    proxy: {
      '/api': {
        // target: 'https://192.168.1.88:9012',
        // target: 'http://192.168.1.133:8000',
        target: 'https://sop-test.sungrow.cn:8889',
        // target: 'https://ucenter.teamhelper.cn',
        // target: 'http://localhost:3000', // todo 微前端webpack 需要代理到主基座应用
        ws: true,
        changeOrigin: true,
        pathRewrite: {
          '^/api': ''
        }
      }
    }
  }
});
