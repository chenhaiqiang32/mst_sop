<template>
  <div class="flow-container">
    <div class="flow-top">
      <el-row>
        <!--顶部工具菜单-->
        <el-col :span="24">
          <div class="ef-tooltar">
            <div class="ef-tooltar-l">
              <!-- 图标 -->
              <div class="sop-ico-main" v-if="$store.getters.flow.flowData">
                <img :src="$store.getters.flow.flowData.iconUrl" />
              </div>
              <!-- 名称 -->
              <span v-if="$store.getters.flow.flowData">{{
                $store.getters.flow.flowData.sopName
              }}</span>
            </div>
            <div class="ef-tooltar-m" v-if="$route.query.type=='sop_look'">
              <!-- 当存在嵌套流程时，显示切换按钮和保存位置按钮 -->
              <template v-if="hasNestedFlow">
                <!-- 切换按钮 -->
                <el-button
                  type="primary"
                  size="small"
                  @click="handleToggleFlowDetail"
                  :loading="loadingImplant"
                >
                  {{ isImplantMode ? '收起嵌套流程' : '展开嵌套流程' }}
                </el-button>
                <!-- 保存位置按钮 - 只在植入模式下显示 -->
                <el-button
                  v-if="isImplantMode"
                  type="warning"
                  size="small"
                  @click="handleSaveNestedFlowPosition"
                  :loading="loadingSavePosition"
                  style="margin-left: 10px;"
                >
                  保存位置
                </el-button>
                <!-- 上传pdf按钮 - 只在植入模式下显示 -->
                <!-- <el-button
                  v-if="isImplantMode"
                  type="success"
                  size="small"
                  @click="handleSaveFlowChart"
                  :loading="loadingSave"
                  style="margin-left: 10px;"
                >
                  上传pdf
                </el-button> -->
              </template>
              <!-- 当不存在嵌套流程时，只显示上传pdf按钮 -->
              <!-- <template v-else>
                
              </template> -->
              <el-button
                  type="success"
                  size="small"
                  @click="handleSaveFlowChart"
                  :loading="loadingSave"
                >
                  上传pdf
                </el-button>
              <el-button
                  size="small"
                  @click="handleToggleLanguage"
                  :loading="loadingLanguage"
                >
                  {{ currentLanguage === 'zh-CN' ? '切换成英文' : '切换成中文' }}
                </el-button>
            </div>
            <!-- 审核按钮 - 只在审核状态下显示 -->
            <div class="ef-tooltar-m" v-if="$route.query.sopStatus == 2">
              <el-button
                type="primary"
                size="small"
                @click="handleAudit"
                :loading="auditLoading"
              >
                <i class="el-icon-edit-outline"></i>
                {{ $t('m.m497') }}
              </el-button>
            </div>
            <div class="ef-tooltar-r">
              <div class="ef-tooltar-rl">
                <!-- 权限 -->
                <template v-for="(item, index) in permissionList">
                  <div class="ef-tooltar-rli" :key="`permission_item_${index}`" v-if="index <=
          (permissionList.length > 4 ? 3 : permissionList.length)
          ">
                    <el-tooltip class="tree-node-mr" effect="dark" :content="showPermissionUserLabel(item)"
                      placement="top">
                      <img :src="showIcon(item)" alt="" />
                    </el-tooltip>
                    <div class="ef-tooltar-rl-fix" :class="`bg-color-${(index % 4) + 1}`"></div>
                  </div>
                </template>
                <el-popover placement="bottom" width="200" trigger="hover" v-if="permissionList.length > 3">
                  <div class="permission-main">
                    <div class="permission-m-i" v-for="(item, index) in permissionList"
                      :key="`permission_m_i_${index}`">
                      <div class="permission-m-il">
                        <img :src="showIcon(item)" alt="" />
                        <div class="permission-m-il-fix" :class="`bg-color-${(index % 4) + 1}`"></div>
                      </div>
                      <div class="permission-m-im">
                        <div class="permission-m-imt">
                          <span>{{ item.relationName }} </span>
                        </div>
                        <div class="permission-m-imb">
                          <span>{{
          showUserPermission(item.permissionType)
        }}</span>
                        </div>
                      </div>
                      <div class="permission-m-ir">
                        <span></span>
                      </div>
                    </div>
                  </div>
                  <div class="ef-tooltar-rli more" slot="reference">
                    <i class="el-icon-more"></i>
                  </div>
                </el-popover>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="flow-main" v-if="initData">
      <flow-panel ref="logicFlowLookRef" :initData="initData"></flow-panel>
    </div>

    <!-- 审核弹窗 -->
    <el-dialog
      :title="$t('m.m497')"
      :visible.sync="auditDialogVisible"
      width="520px"
      v-if="auditDialogVisible"
      :close-on-click-modal="false"
      @close="handleAuditDialogClose"
      class="audit-dialog"
      :show-close="false"
    >
      <div class="audit-dialog-content">
        <!-- 审核信息卡片 -->
        <div class="audit-info-card" v-if="currentAuditRow">
          <div class="audit-info-header">
            <div class="audit-icon">
              <i class="el-icon-document"></i>
            </div>
            <div class="audit-info-text">
              <h4 class="audit-title">{{ currentAuditRow.sopName }}</h4>
              <p class="audit-subtitle">{{ $t('m.m22') }}: {{ currentAuditRow.masterName }}</p>
            </div>
          </div>
        </div>

        <!-- 审核表单 -->
        <div class="audit-form-section">
          <div class="audit-form-item">
            <label class="audit-label">
              <i class="el-icon-edit-outline"></i>
              {{ $t('m.m498') }}
            </label>
            <el-input
              v-model="auditForm.approvalRemark"
              type="textarea"
              :rows="4"
              :placeholder="$t('m.m499')"
              maxlength="500"
              show-word-limit
              class="audit-textarea"
            ></el-input>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="audit-actions">
          <div class="audit-buttons">
            <el-button
              @click="handleAuditDialogClose"
              size="medium"
              class="cancel-btn"
            >
              <i class="el-icon-close"></i>
              {{ $t('m.m129') }}
            </el-button>
            <el-button
              type="danger"
              @click="handleAuditReject"
              size="medium"
              :loading="auditLoading"
              class="reject-btn"
            >
              <i class="el-icon-circle-close" v-if="!auditLoading"></i>
              {{ $t('m.m500') }}
            </el-button>
            <el-button
              type="primary"
              @click="handleAuditApprove"
              size="medium"
              :loading="auditLoading"
              class="approve-btn"
            >
              <i class="el-icon-circle-check" v-if="!auditLoading"></i>
              {{ $t('m.m501') }}
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import FlowPanel from '@/components/logicflow/look'
import html2canvas from 'html2canvas'
import FileUploadUtilNew from '@/utils/fileUploadNew'
import { TemplateTrans } from '@/utils'
import { setGlobalLanguage, getGlobalLanguage } from '@/utils/request'
export default {
  name: 'FlowAddView',
  components: {
    FlowPanel
  },
  data() {
    return {
      editVisible: false,
      flowFormData: {},
      propsParams: null,
      permissionList: [],
      initData: null,
      loadingImplant: false,
      loadingSave: false,
      loadingSavePosition: false, // 新增：保存位置的加载状态
      isImplantMode: false, // 新增：标识当前是否为植入模式
      hasNestedFlow: false, // 新增：标识是否存在嵌套流程
      currentLanguage: 'zh-CN', // 当前语言状态
      loadingLanguage: false, // 语言切换加载状态
      // 审核相关数据
      auditDialogVisible: false,
      auditLoading: false,
      auditForm: {
        approvalRemark: '',
        approvalResult: null
      },
      currentAuditRow: null
    }
  },
  created() {
    // 初始化语言设置
    this.currentLanguage = getGlobalLanguage()
  },
  async mounted() {
    if (this.$route.query.type == 'sop_record') {
      this.handleClearInterval()
      await this.handleGetRecordDetail()
      this.handleIntervalGetRecordDetail()
    } else if (this.$route.query.type == 'sop_record_task') {
      this.handleClearInterval()
      await this.handleGetTaskRecordDetail()
      this.handleIntervalGetTaskRecordDetail()
    } else if (this.$route.query.type == 'sop_look') {
      await this.handleInitialFlowDetail()
    }
    if (this.$route.query.type != 'sop_record_task') {
      this.handleGetPermissionList(this.$store.getters.flow.flowData.sopCode)
    }
  },
  methods: {
    handleIntervalGetRecordDetail: function () {
      this.intervalRecord = setInterval(() => {
        this.handleGetRecordDetail()
      }, 1000 * 3)
    },
    handleIntervalGetTaskRecordDetail: function () {
      this.intervalTaskRecord = setInterval(() => {
        this.handleGetTaskRecordDetail()
      }, 1000 * 3)
    },
    handleGetRecordDetail: async function () {
      if (!this.$route.query.recordId) {
        return false
      }
      const res = await this.$store.dispatch('flow/getFlowLookRecordViewData', {
        recordId: this.$route.query.recordId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      if (res.data.sopRecordStatus !== 0) {
        this.handleClearInterval()
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)

      // 验证和修复 templateContent 数据结构
      if (!res.data.templateContent) {
        res.data.templateContent = {
          nodes: [],
          edges: []
        }
      } else {
        // 确保 nodes 和 edges 数组存在
        if (!Array.isArray(res.data.templateContent.nodes)) {
          res.data.templateContent.nodes = []
        }
        if (!Array.isArray(res.data.templateContent.edges)) {
          res.data.templateContent.edges = []
        }
      }

      this.initData = res.data.templateContent

      // 注意：这里不检测嵌套流程，只在初始化时检测一次
      if (this.$refs.logicFlowLookRef) {
        this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)
      }
    },
    // 任务流程记录
    handleGetTaskRecordDetail: async function () {
      if (!this.$route.query.taskId) {
        return false
      }
      const res = await this.$store.dispatch('flow/getFlowLookTaskViewData', {
        taskId: this.$route.query.taskId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      if (res.data.sopRecordStatus !== 0) {
        this.handleClearInterval()
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)

      // 验证和修复 templateContent 数据结构
      if (!res.data.templateContent) {
        res.data.templateContent = {
          nodes: [],
          edges: []
        }
      } else {
        // 确保 nodes 和 edges 数组存在
        if (!Array.isArray(res.data.templateContent.nodes)) {
          res.data.templateContent.nodes = []
        }
        if (!Array.isArray(res.data.templateContent.edges)) {
          res.data.templateContent.edges = []
        }
      }

      this.initData = res.data.templateContent

      // 注意：这里不检测嵌套流程，只在初始化时检测一次
      if (this.$refs.logicFlowLookRef) {
        this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)
      }
    },
    // 初始化获取流程详情（不切换模式状态）
    handleInitialFlowDetail: async function () {
      if (!this.$route.query.id) {
        this.$message.error('缺少必要参数')
        return false
      }

      this.loadingImplant = true
      try {
        // 初始化时获取普通详情，保持 isImplantMode 为 false
        const res = await this.$store.dispatch('flow/getFlowDetail', {
          id: this.$route.query.id
        })

        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }

        // 处理返回的数据
        this.$store.commit('flow/SET_FLOWDATA', res.data)

        // 验证和修复 templateContent 数据结构
        if (!res.data.templateContent) {
          res.data.templateContent = { nodes: [], edges: [] }
        } else {
          // 确保数组类型
          if (!Array.isArray(res.data.templateContent.nodes)) {
            res.data.templateContent.nodes = []
          }
          if (!Array.isArray(res.data.templateContent.edges)) {
            res.data.templateContent.edges = []
          }

          // 过滤无效的边
          res.data.templateContent.edges = res.data.templateContent.edges.filter(edge => {
            if (!edge?.sourceNodeId || !edge?.targetNodeId) {
              console.warn('发现无效的边数据，已过滤:', edge)
              return false
            }

            const sourceNode = res.data.templateContent.nodes.find(node => node.id === edge.sourceNodeId)
            const targetNode = res.data.templateContent.nodes.find(node => node.id === edge.targetNodeId)

            if (!sourceNode || !targetNode) {
              console.warn('边的源节点或目标节点不存在，已过滤:', {
                edge,
                sourceNode: !!sourceNode,
                targetNode: !!targetNode
              })
              return false
            }

            return true
          })
        }

        this.initData = res.data.templateContent

        // 检测是否存在嵌套流程
        this.checkNestedFlow(res.data.templateContent)

        if (this.$refs.logicFlowLookRef) {
          this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)
        }

        // 注意：这里不切换 isImplantMode 状态，保持初始的 false 状态
      } catch (error) {
        this.$message.error('获取流程详情失败')
        console.error('获取流程详情失败:', error)
      } finally {
        this.loadingImplant = false
      }
    },
    // 合并后的方法：切换获取流程详情
    handleToggleFlowDetail: async function () {
      if (!this.$route.query.id) {
        this.$message.error('缺少必要参数')
        return false
      }

      this.loadingImplant = true
      try {
        let res
        if (!this.isImplantMode) {
          // 获取普通详情
          res = await this.$store.dispatch('flow/getFlowDetailWithImplant', {
            id: this.$route.query.id
          })
        } else {
          // 获取植入详情
          res = await this.$store.dispatch('flow/getFlowDetail', {
            id: this.$route.query.id
          })
        }

        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }

        // 处理返回的数据
        this.$store.commit('flow/SET_FLOWDATA', res.data)

        // 验证和修复 templateContent 数据结构
        if (!res.data.templateContent) {
          res.data.templateContent = { nodes: [], edges: [] }
        } else {
          // 确保数组类型
          if (!Array.isArray(res.data.templateContent.nodes)) {
            res.data.templateContent.nodes = []
          }
          if (!Array.isArray(res.data.templateContent.edges)) {
            res.data.templateContent.edges = []
          }

          // 过滤无效的边
          res.data.templateContent.edges = res.data.templateContent.edges.filter(edge => {
            if (!edge?.sourceNodeId || !edge?.targetNodeId) {
              console.warn('发现无效的边数据，已过滤:', edge)
              return false
            }

            const sourceNode = res.data.templateContent.nodes.find(node => node.id === edge.sourceNodeId)
            const targetNode = res.data.templateContent.nodes.find(node => node.id === edge.targetNodeId)

            if (!sourceNode || !targetNode) {
              console.warn('边的源节点或目标节点不存在，已过滤:', {
                edge,
                sourceNode: !!sourceNode,
                targetNode: !!targetNode
              })
              return false
            }

            return true
          })
        }

        this.initData = res.data.templateContent

        // 注意：这里不重新检测嵌套流程，保持初始化时的检测结果
        if (this.$refs.logicFlowLookRef) {
          this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)

          // 调用流程自适应方法
          this.$nextTick(() => {
            // 根据 beautifyStatus 决定使用哪种自适应方法
            const beautifyStatus = res.data.beautifyStatus == 1 ? 0 : 1
            if (beautifyStatus != 1) {
              // 使用一键美化方法
              this.$refs.logicFlowLookRef.handleBeautifyNode()
            } else {
              // 使用适应方法
              this.$refs.logicFlowLookRef.handleTranslateCenter()
            }
          })
        }

        // 切换模式状态
        this.isImplantMode = !this.isImplantMode
      } catch (error) {
        const modeText = this.isImplantMode ? '普通详情' : '植入详情'
        this.$message.error(`获取${modeText}失败`)
        console.error(`获取${modeText}失败:`, error)
      } finally {
        this.loadingImplant = false
      }
    },
    // 检测是否存在嵌套流程
    checkNestedFlow: function (templateContent) {
      if (!templateContent || !templateContent.nodes) {
        this.hasNestedFlow = false
        return
      }

      // 遍历所有节点，检查是否有 type 为 "implant_sop" 的节点
      this.hasNestedFlow = templateContent.nodes.some(node => node.type === 'implant_sop')
    },
    showIcon: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require('@/assets/permission/dept.png')
      } else {
        return !row.iconUrl
          ? require('@/assets/image/layout/psn_default_icon.png')
          : row.iconUrl
      }
    },
    showPermissionUserLabel: function (row) {
      if (row.permissionType == -1) {
        return `${row.relationName} ${this.$t('m.m22')}`
      } else if (row.permissionType === 0) {
        return `${row.relationName} ${this.$t('m.m359')}`
      } else if (row.permissionType === 1) {
        return `${row.relationName} ${this.$t('m.m360')}`
      } else if (row.permissionType === 2) {
        return `${row.relationName} ${this.$t('m.m361')}`
      } else {
        return ''
      }
    },
    showUserPermission: function (permissionType) {
      if (permissionType == -1) {
        return this.$t('m.m22')
      } else if (permissionType === 0) {
        return this.$t('m.m359')
      } else if (permissionType === 1) {
        return this.$t('m.m360')
      } else if (permissionType === 2) {
        return this.$t('m.m361')
      }
    },
    handleGetPermissionList: async function (sopCode) {
      const res = await this.$store.dispatch('files/getSopPermissionList', {
        code: sopCode,
        queryName: null
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.permissionList = res.data
    },
    handleClearInterval: function () {
      if (this.intervalRecord) {
        clearInterval(this.intervalRecord)
      }
      if (this.intervalTaskRecord) {
        clearInterval(this.intervalTaskRecord)
      }
    },
    // 保存流程为图片
    handleSaveFlowChart: async function () {
      if (!this.$refs.logicFlowLookRef || !this.$refs.logicFlowLookRef.lf) {
        this.$message.error('流程数据未加载完成')
        return false
      }

      this.loadingSave = true
      try {
        // 获取流程容器元素
        const flowContainer = this.$refs.logicFlowLookRef.$refs.logicContainer
        if (!flowContainer) {
          this.$message.error('无法找到流程容器')
          return false
        }
        // 获取 SVG 中 <g> 标签的实际尺寸
        const svgElement = flowContainer.querySelector('svg')
        let width = 800 // 默认宽度
        let height = 600 // 默认高度

        if (svgElement) {
          const gElement = svgElement.querySelector('g')
          if (gElement) {
            // 获取 <g> 标签的边界框
            const bbox = gElement.getBBox()
            if (bbox && bbox.width > 0 && bbox.height > 0) {
              // 严格按照 <g> 标签的边界框尺寸，添加边距
              width = bbox.width + 100
              height = bbox.height + 100
              console.log('使用<g>标签边界框尺寸:', { width, height, bbox })
            } else {
              console.warn('无法获取<g>标签边界框，使用默认尺寸')
            }
          } else {
            console.warn('未找到<g>标签，使用默认尺寸')
          }
        } else {
          console.warn('未找到SVG元素，使用默认尺寸')
        }

        console.log('最终画布尺寸:', { width, height })

        // 临时调整容器样式以确保完整截取
        const originalOverflow = flowContainer.style.overflow
        const originalHeight = flowContainer.style.height
        const originalWidth = flowContainer.style.width

        // 设置容器样式以显示所有内容
        flowContainer.style.overflow = 'visible'
        flowContainer.style.height = height + 'px'
        flowContainer.style.width = width + 'px'

        // 将第一个节点移动到屏幕最上方，同时将最左边的节点移动到屏幕左侧
        let originalTransform = ''
        if (svgElement) {
          const gElement = svgElement.querySelector('g')
          if (gElement) {
            // 保存原始的transform
            originalTransform = gElement.getAttribute('transform') || ''

            // 获取所有节点
            const allNodes = gElement.querySelectorAll('[data-type], .lf-node')
            if (allNodes.length > 0) {
              const svgRect = svgElement.getBoundingClientRect()

              // 找到第一个节点（通常是开始节点）
              const firstNode = gElement.querySelector('[data-type="start"], .lf-node-start, .lf-node')

              // 找到最左边的节点
              let leftmostNode = allNodes[0]
              let leftmostX = Infinity

              allNodes.forEach(node => {
                const nodeRect = node.getBoundingClientRect()
                const nodeX = nodeRect.left - svgRect.left
                if (nodeX < leftmostX) {
                  leftmostX = nodeX
                  leftmostNode = node
                }
              })

              // 计算第一个节点的位置
              let moveY = 0
              if (firstNode) {
                const firstNodeRect = firstNode.getBoundingClientRect()
                const firstNodeY = firstNodeRect.top - svgRect.top
                moveY = -firstNodeY + 50 // 留50px的边距
              }

              // 计算最左边节点的位置
              let moveX = 0
              if (leftmostNode) {
                const leftmostNodeRect = leftmostNode.getBoundingClientRect()
                const leftmostNodeX = leftmostNodeRect.left - svgRect.left
                moveX = -leftmostNodeX + 50 // 留50px的边距
              }

              // 获取当前的transform
              const currentTransform = gElement.getAttribute('transform') || ''

              // 解析当前的translate值
              let currentTranslateX = 0
              let currentTranslateY = 0
              const translateMatch = currentTransform.match(/translate\(([^,)]+),\s*([^)]+)\)/)
              if (translateMatch) {
                currentTranslateX = parseFloat(translateMatch[1])
                currentTranslateY = parseFloat(translateMatch[2])
              }

              // 计算新的translate值
              const newTranslateX = currentTranslateX + moveX
              const newTranslateY = currentTranslateY + moveY

              // 构建新的transform
              let newTransform = currentTransform
              if (translateMatch) {
                // 替换现有的translate
                newTransform = currentTransform.replace(
                  /translate\([^)]+\)/,
                  `translate(${newTranslateX}, ${newTranslateY})`
                )
              } else {
                // 添加新的translate
                newTransform = `translate(${newTranslateX}, ${newTranslateY}) ${currentTransform}`.trim()
              }

              // 应用新的transform
              gElement.setAttribute('transform', newTransform)

              console.log('调整节点位置:', {
                firstNode: firstNode
                  ? {
                      position: { x: firstNode.getBoundingClientRect().left - svgRect.left, y: firstNode.getBoundingClientRect().top - svgRect.top },
                      moveY: moveY
                    }
                  : null,
                leftmostNode: {
                  position: { x: leftmostX, y: leftmostNode.getBoundingClientRect().top - svgRect.top },
                  moveX: moveX
                },
                newTransform: newTransform
              })
            }
          }
        }

        // 使用 html2canvas 截图，优化配置以保持样式一致性
        const canvas = await html2canvas(flowContainer, {
          backgroundColor: '#f4f4f4', // 与 LogicFlow 背景色一致
          scale: 2, // 提高图片清晰度
          useCORS: true,
          allowTaint: true,
          foreignObjectRendering: true, // 支持 SVG 和复杂样式
          removeContainer: false, // 不移除容器
          imageTimeout: 15000, // 增加图片加载超时时间
          logging: false, // 关闭日志
          width: width,
          height: height,
          x: 0,
          y: -122, // 移除 y 偏移，让 html2canvas 自动处理
          scrollX: 0,
          scrollY: 0,
          windowWidth: width, // 使用计算出的宽度
          windowHeight: height, // 使用计算出的高度
          // 确保所有样式都被正确渲染
          onclone: function (clonedDoc) {
            // 在克隆的文档中确保样式正确应用
            const clonedContainer = clonedDoc.querySelector('.logic-flow')
            if (clonedContainer) {
              // 确保背景色正确
              clonedContainer.style.backgroundColor = '#f4f4f4'
              // 确保字体正确渲染
              clonedContainer.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
              // 确保容器有正确的尺寸和位置
              clonedContainer.style.width = width + 'px'
              clonedContainer.style.height = height + 'px'
              clonedContainer.style.position = 'relative'
              clonedContainer.style.overflow = 'visible'
            }

            // 处理流程容器
            const clonedFlowContainer = clonedDoc.querySelector('.logic-flow-main')
            if (clonedFlowContainer) {
              clonedFlowContainer.style.width = width + 'px'
              clonedFlowContainer.style.height = height + 'px'
              clonedFlowContainer.style.overflow = 'visible'
            }

            // 确保所有 SVG 元素正确渲染
            const svgElements = clonedDoc.querySelectorAll('svg')
            svgElements.forEach(svg => {
              svg.style.display = 'block'
              svg.style.visibility = 'visible'
              // 确保 SVG 有正确的尺寸
              svg.setAttribute('width', width)
              svg.setAttribute('height', height)
              // 设置 viewBox 以确保完整显示
              svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
              svg.style.width = width + 'px'
              svg.style.height = height + 'px'
              svg.style.overflow = 'visible'

              // 确保 <g> 标签正确显示
              const gElements = svg.querySelectorAll('g')
              gElements.forEach(g => {
                g.style.display = 'block'
                g.style.visibility = 'visible'
                // 确保变换属性正确应用
                if (g.getAttribute('transform')) {
                  g.style.transform = g.getAttribute('transform')
                }
              })
            })

            // 确保所有图片元素正确渲染
            const imgElements = clonedDoc.querySelectorAll('img')
            imgElements.forEach(img => {
              img.style.display = 'block'
              img.style.visibility = 'visible'
            })

            // 确保所有文本元素正确渲染
            const textElements = clonedDoc.querySelectorAll('text')
            textElements.forEach(text => {
              text.style.display = 'block'
              text.style.visibility = 'visible'
            })
          }
        })

        // 恢复原始样式和transform
        flowContainer.style.overflow = originalOverflow
        flowContainer.style.height = originalHeight
        flowContainer.style.width = originalWidth

        // 恢复原始的transform
        if (svgElement && originalTransform !== undefined) {
          const gElement = svgElement.querySelector('g')
          if (gElement) {
            // 恢复原始的transform
            gElement.setAttribute('transform', originalTransform)
            console.log('恢复原始transform:', originalTransform)
          }
        }

        // 将Canvas转换为File对象
        const flowName = this.$store.getters.flow.flowData?.sopName || '流程'
        const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '')
        const filename = `${flowName}_${timestamp}.png`

        // 将Canvas转换为File对象
        const imageFile = await this.canvasToFile(canvas, filename, 'image/png', 1.0)
        // 使用新的上传方法上传图片到文件服务器
        console.log('上传文件名称:look.vue');
        const result = await FileUploadUtilNew.uploadFile(imageFile, this.$route.query.id, '', 'flowchart')
        const imageUrl = result.objectKey
        console.log('图片上传成功，ObjectKey:', imageUrl)

        // 调用测试SOP上传接口
        const uploadRes = await this.$store.dispatch('flow/testSopUpload', {
          sopId: this.$route.query.id,
          imageUrl: imageUrl
        })

        if (uploadRes.code != 200) {
          this.$message.error(uploadRes.msg || '上传到服务器失败')
          return false
        }

        // 同时提供下载功能
        const dataURL = canvas.toDataURL('image/png', 1.0)
        const link = document.createElement('a')
        link.href = dataURL
        link.download = filename

        // 触发下载
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        this.$message.success('流程图片保存并上传成功')
      } catch (error) {
        console.error('保存流程图片失败:', error)
        this.$message.error('保存流程图片失败: ' + error.message)
      } finally {
        this.loadingSave = false
      }
    },
    // 保存嵌套流程位置
    handleSaveNestedFlowPosition: async function () {
      if (!this.$route.query.id) {
        this.$message.error('缺少必要参数')
        return false
      }

      this.loadingSavePosition = true
      try {
        // 从 LogicFlow 实例获取最新的节点位置数据
        if (!this.$refs.logicFlowLookRef || !this.$refs.logicFlowLookRef.lf) {
          this.$message.error('流程数据未加载完成')
          return false
        }

        // 获取最新的图形数据（包含拖动后的位置）
        const latestGraphData = this.$refs.logicFlowLookRef.lf.getGraphData()
        console.log('最新位置数据:', latestGraphData.nodes[0]?.type, latestGraphData.nodes[0]?.x, latestGraphData.nodes[0]?.y)

        if (!latestGraphData || !latestGraphData.nodes || latestGraphData.nodes.length === 0) {
          this.$message.error('流程数据不存在')
          return false
        }

        // 准备保存的数据
        const saveData = {
          sopId: this.$route.query.id,
          unfoldTemplateContent: latestGraphData
        }

        // 调用保存嵌套流程位置接口
        const res = await this.$store.dispatch('flow/saveUnfoldTemplateContent', saveData)
        if (res.code != 200) {
          this.$message.error(res.msg || '保存失败')
          return false
        }

        this.$message.success('嵌套流程位置保存成功')
      } catch (error) {
        console.error('保存嵌套流程位置失败:', error)
        this.$message.error('保存嵌套流程位置失败: ' + (error.message || '未知错误'))
      } finally {
        this.loadingSavePosition = false
      }
    },
    // 切换语言
    handleToggleLanguage: async function () {
      this.loadingLanguage = true
      try {
        // 切换语言状态
        this.currentLanguage = this.currentLanguage === 'zh-CN' ? 'en-US' : 'zh-CN'

        // 更新全局语言设置
        setGlobalLanguage(this.currentLanguage)
        console.log('语言已切换为:', this.currentLanguage)

        // 重新获取流程详情并渲染
        await this.handleInitialFlowDetail()

        // 如果当前有选中的节点，重新获取节点数据
        const activeElement = this.$store.getters.flow.activeElement
        if (activeElement && activeElement.type !== 'sequence') {
          await this.handleRefreshNodeData(activeElement)
        }
      } catch (error) {
        console.error('切换语言失败:', error)
        // 如果失败，恢复原语言状态
        this.currentLanguage = this.currentLanguage === 'zh-CN' ? 'en-US' : 'zh-CN'
      } finally {
        this.loadingLanguage = false
      }
    },
    // 重新获取节点数据
    handleRefreshNodeData: async function (node) {
      try {
        const res = await this.$store.dispatch('step/getNode', {
          id: node.id
        })
        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }
        this.$nextTick(() => {
          const nodeFormData = TemplateTrans(node.type + '_template', res.data)
          console.log('nodeFormData-handleRefreshNodeData', nodeFormData)
          this.$store.commit('flow/SET_FLOWFORMDATA', nodeFormData)
          this.$store.commit('flow/SET_FLOWTEMPLATEDATA', res.data.stepContent)
        })
      } catch (error) {
        console.error('重新获取节点数据失败:', error)
      }
    },
    // 将Canvas转换为File对象
    canvasToFile: function (canvas, filename = 'image.png', type = 'image/png', quality = 1.0) {
      return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], filename, { type })
            resolve(file)
          } else {
            reject(new Error('Canvas转换失败'))
          }
        }, type, quality)
      })
    },
    // 审核相关方法
    handleAudit: function () {
      // 使用当前流程数据作为审核数据
      this.currentAuditRow = this.$store.getters.flow.flowData
      this.auditForm.approvalRemark = ''
      this.auditForm.approvalResult = null
      this.auditDialogVisible = true
    },
    handleAuditDialogClose: function () {
      this.auditDialogVisible = false
      this.currentAuditRow = null
      this.auditForm.approvalRemark = ''
      this.auditForm.approvalResult = null
    },
    handleAuditApprove: function () {
      this.auditForm.approvalResult = 1
      this.submitAudit()
    },
    handleAuditReject: function () {
      this.auditForm.approvalResult = 0
      this.submitAudit()
    },
    submitAudit: async function () {
      if (!this.currentAuditRow) {
        this.$message.error('审核数据异常')
        return
      }

      this.auditLoading = true
      try {
        const res = await this.$store.dispatch('flow/approvalFlow', {
          sopId: this.currentAuditRow.sopId,
          approvalRemark: this.auditForm.approvalRemark,
          approvalResult: this.auditForm.approvalResult
        })

        if (res.code === 200) {
          this.$message.success(this.auditForm.approvalResult === 1 ? '审核通过' : '审核拒绝')
          // 审核完成后通知父窗口刷新数据
          console.log('发送审核完成消息到父窗口')
          if (window.opener) {
            window.opener.postMessage({ type: 'audit-completed' }, '*')
          }
          this.handleAuditDialogClose()
          // 关闭当前窗口
          window.close()
        } else {
          this.$message.error(res.msg || '审核失败')
        }
      } catch (error) {
        this.$message.error('审核失败')
        console.error('审核失败:', error)
      } finally {
        this.auditLoading = false
      }
    }
  },
  beforeDestroy() {
    this.handleClearInterval()
  }
}
</script>

