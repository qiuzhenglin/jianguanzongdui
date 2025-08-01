import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router'
import ElenmentPlus from "element-plus";
import "element-plus/dist/index.css";
import "../src/assets/fontFamily/font.css";
import zhCn from "element-plus/es/locale/lang/zh-cn"
import pinia from './store/index'  //引入pinia
// 开发环境清除所有console.log
// if (process.env.NODE_ENV === "development") {
//   if (window) {  
//     window.console.log = function () {};  
//   }
// }
//生产环境去除console
if (process.env.NODE_ENV === "production") {
    if (window) {
      window.console.log = function () {};
    }
  }
createApp(App).use(router).use(ElenmentPlus, { locale: zhCn }).use(pinia).mount('#app')
