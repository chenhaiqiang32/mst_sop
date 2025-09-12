# API 接口详解

## 📁 API 接口目录结构

```
src/api/
├── login.js        # 用户登录相关接口
├── user.js         # 用户管理接口
├── step.js         # 步骤管理接口
├── task.js         # 任务管理接口
├── common.js       # 通用接口
├── condition.js    # 条件判断接口
├── files.js        # 文件管理接口
├── flow.js         # 流程设计接口
├── home.js         # 首页数据接口
├── record.js       # 记录查询接口
├── sop.js          # SOP管理接口
└── state.js        # 状态管理接口
```

## 🔧 接口封装机制

### 基础请求封装 (`utils/request.js`)

所有 API 接口都基于统一的请求封装，提供：
- 统一的错误处理
- 自动 Token 管理
- 国际化支持
- 请求/响应拦截

```javascript
import request from '@/utils/request'

// 基础请求示例
export function getData(params) {
  return request({
    url: '/api/data',
    method: 'get',
    params
  })
}

// 需要认证的请求
export function updateData(data) {
  return request({
    url: '/api/data',
    method: 'put',
    data,
    needToken: true
  })
}
```

## 📋 各模块接口详解

### 1. 用户认证模块 (`login.js`)

#### 功能概述
处理用户登录、登出、Token 刷新等认证相关功能。

#### 核心接口

##### 用户登录
```javascript
export function login(data) {
  return request({
    url: '/auth/login',
    method: 'post',
    data
  })
}
```

**请求参数：**
```javascript
{
  username: 'admin',      // 用户名
  password: '123456',     // 密码
  captcha: 'abcd',        // 验证码（可选）
  remember: true          // 记住登录状态
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '登录成功',
  data: {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    refreshToken: 'refresh_token_here',
    userInfo: {
      id: 1,
      username: 'admin',
      nickname: '管理员',
      avatar: 'https://example.com/avatar.jpg',
      roles: ['admin'],
      permissions: ['user:read', 'user:write']
    }
  }
}
```

##### 用户登出
```javascript
export function logout() {
  return request({
    url: '/auth/logout',
    method: 'post',
    needToken: true
  })
}
```

##### 刷新 Token
```javascript
export function refreshToken(refreshToken) {
  return request({
    url: '/auth/refresh',
    method: 'post',
    data: { refreshToken }
  })
}
```

##### 获取用户信息
```javascript
export function getUserInfo() {
  return request({
    url: '/auth/userinfo',
    method: 'get',
    needToken: true
  })
}
```

### 2. 用户管理模块 (`user.js`)

#### 功能概述
处理用户信息的增删改查、角色管理、权限分配等功能。

#### 核心接口

##### 获取用户列表
```javascript
export function getUserList(params) {
  return request({
    url: '/users',
    method: 'get',
    params,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  page: 1,           // 页码
  size: 10,          // 每页数量
  keyword: '',       // 搜索关键词
  role: '',          // 角色筛选
  status: 'active'   // 状态筛选
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '获取成功',
  data: {
    list: [
      {
        id: 1,
        username: 'admin',
        nickname: '管理员',
        email: 'admin@example.com',
        phone: '13800138000',
        avatar: 'https://example.com/avatar.jpg',
        role: 'admin',
        status: 'active',
        createTime: '2024-01-15 10:00:00',
        lastLoginTime: '2024-01-15 14:30:00'
      }
    ],
    total: 100,
    page: 1,
    size: 10
  }
}
```

##### 创建用户
```javascript
export function createUser(data) {
  return request({
    url: '/users',
    method: 'post',
    data,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  username: 'newuser',
  password: '123456',
  nickname: '新用户',
  email: 'newuser@example.com',
  phone: '13800138001',
  role: 'user',
  department: '技术部'
}
```

##### 更新用户信息
```javascript
export function updateUser(id, data) {
  return request({
    url: `/users/${id}`,
    method: 'put',
    data,
    needToken: true
  })
}
```