<style lang="scss" scoped>
.flow-container {
  width: 100%;
  height: 100%;

  .flow-top {
    height: 60px;
  }

  .flow-main {
    width: 100%;
    display: flex;
    height: calc(100% - 65px);
    margin-top: 1px;
    justify-content: space-between;
    overflow: hidden;

    .flow-main-l {
      flex-shrink: 0;
      width: 210px;
      height: 100%;
      overflow: hidden;
      overflow-y: scroll;
      border-right: 1px solid #dce3e8;
      box-sizing: content-box;
      -webkit-box-align: stretch;
      align-items: stretch;
      background: rgb(255, 255, 255);
      border-right: 1px solid rgb(219, 219, 219);
      z-index: 4;
    }

    .flow-main-m {
      width: calc(100% - 211px);
      height: calc(100% - 10px);
      overflow: scroll;
      overflow: overlay;
      margin: 0 1px;
    }

    .flow-main-r {
      flex-shrink: 0;
      width: 320px;
      height: 100%;
      box-shadow: rgb(219 219 219) -1px 0px 0px;
      z-index: 4;
      border-left: 1px solid #dce3e8;
      background-color: rgb(255, 255, 255);
      position: relative;

      .ef-node-form-showView {
        position: absolute;
        width: 640px;
        height: 360px;
        bottom: 0;
        z-index: 111;
        overflow: hidden;

        &.show {
          right: 320px;
          transform: scale(1);
          transition: all 0.5s;
        }

        &.hide {
          right: 0;
          transform: scale(0.5);
          transform-origin: right bottom;
          transition: all 0.5s;
        }

        .showViewVisible {
          width: 30px;
          height: 30px;
          cursor: pointer;
          background: rgba($color: #ffffff, $alpha: 0.1);
          position: absolute;
          top: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 666;

          img {
            flex-shrink: 0;
            width: 18px;
            height: 18px;
          }
        }
      }
    }
  }

  .panel-c-fixed {
    height: 50px;
    position: absolute;
    top: 4.25rem;
    display: flex;
    align-items: center;
    z-index: 999;

    &.showForm {
      right: 325px;
    }

    &.hideForm {
      right: 5px;
    }
  }

  .ef-tooltar-l {

    .sop-ico-main {
      cursor: pointer;
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      position: relative;
      margin-right: 20px;

      .sop-ico-m-upload {
        width: 100% !important;
        height: 100% !important;
      }

      img {
        width: 36px;
        height: 36px;
        border-radius: 8px;
      }

      .sop-ico-m-f {
        position: absolute;
        bottom: 1px;
        right: 3px;

        i {
          font-size: 12px;
          color: #ffffff;
        }
      }
    }

  }

  .ef-tooltar-m {
    display: flex;
    align-items: center;
    justify-content: center;

    .sop-name-input {
      max-width: 200px;
    }
  }

  .ef-tooltar-rl {
    display: flex;
    align-items: center;

    .ef-tooltar-rli {
      flex-shrink: 0;
      width: 1.875rem;
      height: 1.875rem;
      position: relative;
      margin: 0 0.25rem;
      cursor: pointer;

      img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }

      .ef-tooltar-rl-fix {
        position: absolute;
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        border: 0.125rem solid #ffffff;
        bottom: -0.1875rem;
        right: -0.1875rem;
      }

      &.more {
        background-color: #f2f8ff;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;

        i {
          font-size: 0.75rem;
          color: #2883fb;
        }
      }
    }
  }

  .ef-tooltar-line {
    margin: 0 15px;
    flex-shrink: 0;
    height: 70%;
    width: 1px;
    background-color: #C6C6C6;
  }

  $colors: #2883fb, #fb8128, #fb2828, #31d109, #a909d1, #e8a700;

  @for $i from 1 through length($colors) {
    $color: nth($colors, $i);

    .bg-color-#{$i} {
      background-color: $color;
    }
  }
}

