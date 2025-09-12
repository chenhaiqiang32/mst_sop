# TH-SOP-WEB 项目代码结构分析

## 项目概述

TH-SOP-WEB 是一个基于 Vue.js 2.x 的 SOP（Standard Operating Procedure，标准作业程序）管理系统，主要用于流程设计、任务管理、文件管理和执行记录等功能。

### 技术栈
- **前端框架**: Vue.js 2.6.14
- **UI组件库**: Element UI 2.15.8
- **状态管理**: Vuex 3.6.2
- **路由管理**: Vue Router 3.5.1
- **HTTP客户端**: Axios 0.27.2
- **流程设计**: LogicFlow 1.2.25
- **国际化**: Vue I18n 7.8.1
- **构建工具**: Vue CLI 5.0.0

## 目录结构分析

### 1. 核心文件

#### `main.js` - 应用入口文件
- 初始化 Vue 应用
- 配置 Element UI 组件库
- 设置国际化支持（中文/英文）
- 注册全局插件（打印、事件总线等）
- 挂载应用到 DOM

#### `App.vue` - 根组件
- 提供路由视图容器
- 处理语言切换逻辑
- 集成微前端框架（wujie）支持
- 导入全局样式重置文件

### 2. API 接口层 (`/api`)

API 模块按业务功能划分，提供与后端的数据交互：

| 文件 | 功能描述 |
|------|----------|
| `login.js` | 用户登录相关接口 |
| `user.js` | 用户管理接口 |
| `step.js` | 步骤管理接口 |
| `task.js` | 任务管理接口 |
| `common.js` | 通用接口 |
| `condition.js` | 条件判断接口 |
| `files.js` | 文件管理接口 |
| `flow.js` | 流程设计接口 |
| `home.js` | 首页数据接口 |
| `record.js` | 记录查询接口 |
| `sop.js` | SOP管理接口 |
| `state.js` | 状态管理接口 |

### 3. 路由配置 (`/router`)

#### `index.js` - 路由主配置
定义了应用的主要路由结构：

**主要路由模块：**
- **主页** (`/Home`) - 系统首页
- **文件管理** (`/Files`) - 文件上传、下载、管理
- **执行记录** (`/ExecuteRecord`, `/ExecuteReport`) - 流程执行记录和报告
- **任务管理** (`/Task`) - 任务创建、分配、执行
- **动态状态** (`/DynamicState`) - 实时状态监控
- **回收站** (`/RecycleBin`) - 删除文件恢复
- **流程设计** (`/FlowAdd`, `/FlowLook`) - 流程创建和查看
- **报表** (`/TaskRecord`, `/SopRecord`) - 任务和SOP报表

### 4. 状态管理 (`/store`)

采用 Vuex 进行状态管理，按模块化组织：

#### 核心文件
- `index.js` - Store 主配置文件，自动加载所有模块
- `getters.js` - 全局 getters 定义

#### 业务模块 (`/modules`)
| 模块 | 功能 |
|------|------|
| `user.js` | 用户信息管理 |
| `flow.js` | 流程设计状态管理 |
| `sideBar.js` | 侧边栏状态管理 |
| `sop.js` | SOP 相关状态 |
| `state.js` | 全局状态管理 |
| `step.js` | 步骤状态管理 |
| `task.js` | 任务状态管理 |
| `common.js` | 通用状态管理 |
| `condition.js` | 条件判断状态 |
| `files.js` | 文件管理状态 |
| `home.js` | 首页状态管理 |
| `layout.js` | 布局状态管理 |
| `record.js` | 记录状态管理 |

### 5. 组件库 (`/components`)

#### 核心组件模块

##### `logicflow/` - 流程设计器
- 基于 LogicFlow 的流程设计组件
- 支持节点拖拽、连线、属性配置
- 包含多种节点类型注册

