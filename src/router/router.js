import { el, ro } from "element-plus/es/locales.mjs";
import { createRouter, createWebHistory } from "vue-router";
import routes from './index'
const history = createWebHistory();
const router = createRouter({
  history,
  routes,
});
// 无需登录
const WhitePages = [
  '-',
]

// router.beforeEach(async (to, from, next) => {
//   next()
// })
export default router;
