const state = {
  menus: [
    {
      path: "/FlowAdd",
      name: "FlowAdd",
      meta: {
        key: "7",
        title: "新增",
        sign: "m.sideBar.d1",
        icon: "el-icon-plus",
        activeIcon: "el-icon-plus",
        isMenu: true,
      },
    },
    {
      path: "/Home",
      name: "Home",
      meta: {
        key: "1",
        title: "主页",
        sign: "m.sideBar.d8",
        icon: "el-icon-house",
        activeIcon: "el-icon-house",
        isMenu: true,
      },
    },
    {
      path: "/Files",
      name: "Files",
      meta: {
        key: "2",
        title: "文件",
        sign: "m.sideBar.d2",
        icon: "el-icon-folder",
        activeIcon: "el-icon-folder",
        isMenu: true,
      },
    },
    {
      path: "/Task",
      name: "Task",
      meta: {
        key: "4",
        title: "任务",
        sign: "m.sideBar.d4",
        icon: "el-icon-news",
        activeIcon: "el-icon-news",
        isMenu: true,
      },
    },
    {
      path: "/ExecuteRecord",
      name: "ExecuteRecord",
      meta: {
        key: "3",
        title: "记录",
        sign: "m.sideBar.d3",
        icon: "el-icon-tickets",
        activeIcon: "el-icon-tickets",
        isMenu: true,
      },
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
      path: "/DynamicState",
      name: "DynamicState",
      meta: {
        key: "5",
        title: "动态",
        sign: "m.sideBar.d5",
        icon: "el-icon-time",
        activeIcon: "el-icon-time",
        isMenu: true,
      },
    },
    {
      path: "/RecycleBin",
      name: "RecycleBin",
      meta: {
        key: "6",
        title: "回收站",
        sign: "m.sideBar.d9",
        icon: "el-icon-delete",
        activeIcon: "el-icon-delete",
        isMenu: true,
      },
    },
    {
      path: "/SopRecord",
      name: "SopRecord",
      meta: {
        key: "8",
        title: "作业记录",
        sign: "m.sideBar.d6",
        icon: "el-icon-document",
        activeIcon: "el-icon-document",
        isMenu: false,
      },
    },
    {
      path: "/TaskRecord",
      name: "TaskRecord",
      meta: {
        key: "9",
        title: "任务记录",
        sign: "m.sideBar.d7",
        icon: "el-icon-document",
        activeIcon: "el-icon-document",
        isMenu: false,
      },
    },
  ],
};

const mutations = {};
const actions = {};
export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
