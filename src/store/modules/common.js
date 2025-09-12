import {
  getCOSParams,
  updateExecutor,
  getExecutorTree,
  getExecutorList,
  getTemplate,
  getCloudDocument
} from '@/api/common'
const state = {
  // 产品版本 1 公有化 2私有化
  projectVersions: 1,
  currentKey: '1',
  teamHelperUrl: 'https://sop-test.teamhelper.cn/#/login',
  platformInfo: localStorage.getItem('platformInfo') ? JSON.parse(localStorage.getItem('platformInfo')) : {},
  taskPlanTemplateUrl: ' https://resource-1258209752.cos.ap-nanjing.myqcloud.com/teamhelper/sop/%E4%BB%BB%E5%8A%A1%E8%AE%BE%E8%AE%A1%E5%AF%BC%E5%85%A5%E6%A8%A1%E6%9D%BF.xlsx '
}
const mutations = {
  SET_CURRENTKEY: function (state, currentKey) {
    state.currentKey = currentKey
  }
}
const actions = {
  getCOSParams({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getCOSParams(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateExecutor({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateExecutor(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getExecutorTree({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getExecutorTree(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getExecutorList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getExecutorList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTemplate({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTemplate(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getCloudDocument({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getCloudDocument(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  }
}
export default {
  namespaced: true,
  state,
  mutations,
  actions
}
