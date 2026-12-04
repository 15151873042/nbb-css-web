import "./assets/main.css";

import { createApp } from 'vue'
import App from './App.vue'

import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

import Cookies from 'js-cookie';


// 引入SVG图标注册脚本
import "virtual:svg-icons-register";

const app = createApp(App)

app.use(ElementPlus)

app.mount('#app')
