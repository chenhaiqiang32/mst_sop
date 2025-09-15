import {
  handleGetUserInfo,
  getOrgAllTreeData,
  getOrgPossessionsData,
  getCOSParams,
  uploadFileMinio,
  companySetMeal,
  getPlatformInfo
} from '@/api/user';

const state = {
  userInfo: sessionStorage.getItem('userInfo')
    ? JSON.parse(sessionStorage.getItem('userInfo'))
    : {},
  aiPermission: localStorage.getItem('aiPermission')
    ? JSON.parse(localStorage.getItem('aiPermission'))
    : {},
  companyMeal: localStorage.getItem('companyMeal')
    ? JSON.parse(localStorage.getItem('companyMeal'))
    : {}
};

const getters = {
  userInfo: (state) => state.userInfo
};

const mutations = {
  SET_USERINFO: (state, userInfo) => {
    state.userInfo = userInfo;
  }
};

const actions = {
  updateUserInfo: function ({ commit }, userInfo) {
    commit('SET_USERINFO', userInfo);
  },
  handleGetUserInfo: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      handleGetUserInfo()
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  getOrgAllTreeData: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getOrgAllTreeData()
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  getOrgPossessionsData: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getOrgPossessionsData()
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  getCOSParams: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getCOSParams(params)
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  uploadFileMinio: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      uploadFileMinio(params)
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  companySetMeal: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      companySetMeal(params)
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  },
  getPlatformInfo: function ({ commit }, params) {
    return new Promise((resolve, reject) => {
      getPlatformInfo(params)
        .then((response) => {
          resolve(response);
        })
        .catch((err) => {
          reject(err);
        });
    });
  }
};

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
};
