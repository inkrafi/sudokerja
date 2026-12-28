import { defineConfig } from '@playwright/test'
const papan='http://127.0.0.1:4186'
const game='http://127.0.0.1:4187'
export default defineConfig({
  testMatch:['papan.spec.js','game.spec.js'],
  timeout:90000,
  workers:1,
  use:{
    actionTimeout:12000,
    launchOptions:{
      executablePath:process.env.CHROMIUM_BIN||undefined,
      ...(process.env.SOFT_GL?{args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}:{}),
    }
  },
  projects:[
    {name:'papan lokal',testMatch:'papan.spec.js',use:{baseURL:papan}},
    {name:'game',testMatch:'game.spec.js',use:{baseURL:game}}
  ],
  webServer:[
    {command:'node server.js',env:{PORT:'4186',UJI:'1'},url:papan,reuseExistingServer:false},
    {command:'python3 -m http.server 4187 --bind 127.0.0.1',cwd:'..',url:game,reuseExistingServer:false}
  ]
})
