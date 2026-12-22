// Optional copy of the four WebGL maps for browsers that isolate file:// textures.
const fs = require('node:fs')
const maps = {}
for (const name of ['word', 'bank', 'word-z', 'bank-z']) {
  maps[name] = 'data:image/webp;base64,' + fs.readFileSync('../sky/' + name + '.webp').toString('base64')
}
fs.writeFileSync('../sky/local.js', 'window.localClouds=' + JSON.stringify(maps) + ';\n')