##### 删除用户
```javascript
export function deleteUser(id) {
  return request({
    url: `/users/${id}`,
    method: 'delete',
    needToken: true
  })
}
```

##### 重置用户密码
```javascript
export function resetUserPassword(id) {
  return request({
    url: `/users/${id}/password/reset`,
    method: 'post',
    needToken: true
  })
}
```

### 3. 流程管理模块 (`flow.js`)

#### 功能概述
处理流程的创建、编辑、发布、执行等核心功能。

#### 核心接口

##### 获取流程列表
```javascript
export function getFlowList(params) {
  return request({
    url: '/flows',
    method: 'get',
    params,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  page: 1,
  size: 10,
  keyword: '',
  status: 'published',  // draft, published, archived
  category: '',
  creator: ''
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '获取成功',
  data: {
    list: [
      {
        id: 1,
        sopName: '设备维护流程',
        sopDesc: '设备日常维护标准流程',
        iconUrl: 'https://example.com/icon.png',
        status: 'published',
        category: 'maintenance',
        creator: 'admin',
        createTime: '2024-01-15 10:00:00',
        updateTime: '2024-01-15 14:30:00',
        executeCount: 150,
        avgExecuteTime: 1800  // 平均执行时间（秒）
      }
    ],
    total: 50,
    page: 1,
    size: 10
  }
}
```

##### 创建流程
```javascript
export function createFlow(data) {
  return request({
    url: '/flows',
    method: 'post',
    data,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  sopName: '新流程',
  sopDesc: '流程描述',
  iconUrl: 'https://example.com/icon.png',
  templateContent: {
    nodes: [
      {
        id: 'start_1',
        type: 'start',
        x: 100,
        y: 100,
        properties: {
          nodeName: '开始',
          nodeDesc: '流程开始节点'
        }
      }
    ],
    edges: []
  },
  category: 'maintenance',
  permissions: ['admin', 'manager']
}
```

##### 获取流程详情
```javascript
export function getFlowDetail(id) {
  return request({
    url: `/flows/${id}`,
    method: 'get',
    needToken: true
  })
}
```

##### 更新流程
```javascript
export function updateFlow(id, data) {
  return request({
    url: `/flows/${id}`,
    method: 'put',
    data,
    needToken: true
  })
}
```

##### 发布流程
```javascript
export function publishFlow(id) {
  return request({
    url: `/flows/${id}/publish`,
    method: 'post',
    needToken: true
  })
}
```

##### 复制流程
```javascript
export function copyFlow(id, data) {
  return request({
    url: `/flows/${id}/copy`,
    method: 'post',
    data,
    needToken: true
  })
}
```

##### 删除流程
```javascript
export function deleteFlow(id) {
  return request({
    url: `/flows/${id}`,
    method: 'delete',
    needToken: true
  })
}
```

##### AI 生成流程
```javascript
export function generateFlowByAI(prompt) {
  return request({
    url: '/flows/ai/generate',
    method: 'post',
    data: { prompt },
    needToken: true
  })
}
```

### 4. 任务管理模块 (`task.js`)

#### 功能概述
处理任务的创建、分配、执行、状态跟踪等功能。

#### 核心接口

##### 获取任务列表
```javascript
export function getTaskList(params) {
  return request({
    url: '/tasks',
    method: 'get',
    params,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  page: 1,
  size: 10,
  keyword: '',
  status: 'pending',  // pending, in_progress, completed, failed
  assignee: '',
  flowId: '',
  startDate: '2024-01-01',
  endDate: '2024-01-31'
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '获取成功',
  data: {
    list: [
      {
        id: 1,
        taskName: '设备维护任务',
        flowId: 1,
        flowName: '设备维护流程',
        assignee: 'user1',
        assigneeName: '张三',
        status: 'in_progress',
        priority: 'high',
        startTime: '2024-01-15 10:00:00',
        dueTime: '2024-01-15 18:00:00',
        progress: 60,
        currentStep: 'step_2'
      }
    ],
    total: 100,
    page: 1,
    size: 10
  }
}
```

