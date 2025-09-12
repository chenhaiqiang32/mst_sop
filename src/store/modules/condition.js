import {
  getConditionDetail,
  addCondition,
  delCondition,
  updateCondition,
  getConditionKeys,
  getConditionFieldValues,
  getConditionOperator,
  getConditionAllOperator
} from '@/api/condition'
const state = {
}
const mutations = {
}
const actions = {
  getConditionDetail({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getConditionDetail(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  addCondition({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addCondition(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delCondition({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delCondition(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateCondition({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateCondition(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getConditionKeys({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getConditionKeys(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getConditionFieldValues({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getConditionFieldValues(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getConditionOperator({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getConditionOperator(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getConditionAllOperator({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getConditionAllOperator(params).then(response => {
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
