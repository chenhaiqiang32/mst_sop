import {
  getNode,
  addNode,
  delNode,
  copyNode,
  transformNode,
  updateNode,
  autoSave
} from '@/api/step'
const state = {
}
const mutations = {

}
const actions = {
  getNode({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getNode(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  addNode({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addNode(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delNode({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delNode(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  copyNode({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      copyNode(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateNode({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateNode(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  transformNode({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      transformNode(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  autoSave({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      autoSave(params).then(response => {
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
