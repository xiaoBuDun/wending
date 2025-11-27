// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router'
import apiFun from "@/http/api.js";
import Scroll from 'vue-slim-better-scroll'

// 引入 我们准备好的 store
import audioManager from '@/utils/audioManage'
import store from '@/store/index.js'
/* 预加载（也可以放到首屏组件 mounted 中） */
audioManager.preloadAll()
// import ElementUI from 'element-ui';
// import 'element-ui/lib/theme-chalk/index.css'
// Vue.use(ElementUI);

import  "amfe-flexible";
import Vant from 'vant';
import 'vant/lib/index.css';
import './index.css'
Vue.use(Vant);
Vue.use(Scroll)
// 全局注册
Vue.prototype.$apiFun = apiFun;//请求接口api
Vue.prototype.$audio = audioManager

Vue.config.productionTip = false

router.afterEach((to, from, next) => {
  
  window.scrollTo(0, 0);//每到一个新的页面 就自动回顶
  if(document.querySelector(".index-page")){
    document.querySelector(".index-page").scrollTo(0, 0) ;//

  }
});
router.beforeEach((to, from, next) => {
  const token = sessionStorage.getItem('token');
  console.log("to.path",to.path);
  
  // 如果已经是要去登录页，直接放行
  if (to.path === '/login') {
    next();
    return;
  }

  // 判断是否需要登录
  if (to.matched.some(record => record.meta.requireAuth)) {

    if (token) {
      next();
      return
    } 
      next({
        path: '/login',
        query: { redirect: to.fullPath }
      });
      return
    
  } else {
    next();
  }
});
/* eslint-disable no-new */
new Vue({
  el: '#app',
  store,//使用store
  router,
  components: { App },
  template: '<App/>'
})
