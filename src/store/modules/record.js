import {
  getRecordFlowList,
  getRecordStepList,
  getRecordStatistics,
  batchExportRecordPdf,
  exportRecordExcel
} from '@/api/record'

const state = {
  typeActive: 0
}

const mutations = {
  SET_TYPEACTIVE: (state, typeActive) => {
    state.typeActive = typeActive
  }
}

const actions = {
  getRecordFlowList: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getRecordFlowList(params).then(response => {
        resolve(response)
      }).catch(err => {
        reject(err)
      })
    })
  },
  getRecordStepList: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getRecordStepList(params).then(response => {
        resolve(response)
      }).catch(err => {
        reject(err)
      })
    })
  },
  getRecordStatistics: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getRecordStatistics(params).then(response => {
        resolve(response)
      }).catch(err => {
        reject(err)
      })
    })
  },
  batchExportRecordPdf({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      batchExportRecordPdf(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  exportRecordExcel({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      exportRecordExcel(params).then(response => {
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