// 审核弹窗样式
::v-deep .audit-dialog {
  .el-dialog {
    border-radius: 12px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  .el-dialog__header {
    background: #409eff;
    color: white;
    padding: 20px 24px;
    margin: 0;
    border-bottom: none;

    .el-dialog__title {
      font-size: 18px;
      font-weight: 600;
      color: white;
    }
  }

  .el-dialog__body {
    padding: 0;
  }
}

.audit-dialog-content {
  padding: 0;

  // 审核信息卡片
  .audit-info-card {
    background: #f8f9fa;
    padding: 20px 24px;
    border-bottom: 1px solid #e4e7ed;

    .audit-info-header {
      display: flex;
      align-items: center;
      gap: 16px;

      .audit-icon {
        width: 48px;
        height: 48px;
        background: #409eff;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);

        i {
          font-size: 24px;
          color: white;
        }
      }

      .audit-info-text {
        flex: 1;

        .audit-title {
          margin: 0 0 4px 0;
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          line-height: 1.4;
        }

        .audit-subtitle {
          margin: 0;
          font-size: 14px;
          color: #909399;
          line-height: 1.4;
        }
      }
    }
  }

  // 审核表单区域
  .audit-form-section {
    padding: 24px;
    background: white;

    .audit-form-item {
      margin-bottom: 0;

      .audit-label {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        font-size: 14px;
        font-weight: 600;
        color: #303133;

        i {
          color: #409eff;
          font-size: 16px;
        }
      }

      .audit-textarea {
        width: 100%;

        ::v-deep .el-textarea__inner {
          border-radius: 8px;
          border: 1px solid #dcdfe6;
          transition: all 0.3s ease;
          font-size: 14px;
          line-height: 1.6;
          padding: 12px 16px;
          background: white;

          &:focus {
            border-color: #409eff;
            outline: none;
            box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
          }

          &::placeholder {
            color: #c0c4cc;
          }
        }

        ::v-deep .el-input__count {
          background: transparent;
          color: #c0c4cc;
          font-size: 12px;
        }
      }
    }
  }

  // 操作按钮区域
  .audit-actions {
    background: #f8f9fa;
    padding: 20px 24px;
    border-top: 1px solid #e4e7ed;

    .audit-buttons {
      display: flex;
      justify-content: flex-end;
      gap: 12px;

      .el-button {
        min-width: 100px;
        height: 40px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 6px;

        i {
          font-size: 16px;
        }

        &.cancel-btn {
          background: #f5f7fa;
          border: 1px solid #dcdfe6;
          color: #606266;

          &:hover {
            background: #ecf5ff;
            border-color: #b3d8ff;
            color: #409eff;
          }
        }

        &.reject-btn {
          background: #f56c6c;
          border: 1px solid #f56c6c;
          color: white;

          &:hover {
            background: #f78989;
            border-color: #f78989;
          }
        }

        &.approve-btn {
          background: #67c23a;
          border: 1px solid #67c23a;
          color: white;

          &:hover {
            background: #85ce61;
            border-color: #85ce61;
          }
        }

        &.is-loading {
          opacity: 0.8;
          cursor: not-allowed;
        }
      }
    }
  }
}
</style>