##### `flowForm/` - 流程表单
- **form/** - 表单编辑组件
  - `ai/` - AI相关表单组件
  - `common/` - 通用表单组件
  - `general/` - 基础表单组件
  - `input/` - 输入类表单组件
  - `show/` - 展示类表单组件
- **formLook/** - 表单查看组件（只读模式）

##### `flowViews/` - 流程视图
- 按功能分类的流程节点视图组件
- 支持 AI、输入、展示等多种类型

##### `flowMenuDropdown/` - 流程菜单下拉组件
##### `folderDropdown/` - 文件夹下拉组件
##### `noData/` - 空数据展示组件

### 6. 页面视图 (`/views`)

按业务功能组织的页面组件：

| 目录 | 功能描述 |
|------|----------|
| `Layout/` | 主布局组件，包含导航栏、侧边栏 |
| `login/` | 登录相关页面 |
| `Home/` | 系统首页 |
| `Files/` | 文件管理页面 |
| `flow/` | 流程设计页面 |
| `task/` | 任务管理页面 |
| `execute/` | 执行记录页面 |
| `record/` | 报表页面 |
| `sop/` | SOP管理页面 |
| `operation/` | 操作管理页面 |
| `dynamic/` | 动态状态页面 |
| `recycleBin/` | 回收站页面 |
| `redirect/` | 重定向页面 |

### 7. 工具函数 (`/utils`)

#### 核心工具文件
- `request.js` - HTTP 请求封装（基于 Axios）
  - 请求/响应拦截器
  - 统一错误处理
  - Token 认证
  - 国际化支持
- `auth.js` - 认证相关工具
- `index.js` - 通用工具函数集合
- `validate.js` - 数据验证工具
- `upload.js` - 文件上传工具
- `event-bus.js` - 事件总线
- `permission.js` - 权限控制

#### 子目录
- `lang/` - 国际化语言包
- `wujie/` - 微前端框架集成
- `plugins/` - 插件配置
- `disableBrowserRetrun/` - 浏览器返回控制

### 8. 样式资源 (`/style`)

#### 样式文件组织
- `common.scss` - 全局通用样式
- `iconfont/` - 图标字体文件
- `reset-*/` - 各组件样式重置文件
  - `reset-breadcrumb/` - 面包屑样式重置
  - `reset-dialog/` - 对话框样式重置
  - `reset-flow/` - 流程组件样式重置
  - `reset-flow-form/` - 流程表单样式重置
  - `reset-flow-view/` - 流程视图样式重置
  - `reset-node-form/` - 节点表单样式重置
  - `reset-popover/` - 弹出框样式重置
  - `reset-radio/` - 单选框样式重置
  - `reset-select/` - 选择器样式重置
  - `reset-table/` - 表格样式重置
  - `reset-tree-view/` - 树形视图样式重置

### 9. 静态资源 (`/assets`)

#### 资源分类
- `401_images/` - 401错误页面图片
- `404_images/` - 404错误页面图片
- `files/` - 文件相关图标
- `flow/` - 流程设计相关资源
  - `menu/` - 菜单图标
  - `node/` - 节点图标
  - `node_ic/` - 节点图标变体
- `home/` - 首页相关图片
- `image/` - 通用图片资源
- `login/` - 登录页面图片
- `permission/` - 权限相关图片
- `svg/` - SVG图标资源

## 核心功能模块

### 1. 流程设计系统
- 基于 LogicFlow 的可视化流程设计器
- 支持多种节点类型（开始、结束、判断、输入、展示等）
- 节点属性配置和表单设计
- 流程预览和执行

### 2. 任务管理系统
- 任务创建、分配、执行
- 任务状态跟踪
- 任务报表和统计

### 3. 文件管理系统
- 文件上传、下载、预览
- 文件夹组织
- 文件权限控制

### 4. 执行记录系统
- 流程执行记录
- 执行报告生成
- 历史数据查询

### 5. 用户权限管理
- 用户登录认证
- 角色权限控制
- 多语言支持

## 技术特点

### 1. 模块化架构
- 按业务功能划分模块
- 组件化开发
- 状态管理模块化

### 2. 微前端支持
- 集成 wujie 微前端框架
- 支持多应用集成
- 跨应用通信

### 3. 国际化支持
- 中英文双语支持
- 动态语言切换
- 本地化存储

### 4. 响应式设计
- 移动端适配
- 多设备兼容
- 弹性布局

### 5. 开发体验
- ESLint 代码规范
- 热重载开发
- 构建优化

## 部署和构建

### 开发环境
```bash
npm run serve  # 启动开发服务器
```

### 生产构建
```bash
npm run build  # 构建生产版本
```

### 代码检查
```bash
npm run lint   # 代码规范检查
```

## 总结

TH-SOP-WEB 是一个功能完整的 SOP 管理系统，采用现代化的前端技术栈，具有良好的代码组织结构和扩展性。系统支持流程设计、任务管理、文件管理等核心功能，并具备微前端集成能力，可以很好地满足企业级 SOP 管理需求。 