import Vue from 'vue'
import App from './App.vue'
import router from './router'
import { bus } from '@/utils/event-bus';
import store from './store'
import './router/router.js'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '@/style/reset-flow/index.css'
import '@/style/iconfont/iconfont.css'
import '@/style/common.scss'
import enLocale from 'element-ui/lib/locale/lang/en'
import zhLocale from 'element-ui/lib/locale/lang/zh-CN'
import ElementLocale from 'element-ui/lib/locale'
import Print from 'vue-print-nb'
import VueI18n from 'vue-i18n'
// 引入iframe通讯功能
import iframeCommunication from '@/utils/iframe-communication'
Vue.use(Print)
Vue.use(VueI18n)
Vue.use(ElementUI, { 
  size: 'small',
  message: {
    duration: 500
  }
})
Vue.config.productionTip = false
const i18n = new VueI18n({
  locale: 'zh-CN', // 语言标识
  messages: {
    'zh-CN': {
      ...require('@/utils/lang/zh'),
      ...zhLocale
    }, // 通过require引入中文语言包
    'en-US': {
      ...require('@/utils/lang/en'),
      ...enLocale
    } // 通过require引入英文语言包
  }
})
Vue.prototype.$il8n = i18n
Vue.prototype.$bus = bus;
ElementLocale.i18n((key, value) => i18n.t(key, value))

// 将Vue实例挂载到全局，供iframe通讯使用
const app = new Vue({
  router,
  i18n,
  store,
  render: h => h(App)
}).$mount('#app')

// 将Vue实例挂载到window对象，供iframe通讯使用
window.Vue = app;