##### 创建任务
```javascript
export function createTask(data) {
  return request({
    url: '/tasks',
    method: 'post',
    data,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  taskName: '新任务',
  flowId: 1,
  assignee: 'user1',
  priority: 'medium',
  dueTime: '2024-01-16 18:00:00',
  description: '任务描述',
  attachments: [
    {
      name: '附件1.pdf',
      url: 'https://example.com/file1.pdf'
    }
  ]
}
```

##### 更新任务状态
```javascript
export function updateTaskStatus(id, status) {
  return request({
    url: `/tasks/${id}/status`,
    method: 'put',
    data: { status },
    needToken: true
  })
}
```

##### 分配任务
```javascript
export function assignTask(id, assignee) {
  return request({
    url: `/tasks/${id}/assign`,
    method: 'put',
    data: { assignee },
    needToken: true
  })
}
```

##### 获取任务详情
```javascript
export function getTaskDetail(id) {
  return request({
    url: `/tasks/${id}`,
    method: 'get',
    needToken: true
  })
}
```

##### 提交任务结果
```javascript
export function submitTaskResult(id, data) {
  return request({
    url: `/tasks/${id}/submit`,
    method: 'post',
    data,
    needToken: true
  })
}
```

### 5. 文件管理模块 (`files.js`)

#### 功能概述
处理文件的上传、下载、预览、权限管理等功能。

#### 核心接口

##### 获取文件列表
```javascript
export function getFileList(params) {
  return request({
    url: '/files',
    method: 'get',
    params,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  page: 1,
  size: 20,
  keyword: '',
  type: '',        // image, document, video, audio
  folder: '',      // 文件夹路径
  uploader: '',    // 上传者
  startDate: '2024-01-01',
  endDate: '2024-01-31'
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '获取成功',
  data: {
    list: [
      {
        id: 1,
        fileName: 'document.pdf',
        originalName: '原始文件名.pdf',
        fileSize: 1024000,
        fileType: 'application/pdf',
        mimeType: 'pdf',
        url: 'https://example.com/files/document.pdf',
        thumbnail: 'https://example.com/thumbnails/document.jpg',
        uploader: 'admin',
        uploadTime: '2024-01-15 10:00:00',
        permissions: ['read', 'write'],
        tags: ['重要', '文档']
      }
    ],
    total: 200,
    page: 1,
    size: 20
  }
}
```

##### 上传文件
```javascript
export function uploadFile(file, onProgress) {
  const formData = new FormData()
  formData.append('file', file)
  
  return request({
    url: '/files/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    onUploadProgress: onProgress,
    needToken: true
  })
}
```

##### 下载文件
```javascript
export function downloadFile(id) {
  return request({
    url: `/files/${id}/download`,
    method: 'get',
    responseType: 'blob',
    needToken: true
  })
}
```

##### 删除文件
```javascript
export function deleteFile(id) {
  return request({
    url: `/files/${id}`,
    method: 'delete',
    needToken: true
  })
}
```

##### 创建文件夹
```javascript
export function createFolder(data) {
  return request({
    url: '/files/folder',
    method: 'post',
    data,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  folderName: '新文件夹',
  parentPath: '/documents',
  description: '文件夹描述'
}
```

### 6. 记录查询模块 (`record.js`)

#### 功能概述
处理流程执行记录、任务完成记录等历史数据的查询。

#### 核心接口

##### 获取执行记录
```javascript
export function getExecuteRecords(params) {
  return request({
    url: '/records/execute',
    method: 'get',
    params,
    needToken: true
  })
}
```

**请求参数：**
```javascript
{
  page: 1,
  size: 20,
  flowId: '',
  executor: '',
  status: 'completed',  // completed, failed, cancelled
  startDate: '2024-01-01',
  endDate: '2024-01-31'
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '获取成功',
  data: {
    list: [
      {
        id: 1,
        flowId: 1,
        flowName: '设备维护流程',
        executor: 'user1',
        executorName: '张三',
        status: 'completed',
        startTime: '2024-01-15 10:00:00',
        endTime: '2024-01-15 11:30:00',
        duration: 5400,  // 执行时长（秒）
        stepCount: 5,
        completedSteps: 5,
        result: {
          success: true,
          message: '执行成功',
          data: {}
        }
      }
    ],
    total: 500,
    page: 1,
    size: 20
  }
}
```

