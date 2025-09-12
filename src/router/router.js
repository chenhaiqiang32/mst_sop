import Vue from 'vue'
import router from './index.js'
import store from '../store/index.js'
import { isWujie } from '@/utils/wujie';

router.beforeEach((to, from, next) => {
  // to: 即将要进入的目标 [路由对象]
  // from:当前导航正要离开的路由
  // next:一定要调用该方法来 resolve 这个钩子
  if (isWujie()) {
    window.$wujie?.bus.$emit('ROUTE_CHANGE', {
      routeInfo: to,
      appId: window.__WUJIE.id
    })
  }
  if (to.meta.isMenu) {
    store.commit('common/SET_CURRENTKEY', to.meta.key)
  }
  next()
})
router.afterEach((to, from, next) => { })
