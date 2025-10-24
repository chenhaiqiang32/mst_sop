/**
 * 阳光储能SOP管理系统 SDK
 * 版本: 1.0.0
 * 作者: 南京魔数团
 * 描述: 提供SOP管理系统的核心功能接口
 */

class YGChunengSOP {
  constructor(options = {}) {
    this.baseURL = options.baseURL || '/api'
    this.token = options.token || null
    this.timeout = options.timeout || 50000
    this.language = options.language || 'zh-CN'
    
    // 初始化axios实例
    this.initAxios()
  }

  /**
   * 初始化axios实例
   */
  initAxios() {
    // 这里需要引入axios，实际使用时需要确保axios可用
    if (typeof axios === 'undefined') {
      throw new Error('axios is required. Please include axios library.')
    }
    
    this.axios = axios.create({
      baseURL: this.baseURL,
      timeout: this.timeout,
      headers: {
        'User-Client': '3',
        'Accept-Language': this.language,
        'Language': this.language === 'zh-CN' ? 'zh' : 'en'
      }
    })

    // 请求拦截器
    this.axios.interceptors.request.use(
      (config) => {
        if (this.token) {
          config.headers.Authorization = this.token
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // 响应拦截器
    this.axios.interceptors.response.use(
      (response) => {
        const res = response.data
        if ([401].includes(res.code)) {
          this.emit('token-refresh')
          return res
        }
        if ([403].includes(res.code)) {
          this.emit('no-permission')
          return false
        }
        return res
      },
      (error) => {
        return Promise.reject(error)
      }
    )
  }

  /**
   * 设置认证token
   * @param {string} token - 认证token
   */
  setToken(token) {
    this.token = token
  }

  /**
   * 设置语言
   * @param {string} language - 语言代码 (zh-CN, en-US)
   */
  setLanguage(language) {
    this.language = language
    this.axios.defaults.headers['Accept-Language'] = language
    this.axios.defaults.headers['Language'] = language === 'zh-CN' ? 'zh' : 'en'
  }

  /**
   * 事件发射器
   * @param {string} event - 事件名称
   * @param {any} data - 事件数据
   */
  emit(event, data) {
    if (typeof window !== 'undefined' && window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent(event, { detail: data }))
    }
  }

  // ==================== 流程管理 ====================

  /**
   * 获取流程列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 流程列表
   */
  async getFlowList(params = {}) {
    return this.axios.get('/sop/main/listSop', { params })
  }

  /**
   * 获取流程详情
   * @param {string|number} id - 流程ID
   * @returns {Promise} 流程详情
   */
  async getFlowDetail(id) {
    return this.axios.get(`/sop/main/${id}`)
  }

  /**
   * 创建流程
   * @param {Object} data - 流程数据
   * @returns {Promise} 创建结果
   */
  async createFlow(data) {
    return this.axios.post('/sop/main', data)
  }

  /**
   * 更新流程
   * @param {string|number} id - 流程ID
   * @param {Object} data - 更新数据
   * @returns {Promise} 更新结果
   */
  async updateFlow(id, data) {
    return this.axios.put(`/sop/main/${id}`, data)
  }

  /**
   * 删除流程
   * @param {string|number} id - 流程ID
   * @returns {Promise} 删除结果
   */
  async deleteFlow(id) {
    return this.axios.post(`/sop/main/delete/${id}`)
  }

  /**
   * 发布流程
   * @param {Object} data - 发布数据
   * @returns {Promise} 发布结果
   */
  async publishFlow(data) {
    return this.axios.put('/sop/main/publish', data)
  }

  /**
   * 撤销流程
   * @param {string|number} id - 流程ID
   * @returns {Promise} 撤销结果
   */
  async destroyFlow(id) {
    return this.axios.put(`/sop/main/destroy/${id}`)
  }

  /**
   * 复制流程
   * @param {string|number} id - 流程ID
   * @returns {Promise} 复制结果
   */
  async copyFlow(id) {
    return this.axios.post(`/sop/main/copy/${id}`)
  }

  /**
   * 星标流程
   * @param {string|number} sopId - 流程ID
   * @returns {Promise} 星标结果
   */
  async starFlow(sopId) {
    return this.axios.post(`/sop/collect/${sopId}`)
  }

  /**
   * 取消星标
   * @param {string|number} sopId - 流程ID
   * @returns {Promise} 取消星标结果
   */
  async unstarFlow(sopId) {
    return this.axios.post(`/sop/collect/delete/${sopId}`)
  }

  // ==================== 节点管理 ====================

  /**
   * 获取节点详情
   * @param {string|number} id - 节点ID
   * @returns {Promise} 节点详情
   */
  async getNode(id) {
    return this.axios.get(`/sop/step/${id}`)
  }

  /**
   * 创建节点
   * @param {Object} data - 节点数据
   * @returns {Promise} 创建结果
   */
  async createNode(data) {
    return this.axios.post('/sop/step', data)
  }

  /**
   * 更新节点
   * @param {string|number} id - 节点ID
   * @param {Object} data - 更新数据
   * @returns {Promise} 更新结果
   */
  async updateNode(id, data) {
    return this.axios.put(`/sop/step/${id}`, data)
  }

  /**
   * 删除节点
   * @param {string|number} id - 节点ID
   * @returns {Promise} 删除结果
   */
  async deleteNode(id) {
    return this.axios.post(`/sop/step/delete/${id}`)
  }

  /**
   * 复制节点
   * @param {Object} data - 复制数据
   * @returns {Promise} 复制结果
   */
  async copyNode(data) {
    return this.axios.post('/sop/step/copy/v1', data)
  }

  /**
   * 转换节点类型
   * @param {Object} data - 转换数据
   * @returns {Promise} 转换结果
   */
  async transformNode(data) {
    return this.axios.post('/sop/step/convert', data)
  }

  /**
   * 自动保存节点
   * @param {Object} data - 保存数据
   * @returns {Promise} 保存结果
   */
  async autoSaveNode(data) {
    return this.axios.put('/sop/step/auto', data)
  }

  // ==================== 任务管理 ====================

  /**
   * 获取任务列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 任务列表
   */
  async getTaskList(params = {}) {
    return this.axios.get('/sop/task/listTaskWithStatistics', { params })
  }

  /**
   * 获取任务记录列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 任务记录列表
   */
  async getTaskRecordList(params = {}) {
    return this.axios.get('/sop/task/record/list', { params })
  }

  /**
   * 取消任务
   * @param {string|number} id - 任务ID
   * @returns {Promise} 取消结果
   */
  async cancelTask(id) {
    return this.axios.get(`/sop/task/cancel/${id}`)
  }

  /**
   * 获取任务状态列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 状态列表
   */
  async getTaskStatusList(params = {}) {
    return this.axios.get('/sop/task/status/select', { params })
  }

  // ==================== 任务设计 ====================

  /**
   * 创建任务设计
   * @param {Object} data - 设计数据
   * @returns {Promise} 创建结果
   */
  async createTaskPlan(data) {
    return this.axios.post('/sop/task/plan', data)
  }

  /**
   * 获取任务设计列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 设计列表
   */
  async getTaskPlanList(params = {}) {
    return this.axios.get('/sop/task/plan/list', { params })
  }

  /**
   * 获取任务设计详情
   * @param {string|number} planId - 设计ID
   * @returns {Promise} 设计详情
   */
  async getTaskPlanDetail(planId) {
    return this.axios.get(`/sop/task/plan/${planId}`)
  }

  /**
   * 更新任务设计
   * @param {string|number} planId - 设计ID
   * @param {Object} data - 更新数据
   * @returns {Promise} 更新结果
   */
  async updateTaskPlan(planId, data) {
    return this.axios.put(`/sop/task/plan/${planId}`, data)
  }

  /**
   * 删除任务设计
   * @param {string|number} planId - 设计ID
   * @returns {Promise} 删除结果
   */
  async deleteTaskPlan(planId) {
    return this.axios.post(`/sop/task/plan/delete/${planId}`)
  }

  // ==================== 记录管理 ====================

  /**
   * 获取记录列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 记录列表
   */
  async getRecordList(params = {}) {
    return this.axios.get('/sop/record/listAll', { params })
  }

  /**
   * 获取记录步骤列表
   * @param {string|number} recordId - 记录ID
   * @param {Object} params - 查询参数
   * @returns {Promise} 步骤列表
   */
  async getRecordStepList(recordId, params = {}) {
    return this.axios.get(`/sop/step/record/list/${recordId}`, { params })
  }

  /**
   * 获取记录统计
   * @param {Object} params - 查询参数
   * @returns {Promise} 统计数据
   */
  async getRecordStatistics(params = {}) {
    return this.axios.get('/sop/record/status/statistics', { params })
  }

  // ==================== 用户管理 ====================

  /**
   * 获取用户信息
   * @returns {Promise} 用户信息
   */
  async getUserInfo() {
    return this.axios.get('/sop/userCompany/userInfo')
  }

  /**
   * 获取组织架构树
   * @param {Object} params - 查询参数
   * @returns {Promise} 组织架构
   */
  async getOrgTree(params = {}) {
    return this.axios.get('/sop/company/treeData', { params })
  }

  /**
   * 获取执行人列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 执行人列表
   */
  async getExecutorList(params = {}) {
    return this.axios.get('/sop/userCompany/searchUsers', { params })
  }

  // ==================== 文件管理 ====================

  /**
   * 获取COS上传参数
   * @param {Object} params - 查询参数
   * @returns {Promise} COS参数
   */
  async getCOSParams(params = {}) {
    return this.axios.get('/sop/credential/cos', { params })
  }

  /**
   * 获取文件上传凭证
   * @param {Object} params - 查询参数
   * @returns {Promise} 上传凭证
   */
  async getFileUploadCredential(params = {}) {
    return this.axios.get('/sop/file/upload/credential', { params })
  }

  /**
   * 上传文件到Minio
   * @param {FormData} data - 文件数据
   * @param {Object} headers - 请求头
   * @returns {Promise} 上传结果
   */
  async uploadFileMinio(data, headers = {}) {
    return this.axios.post('/document/minio/file/upload', data, { headers })
  }

  // ==================== 组管理 ====================

  /**
   * 创建组
   * @param {Object} data - 组数据
   * @returns {Promise} 创建结果
   */
  async createGroup(data) {
    return this.axios.post('/sop/team', data)
  }

  /**
   * 获取组列表
   * @param {Object} params - 查询参数
   * @returns {Promise} 组列表
   */
  async getGroupList(params = {}) {
    return this.axios.get('/sop/team/list', { params })
  }

  /**
   * 更新组
   * @param {string|number} id - 组ID
   * @param {Object} data - 更新数据
   * @returns {Promise} 更新结果
   */
  async updateGroup(id, data) {
    return this.axios.put(`/sop/team/${id}`, data)
  }

  /**
   * 删除组
   * @param {string|number} teamId - 组ID
   * @returns {Promise} 删除结果
   */
  async deleteGroup(teamId) {
    return this.axios.post(`/sop/team/delete/${teamId}`)
  }

  // ==================== AI功能 ====================

  /**
   * AI生成流程
   * @param {Object} data - 生成数据
   * @returns {Promise} 生成结果
   */
  async generateFlowWithAI(data) {
    return this.axios.post('/sop/main/ai/process', data)
  }

  /**
   * AI文本生成
   * @param {Object} data - 生成数据
   * @returns {Promise} 生成结果
   */
  async generateTextWithAI(data) {
    return this.axios.post('/sop/main/ai/process/text', data)
  }

  /**
   * 获取AI生成结果
   * @param {string|number} sopId - 流程ID
   * @returns {Promise} 生成结果
   */
  async getAIGenerateResult(sopId) {
    return this.axios.get(`/sop/main/ai/process/data/${sopId}`)
  }

  // ==================== 导入导出 ====================

  /**
   * 导入JSON流程
   * @param {Object} data - 导入数据
   * @returns {Promise} 导入结果
   */
  async importFlowJson(data) {
    return this.axios.post('/sop/main/import/json', data)
  }

  /**
   * 导入Excel流程
   * @param {Object} data - 导入数据
   * @returns {Promise} 导入结果
   */
  async importFlowExcel(data) {
    return this.axios.post('/sop/main/import/excel', data)
  }

  /**
   * 导出记录PDF
   * @param {Object} data - 导出数据
   * @returns {Promise} 导出结果
   */
  async exportRecordPDF(data) {
    return this.axios.post('/sop/record/import/pdf', data, {
      responseType: 'arraybuffer'
    })
  }

  /**
   * 导出记录Excel
   * @param {Object} data - 导出数据
   * @returns {Promise} 导出结果
   */
  async exportRecordExcel(data) {
    return this.axios.post('/sop/record/import/batch/excel', data, {
      responseType: 'arraybuffer'
    })
  }

  // ==================== 工具方法 ====================

  /**
   * 检查流程是否可编辑
   * @param {Object} data - 检查数据
   * @returns {Promise} 检查结果
   */
  async checkFlowEditable(data) {
    return this.axios.post('/sop/main/edit/check', data)
  }

  /**
   * 获取流程模板数据
   * @returns {Promise} 模板数据
   */
  async getFlowTemplateData() {
    return this.axios.get('/sop/main/sample/file')
  }

  /**
   * 获取平台信息
   * @param {Object} params - 查询参数
   * @returns {Promise} 平台信息
   */
  async getPlatformInfo(params = {}) {
    return this.axios.get('/sop/page/dynamic/config', { params })
  }

  /**
   * 获取快捷入口
   * @returns {Promise} 快捷入口列表
   */
  async getQuickList() {
    return this.axios.get('/sop/quick/list')
  }
}

// 导出SDK类
if (typeof module !== 'undefined' && module.exports) {
  module.exports = YGChunengSOP
} else if (typeof window !== 'undefined') {
  window.YGChunengSOP = YGChunengSOP
}

// 如果支持ES6模块
if (typeof exports !== 'undefined') {
  exports.default = YGChunengSOP
}



