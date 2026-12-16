module.exports = {
  apps: [{
    name: 'vahidgoudini',
    cwd: __dirname,
    script: 'node_modules/next/dist/bin/next',
    args: 'start -p 3000 -H 127.0.0.1',
    env: { NODE_ENV: 'production' },
    max_memory_restart: '500M'
  }]
}
