import {
  addGroup,
  delGroup,
  updateGroup,
  changeGroupStatus,
  getMyGroupList,
  getGroupList,
  getGroupSopList,
  addGroupSop,
  delGroupSop,
  getGroupExecutorList,
  addGroupExecutor,
  delGroupExecutor,
  getSelectSopList,
  getPublishSopList,
  getSopStatement,
  getTemperatureCollectDeviceList,
  getIotJsonData,
  ExportExcel,
  checkSopIsCanEdit,
  getAbbreviatedData,
  updateAbbreviatedData
} from '@/api/sop'
const state = {
  typeActive: 0
}
const mutations = {
  SET_TYPEACTIVE: (state, typeActive) => {
    state.typeActive = typeActive
  }
}
const actions = {
  addGroup({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addGroup(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delGroup({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delGroup(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateGroup({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateGroup(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  changeGroupStatus({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      changeGroupStatus(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getGroupList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getGroupList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getGroupSopList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getGroupSopList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  addGroupSop({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addGroupSop(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delGroupSop({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delGroupSop(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getMyGroupList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getMyGroupList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getGroupExecutorList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getGroupExecutorList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  addGroupExecutor({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addGroupExecutor(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delGroupExecutor({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delGroupExecutor(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getSelectSopList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getSelectSopList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getPublishSopList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getPublishSopList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getSopStatement({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getSopStatement(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTemperatureCollectDeviceList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTemperatureCollectDeviceList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getIotJsonData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getIotJsonData(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  ExportExcel({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      ExportExcel(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  checkSopIsCanEdit({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      checkSopIsCanEdit(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getAbbreviatedData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getAbbreviatedData(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateAbbreviatedData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateAbbreviatedData(params).then(response => {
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