##### 获取任务记录
```javascript
export function getTaskRecords(params) {
  return request({
    url: '/records/task',
    method: 'get',
    params,
    needToken: true
  })
}
```

##### 获取记录详情
```javascript
export function getRecordDetail(id) {
  return request({
    url: `/records/${id}`,
    method: 'get',
    needToken: true
  })
}
```

### 7. 通用接口模块 (`common.js`)

#### 功能概述
提供系统通用的接口，如字典数据、系统配置等。

#### 核心接口

##### 获取字典数据
```javascript
export function getDictionary(type) {
  return request({
    url: `/common/dictionary/${type}`,
    method: 'get',
    needToken: true
  })
}
```

**响应数据：**
```javascript
{
  code: 200,
  message: '获取成功',
  data: [
    { code: 'maintenance', name: '维护' },
    { code: 'inspection', name: '检查' },
    { code: 'repair', name: '维修' }
  ]
}
```

##### 获取系统配置
```javascript
export function getSystemConfig() {
  return request({
    url: '/common/config',
    method: 'get',
    needToken: true
  })
}
```

##### 上传图片
```javascript
export function uploadImage(file) {
  const formData = new FormData()
  formData.append('image', file)
  
  return request({
    url: '/common/upload/image',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    needToken: true
  })
}
```

## 🎯 接口使用最佳实践

### 1. 错误处理
```javascript
// 在组件中使用接口
async fetchData() {
  try {
    const response = await getData(this.params)
    if (response.code === 200) {
      this.data = response.data
    } else {
      this.$message.error(response.message)
    }
  } catch (error) {
    console.error('获取数据失败:', error)
    this.$message.error('获取数据失败，请重试')
  }
}
```

### 2. 加载状态管理
```javascript
async fetchData() {
  this.loading = true
  try {
    const response = await getData(this.params)
    this.data = response.data
  } catch (error) {
    this.$message.error('获取数据失败')
  } finally {
    this.loading = false
  }
}
```

### 3. 分页处理
```javascript
async loadPage(page) {
  this.params.page = page
  await this.fetchData()
}

async handleSizeChange(size) {
  this.params.size = size
  this.params.page = 1
  await this.fetchData()
}
```

### 4. 搜索功能
```javascript
async handleSearch() {
  this.params.page = 1
  await this.fetchData()
}

// 防抖搜索
handleSearchDebounced: debounce(function() {
  this.handleSearch()
}, 300)
```

## 🔧 接口扩展开发

### 1. 添加新接口
1. 在对应的 API 文件中添加新方法
2. 使用统一的 request 封装
3. 添加适当的错误处理
4. 更新相关文档

### 2. 接口版本管理
```javascript
// 支持接口版本控制
export function getDataV2(params) {
  return request({
    url: '/api/v2/data',
    method: 'get',
    params,
    needToken: true
  })
}
```

### 3. 接口缓存
```javascript
// 对于不经常变化的数据，可以使用缓存
const cache = new Map()

export async function getCachedData(key) {
  if (cache.has(key)) {
    return cache.get(key)
  }
  
  const response = await getData()
  cache.set(key, response)
  return response
}
```

## 📚 接口文档维护

### 1. 接口文档规范
- 每个接口都要有清晰的注释
- 说明请求参数和响应格式
- 提供使用示例
- 记录错误码和错误信息

### 2. 接口测试
```javascript
// 接口测试示例
describe('API Tests', () => {
  test('should get user list', async () => {
    const response = await getUserList({ page: 1, size: 10 })
    expect(response.code).toBe(200)
    expect(response.data).toHaveProperty('list')
    expect(response.data).toHaveProperty('total')
  })
})
```

---

**提示**: 在使用 API 接口时，建议先查看接口文档了解参数格式和响应结构，确保正确处理各种情况。 