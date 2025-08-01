import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import postcsspxtoviewport from "postcss-px-to-viewport";
export default defineConfig({
  base: "./",
  server: {// 端口号
    port: 3000,
    // 监听所有地址
    host: '0.0.0.0',
    cors: true,
    // 服务启动时是否自动打开浏览器
    proxy: {
      '/api': {
        target: 'https://m1.apifoxmock.com/m1/6840655-6554825-default',//请求的目标地址
        changeOrigin: true,
        // rewrite: path => path.replace(/^\/api/, ''), 
        // configure: (proxy, options) => {
        //   // proxy 是 'http-proxy' 的实例
        // }
      }
      // '/api': {
      //   target: 'http://gfeljm.tianqiapi.com',
      //   changeOrigin: true,
      //   rewrite: path => path.replace(/^\/api/, ''),
      //   // configure: (proxy, options) => {
      //   //   // proxy 是 'http-proxy' 的实例
      //   // }
      // },
    }

  },
  // base: "./",
  plugins: [
    vue(),
  ],
  css: {
    postcss: {
      plugins: [
        postcsspxtoviewport({
          unitToConvert: "px", // 要转化的单位
          // viewportWidth: 2543, // UI设计稿的宽度
          viewportWidth: 1920, // UI设计稿的宽度
          //viewportHeight: 100,//UI设计稿高度，可省略
          unitPrecision: 2, // 转换后的精度，即小数点位数
          propList: ["*"], // 指定转换的css属性的单位，*代表全部css属性的单位都进行转换
          viewportUnit: "vw", // 指定需要转换成的视窗单位，默认vw
          fontViewportUnit: "vw", // 指定字体需要转换成的视窗单位，默认vw
          selectorBlackList: ["ignore-"], // 指定不转换为视窗单位的类名，
          minPixelValue: 0, // 默认值1，小于或等于1px则不进行转换
          mediaQuery: true, // 是否在媒体查询的css代码中也进行转换，默认false
          replace: true, // 是否转换后直接更换属性值
          // exclude: [/node_modules/], // 设置忽略文件，用正则做目录名匹配
          exclude: [],
          landscape: false, // 是否处理横屏情况
        }),
      ],
    },
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});
