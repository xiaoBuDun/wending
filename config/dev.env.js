'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
  NODE_ENV: '"development"',
  APP_BASE_URL: '"http://api.dev.wq66.vip"',
  APP_WS_URL: '"ws://api.dev.wq66.vip/websocket"'
})
