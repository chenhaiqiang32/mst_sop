import {
  createDirData,
  editDirData,
  getDirTreeData,
  getCurrentDirList,
  getCurrentSopList,
  getPermissionTree,
  setSopPermission,
  getSopPermissionList,
  editSopPermission,
  removeSopPermission,
  dropDirSort,
  batchDelFolder,
  folderBtnMove,
  getSopAndFolderListData,
  fileDorp
} from '@/api/files'
const state = {
  listWay: 'list'
}
const mutations = {
  SET_LISTWAY: function (state, listWay) {
    state.listWay = listWay
  }
}
const actions = {
  createDirData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      createDirData(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  editDirData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      editDirData(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  dropDirSort({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      dropDirSort(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getDirTreeData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getDirTreeData(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getCurrentDirList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getCurrentDirList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getCurrentSopList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getCurrentSopList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getPermissionTree({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getPermissionTree(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  setSopPermission({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      setSopPermission(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getSopPermissionList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getSopPermissionList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  editSopPermission({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      editSopPermission(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  removeSopPermission({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      removeSopPermission(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  batchDelFolder({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      batchDelFolder(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  folderBtnMove({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      folderBtnMove(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getSopAndFolderListData({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getSopAndFolderListData(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  fileDorp({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      fileDorp(params).then(response => {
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
