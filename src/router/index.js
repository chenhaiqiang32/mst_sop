import Vue from 'vue';
import Router from 'vue-router';
import Layout from '@/views/Layout';
// 登录
import Login from '@/views/login/index.vue';
// 自动登录
import AutoLogin from '@/views/login/auto.vue';
// 流程主页
import Home from '@/views/Home/index.vue';
// 文件
import Files from '@/views/Files/index.vue';
// 执行记录
import ExecuteRecord from '@/views/execute/record.vue';
// 执行报告
import ExecuteReport from '@/views/execute/report.vue';
// 任务
import task from '@/views/task/index.vue';
// 任务报表
import taskRecord from '@/views/record/statement.vue';
// 作业报表
import sopRecord from '@/views/record/statementSop.vue';
// 动态
import DynamicState from '@/views/dynamic/state.vue';
// 回收站
import recycleBin from '@/views/recycleBin/index.vue';
// import Flow from '@/views/flow/index.vue'
// 新增流程
import FlowAdd from '@/views/flow/add.vue';
import FlowLook from '@/views/flow/look.vue';
// 无权限
import NoPermission from '@/views/redirect/noPermission.vue';

Vue.use(Router);

export const constantRoutes = [
  {
    path: '/',
    component: Layout,
    redirect: '/Home',
    children: [
      {
        path: '/Home',
        name: 'Home',
        meta: {
          key: '1',
          title: '主页',
          icon: 'el-icon-tickets',
          isMenu: true
        },
        component: Home
      },
      {
        path: '/Files',
        name: 'Files',
        meta: {
          key: '2',
          title: '文件',
          icon: 'el-icon-tickets',
          isMenu: true
        },
        component: Files
      },
      {
        path: '/ExecuteRecord',
        name: 'ExecuteRecord',
        meta: {
          key: '3',
          title: '记录',
          icon: 'el-icon-connection',
          isMenu: true,
          keepAlive: true
        },
        component: ExecuteRecord
      },
      {
        path: '/ExecuteReport',
        name: 'ExecuteReport',
        meta: {
          key: '11',
          title: '记录',
          icon: 'el-icon-connection',
          isMenu: true,
          keepAlive: true
        },
        component: ExecuteReport
      },
      {
        path: '/Task',
        name: 'Task',
        meta: {
          key: '4',
          title: '任务',
          icon: 'el-icon-news',
          isMenu: true,
          keepAlive: true
        },
        component: task
      },
      {
        path: '/DynamicState',
        name: 'DynamicState',
        meta: {
          key: '5',
          title: '动态',
          icon: 'el-icon-tickets',
          isMenu: true
        },
        component: DynamicState
      },
      {
        path: '/RecycleBin',
        name: 'RecycleBin',
        meta: {
          key: '6',
          title: '回收站',
          icon: 'el-icon-delete',
          isMenu: true
        },
        hidden: false,
        component: recycleBin
      },
      {
        path: '/Audit',
        name: 'Audit',
        meta: {
          key: '12',
          title: '审核',
          icon: 'el-icon-check',
          isMenu: true
        },
        component: () => import('@/views/Audit/index.vue')
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    meta: {
      isMenu: false
    },
    component: Login
  },
  {
    path: '/autoLogin',
    name: 'AutoLogin',
    meta: {
      isMenu: false
    },
    component: AutoLogin
  },
  {
    path: '/NoPermission',
    name: 'NoPermission',
    meta: {
      isMenu: false
    },
    component: NoPermission
  },
  {
    path: '/FlowAdd',
    name: 'FlowAdd',
    meta: {
      key: '7',
      title: '流程设计',
      icon: 'el-icon-tickets',
      isMenu: true
    },
    component: FlowAdd
  },
  {
    path: '/FlowLook',
    name: 'FlowLook',
    meta: {
      key: '8',
      title: '流程设计',
      icon: 'el-icon-tickets',
      isMenu: true
    },
    component: FlowLook
  },
  {
    path: '/TaskRecord',
    name: 'TaskRecord',
    meta: {
      key: '9',
      title: '任务报表',
      icon: 'el-icon-tickets',
      isMenu: false
    },
    hidden: true,
    component: taskRecord
  },
  {
    path: '/SopRecord',
    name: 'SopRecord',
    meta: {
      key: '10',
      title: '作业报表',
      icon: 'el-icon-tickets',
      isMenu: false
    },
    hidden: true,
    component: sopRecord
  }
];

const createRouter = () =>
  new Router({
    // mode: 'history', // require service support
    scrollBehavior: () => ({
      y: 0
    }),
    routes: constantRoutes
  });

const router = createRouter();
const originalPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return originalPush.call(this, location).catch((err) => err);
};
const originalReplace = Router.prototype.replace;
Router.prototype.replace = function replace(location) {
  return originalReplace.call(this, location).catch((err) => err);
};
export default router;
