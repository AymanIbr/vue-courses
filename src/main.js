import { createApp } from 'vue'
import App from './App.vue'

import './assets/style.css';

createApp(App).mount('#app')





// install tailwindcss
//1- npm install tailwindcss @tailwindcss/vite

// 2- vite.config.js
// import tailwindcss from '@tailwindcss/vite'

// 3- add to plugins
// plugins: [vue(), tailwindcss()]

// 4- create style.css
// @tailwind base;
// 5- import style.css in main.js




// ******  Api Mocking with json-server *******
// 1-  npm i --save-dev json-server@0.17.4
// use json-server to create a fake REST API, because we don't have a real backend to work with.
//  It allows us to simulate API calls and test our frontend application without needing a real server.
// 2- in package.json, add a script to start the json-server
//     "server": "json-server --watch db.json --delay=3000 --port 3001"
// 3- create a db.json file
// 4- run the server
// npm run server


// Package lucide icons
//https://lucide.dev/guide/vue/
// npm install @lucide/vue
