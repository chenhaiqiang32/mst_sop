const state = {
  typeActive: '1',
  rightPlaneTitle: ''
}
const mutations = {
  SET_TYPEACTIVE: function (state, typeActive) {
    state.typeActive = typeActive
  },
  SET_RIGHTPLANETITLE: function (state, rightPlaneTitle) {
    state.rightPlaneTitle = rightPlaneTitle
  }
}
const actions = {}
export default {
  namespaced: true,
  state,
  mutations,
  actions
}
