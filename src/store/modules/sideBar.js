const state = {
  menus: [
    {
      path: '/FlowAdd',
      name: 'FlowAdd',
      meta: {
        key: '7',
        title: '新增',
        sign: 'm.sideBar.d1',
        icon: 'el-icon-plus',
        activeIcon: 'el-icon-plus',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/Home',
      name: 'Home',
      meta: {
        key: '1',
        title: '主页',
        sign: 'm.sideBar.d8',
        icon: 'el-icon-house',
        activeIcon: 'el-icon-house',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/Audit',
      name: 'Audit',
      meta: {
        key: '12',
        title: '审核',
        sign: 'm.sideBar.d11',
        icon: 'el-icon-check',
        activeIcon: 'el-icon-check',
        isMenu: true,
        requireAdmin: true // 新增菜单项，仅管理员可见
      }
    },
    {
      path: '/Files',
      name: 'Files',
      meta: {
        key: '2',
        title: '文件',
        sign: 'm.sideBar.d2',
        icon: 'el-icon-folder',
        activeIcon: 'el-icon-folder',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/Task',
      name: 'Task',
      meta: {
        key: '4',
        title: '任务',
        sign: 'm.sideBar.d4',
        icon: 'el-icon-news',
        activeIcon: 'el-icon-news',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/ExecuteRecord',
      name: 'ExecuteRecord',
      meta: {
        key: '3',
        title: '记录',
        sign: 'm.sideBar.d3',
        icon: 'el-icon-tickets',
        activeIcon: 'el-icon-tickets',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    // {
    //   path: "/ExecuteReport",
    //   name: "ExecuteReport",
    //   meta: {
    //     key: "11",
    //     title: "执行报告",
    //     sign: "m.sideBar.d10",
    //     icon: "el-icon-tickets",
    //     activeIcon: "el-icon-tickets",
    //     isMenu: true,
    //   },
    // },
    {
      path: '/DynamicState',
      name: 'DynamicState',
      meta: {
        key: '5',
        title: '动态',
        sign: 'm.sideBar.d5',
        icon: 'el-icon-time',
        activeIcon: 'el-icon-time',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/RecycleBin',
      name: 'RecycleBin',
      meta: {
        key: '6',
        title: '回收站',
        sign: 'm.sideBar.d9',
        icon: 'el-icon-delete',
        activeIcon: 'el-icon-delete',
        isMenu: true,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/SopRecord',
      name: 'SopRecord',
      meta: {
        key: '8',
        title: '作业记录',
        sign: 'm.sideBar.d6',
        icon: 'el-icon-document',
        activeIcon: 'el-icon-document',
        isMenu: false,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    },
    {
      path: '/TaskRecord',
      name: 'TaskRecord',
      meta: {
        key: '9',
        title: '任务记录',
        sign: 'm.sideBar.d7',
        icon: 'el-icon-document',
        activeIcon: 'el-icon-document',
        isMenu: false,
        requireAdmin: false // 新增菜单项，所有用户可见
      }
    }
  ]
};

const getters = {
  // 根据用户权限过滤菜单
  filteredMenus: (state) => (userInfo) => {
    // 当没有用户信息或用户信息为空对象时，只返回不需要管理员权限的菜单
    if (!userInfo || Object.keys(userInfo).length === 0) {
      return state.menus.filter(menu => !menu.meta.requireAdmin);
    }

    const isAdmin = userInfo.master === true;

    return state.menus.filter(menu => {
      // 如果菜单需要管理员权限，但用户不是管理员，则过滤掉
      if (menu.meta.requireAdmin && !isAdmin) {
        return false;
      }
      return true;
    });
  }
};

const mutations = {};
const actions = {};
export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
};
