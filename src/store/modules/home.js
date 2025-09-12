import {
  getMainStarSop,
  getRecentlySevenSop,
  removeSopByLastWeek,
  batchRemoveSopByLastWeek
} from '@/api/home'
const state = {
}
const mutations = {
}
const actions = {
  getMainStarSop({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getMainStarSop(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getRecentlySevenSop({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getRecentlySevenSop(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  removeSopByLastWeek({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      removeSopByLastWeek(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  batchRemoveSopByLastWeek({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      batchRemoveSopByLastWeek(params).then(response => {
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
