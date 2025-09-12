import {
  addTaskPlan,
  updateTaskPlan,
  updateTaskPlanStatus,
  getMyPlanTask,
  importTaskPlan,
  exportTask,
  exportPlanTask,
  delTaskPlan,
  getTaskPlanList,
  getTaskPlanDetail,
  getExcludeList,
  saveExclude,
  delExclude,
  getIncludeList,
  saveInclude,
  delInclude,
  addPlanExecutor,
  delPlanExecutor,
  getPlanExecutorList,
  getTaskList,
  cancelTask,
  getTaskRecordList,
  getTaskStatement,
  getTaskStatusList
} from '@/api/task'

const state = {
  typeActive: 0
}

const mutations = {
  SET_TYPEACTIVE: (state, typeActive) => {
    state.typeActive = typeActive
  }
}

const actions = {
  addTaskPlan({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addTaskPlan(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateTaskPlan({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateTaskPlan(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  exportTask({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      exportTask(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  exportPlanTask({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      exportPlanTask(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  updateTaskPlanStatus({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      updateTaskPlanStatus(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  importTaskPlan({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      importTaskPlan(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delTaskPlan({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delTaskPlan(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTaskPlanList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTaskPlanList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getMyPlanTask({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getMyPlanTask(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTaskPlanDetail({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTaskPlanDetail(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getExcludeList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getExcludeList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  saveExclude({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      saveExclude(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delExclude({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delExclude(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getIncludeList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getIncludeList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  saveInclude({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      saveInclude(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delInclude({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delInclude(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  addPlanExecutor({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      addPlanExecutor(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  delPlanExecutor({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      delPlanExecutor(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getPlanExecutorList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getPlanExecutorList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTaskList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTaskList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  cancelTask({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      cancelTask(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTaskRecordList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTaskRecordList(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTaskStatement({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTaskStatement(params).then(response => {
        resolve(response)
      }).catch(error => {
        reject(error)
      })
    })
  },
  getTaskStatusList({
    commit
  }, params) {
    return new Promise((resolve, reject) => {
      getTaskStatusList(params).then(response => {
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
