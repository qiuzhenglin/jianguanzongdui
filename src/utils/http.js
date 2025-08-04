import axios from "axios";
//响应和请求 拦截器配置
const instance = axios.create({
  // baseURL: import.meta.env.VITE_BASE_URL, // 设置默认api地址
   // 设置默认api地址
  timeout: 5000,
  // withCredentials: false,
  // headers: {
  //   "Content-Type": "application/json",
  // },
});
// 添加请求拦截器
instance.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    // console.log(config);
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  }
);
// 添加响应拦截器
instance.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    //   if (typeof res.data !== 'object') {
    //     ElMessage.error('返回数据不是对象！')
    //     return Promise.reject(res)
    // }
    // if (res.data.code !== 200 ){
    //     ElMessage.error('返回码不等于200')
    //     return Promise.reject(res)
    // }
    return response.data;
  },
  (error) => {
    // 对响应错误做点什么
    return Promise.reject(error);
  }
);
export default instance;
