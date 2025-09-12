import {
  getDynamicState
} from '@/api/state'
const state = {
}
const mutations = {

}
const actions = {
  getDynamicState({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getDynamicState(params).then(response => {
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
