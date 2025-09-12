<template>
  <div class="flow-container">
    <div class="flow-top">
      <el-row>
        <!--顶部工具菜单-->
        <el-col :span="24">
          <div class="ef-tooltar">
            <div class="ef-tooltar-l">
              <el-tooltip class="item" effect="dark" :content="$t('m.m57')" placement="bottom">
                <div class="ef-tooltar-back" @click="handleBack">
                  <i class="el-icon-arrow-left"></i>
                </div>
              </el-tooltip>
              <!-- 图标编辑 -->
              <div class="sop-ico-main">
                <el-upload
                  class="sop-ico-m-upload"
                  v-loading="iconLoading"
                  action="/"
                  :show-file-list="false"
                  accept=".jpg,.jpeg,.png,.gif"
                  :http-request="handleUploadIcon"
                >
                  <template
                    v-if="$store.getters.flow.flowData && $store.getters.flow.flowData.iconUrl"
                  >
                    <img :src="$store.getters.flow.flowData.iconUrl" />
                  </template>
                  <template v-else>
                    <img :src="require('@/assets/flow/flow_default_icon.png')" alt="" />
                  </template>
                  <div class="sop-ico-m-f">
                    <i class="el-icon-edit"></i>
                  </div>
                </el-upload>
              </div>
              <!-- 名称编辑 -->
              <el-input
                class="sop-name-input"
                ref="sopNameInput"
                v-if="editVisible && $i18n.locale === 'zh-CN'"
                size="small"
                v-model="flowFormData.sopName"
                @blur="handleSopNameBlur"
                @keyup.enter.native="handleSopNameEnter"
                maxlength="20"
              ></el-input>
              <el-input
                class="sop-name-input"
                ref="sopNameInput"
                v-else-if="editVisible && $i18n.locale !== 'zh-CN'"
                size="small"
                v-model="flowFormData.sopDesc"
                @blur="handleSopNameBlur"
                @keyup.enter.native="handleSopNameEnter"
                maxlength="20"
              ></el-input>
              <template v-else>
                <el-tooltip
                  :content="
                    !$store.getters.flow.flowData
                      ? ''
                      : $i18n.locale === 'zh-CN'
                      ? $store.getters.flow.flowData.sopName
                      : $store.getters.flow.flowData.sopDesc
                  "
                  effect="dark"
                >
                  <span class="sop-name-main" @click="handleSopNameEdit">{{
                    !$store.getters.flow.flowData
                      ? ''
                      : $i18n.locale === 'zh-CN'
                      ? $store.getters.flow.flowData.sopName
                      : $store.getters.flow.flowData.sopDesc
                  }}</span>
                </el-tooltip>
              </template>
            </div>
            <div class="ef-tooltar-m"></div>
            <div class="ef-tooltar-r">
              <div class="ef-tooltar-rl" v-if="permissionList && permissionList.length > 0">
                <!-- 权限 -->
                <template v-for="(item, index) in permissionList">
                  <div
                    class="ef-tooltar-rli"
                    :key="`permission_item_${index}`"
                    v-if="index <= (permissionList.length > 4 ? 3 : permissionList.length)"
                  >
                    <el-tooltip
                      class="tree-node-mr"
                      effect="dark"
                      :content="showPermissionUserLabel(item)"
                      placement="top"
                    >
                      <img :src="showIcon(item)" alt="" />
                    </el-tooltip>
                    <div class="ef-tooltar-rl-fix" :class="`bg-color-${(index % 4) + 1}`"></div>
                  </div>
                </template>
                <el-popover
                  placement="bottom"
                  width="200"
                  trigger="hover"
                  v-if="permissionList.length > 3"
                >
                  <div class="permission-main">
                    <div
                      class="permission-m-i"
                      v-for="(item, index) in permissionList"
                      :key="`permission_m_i_${index}`"
                    >
                      <div class="permission-m-il">
                        <img :src="showIcon(item)" alt="" />
                        <div
                          class="permission-m-il-fix"
                          :class="`bg-color-${(index % 4) + 1}`"
                        ></div>
                      </div>
                      <div class="permission-m-im">
                        <div class="permission-m-imt">
                          <span>{{ item.relationName }} </span>
                        </div>
                        <div class="permission-m-imb">
                          <span>{{ showUserPermission(item.permissionType) }}</span>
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
              <div
                class="ef-tooltar-ri menu bg-blue"
                v-if="
                  $store.getters.flow.flowData &&
                  ($store.getters.flow.flowData.permissionType === -1 ||
                    $store.getters.flow.flowData.permissionType === 0)
                "
                @click="handleSharePermission"
              >
                <i class="iconfont sop-fenxiang"></i>
                <span>{{ $t('m.m358') }}</span>
              </div>
              <!-- AI导入 -->
              <template v-if="$store.getters.user.userInfo.aiStatus == 1">
                <div class="ef-tooltar-ri aiBtn" @click="handleOpenAiUpload">
                  <img
                    v-if="language && language == 'en-US'"
                    :src="require('@/assets/svg/ai/ic_ai_btn_en.png')"
                    alt=""
                  />
                  <img v-else :src="require('@/assets/svg/ai/ic_ai_btn.png')" alt="" />
                </div>
              </template>
              <template v-else>
                <el-tooltip
                  class="ef-tooltar-ri aiBtn"
                  effect="dark"
                  :content="`${$t('m.m384_12')}`"
                  placement="bottom"
                >
                  <img
                    v-if="language && language == 'en-US'"
                    :src="require('@/assets/svg/ai/ic_ai_btn_en.png')"
                    alt=""
                  />
                  <img v-else :src="require('@/assets/svg/ai/ic_ai_btn.png')" alt="" />
                </el-tooltip>
              </template>
              <!-- 流程校验 -->
              <div class="ef-tooltar-ri menu br-blue" @click="handleCheckSop">
                <!-- <i class="el-icon-view"></i> -->
                <span>{{ $t('m.m200') }}</span>
              </div>
              <!-- 流程保存 -->
              <el-tooltip
                class="item"
                effect="dark"
                :content="`${$t('m.m201')} (Ctrl + S)`"
                placement="bottom"
              >
                <div class="ef-tooltar-ri menu br-blue" @click="handleSopTemplateSave">
                  <!-- <i class="el-icon-receiving"></i> -->
                  <span>{{ $t('m.m201') }}</span>
                </div>
              </el-tooltip>
              <div class="ef-tooltar-line"></div>
              <!-- 导入流程 -->
              <div class="ef-tooltar-ri sp-color import" @click.stop="handleOpenImportFlowExplain">
                <img :src="require('@/assets/flow/ic_help.png')" alt="" />
                <span>{{ $t('m.m419') }}</span>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="flow-main">
      <flow-panel
        ref="logicFlowRef"
        :initData="$store.getters.flow.flowData.templateContent"
        v-if="$store.getters.flow.flowData"
      ></flow-panel>
    </div>
    <!-- 授权 -->
    <el-dialog
      class="permissionDialog"
      :title="$t('m.m358')"
      :visible.sync="permissionVisible"
      width="31.25rem"
      v-if="permissionVisible"
      :close-on-click-modal="false"
      @close="handleSharePermissionClose"
    >
      <flow-permission
        :propsParams="propsParams"
        @handleSharePermissionClose="handleSharePermissionClose"
      ></flow-permission>
    </el-dialog>
    <!-- 流程导入说明 -->
    <el-dialog
      class="importFlowDialog"
      :title="$t('m.m420')"
      :visible.sync="importFlowDialogVisible"
      center
      width="60%"
      v-if="importFlowDialogVisible"
      :close-on-click-modal="false"
      @close="handleImportFlowDialogClose"
      v-loading="importFlowLoading"
    >
      <div class="import-flow-main">
        <!-- JSON 文件格式 -->
        <div class="import-flow-main-i">
          <div class="import-flow-main-it">
            <span>{{ $t('m.m421') }}</span>
          </div>
          <div class="import-flow-main-ib">
            <span @click="handleDownloadTemplate('json')">
              {{ $t('m.m423') }}
            </span>
          </div>
          <div class="import-flow-main-im">
            <img :src="require('@/assets/flow/import_json.png')" alt="" />
          </div>
        </div>
        <div class="import-flow-main-il"></div>
        <!-- Excel 文件格式 -->
        <div class="import-flow-main-i">
          <div class="import-flow-main-it">
            <span>{{ $t('m.m422') }}</span>
          </div>
          <div class="import-flow-main-ib">
            <span @click="handleDownloadTemplate('excel')">
              {{ $t('m.m423') }}
            </span>
          </div>
          <div class="import-flow-main-im">
            <img :src="require('@/assets/flow/import_excel.png')" alt="" />
          </div>
        </div>
      </div>
      <div class="import-flow-bot">
        <el-upload
          class="form-node-upload"
          action="/"
          accept=".json,.xlsx"
          :show-file-list="false"
          :http-request="handleUploadFlowData"
          :on-error="uploadError"
          :multiple="true"
        >
          <el-tooltip class="item" effect="dark" :content="`${$t('m.m420')}`" placement="bottom">
          </el-tooltip>
          <span>{{ $t('m.m419') }}</span></el-upload
        >
      </div>
    </el-dialog>
    <!-- 上传loading -->
    <div class="ai-loading" v-if="uploadLoadingVisible">
      <div class="ai-loading-m">
        <div class="ai-loading-m-m">
          <div class="ai-loading-m-it">
            <img :src="require('@/assets/svg/ai/ai-loading.webp')" alt="" />
            <div class="ai-loading-m-itb">
              <span>{{ loadingText }}...</span>
            </div>
          </div>

          <div class="ai-loading-m-ib">
            <span> {{ $t('m.m384_14') }}</span>
          </div>
          <div class="ai-loading-m-b" @click="handleBack">
            <span>{{ $t('m.m57') }}</span>
          </div>
        </div>
      </div>
    </div>
    <!-- AI上传 -->
    <el-dialog
      class="aiSelectDialog"
      width="500px"
      :visible.sync="aiUploadResourceVisible"
      :title="$t('m.m384_3')"
      center
      :before-close="handleCloseAiUpload"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div class="ai-select-main" v-loading="aiUploadVisible">
        <div class="ai-select-m-t">
          <span class="required">*</span><span>{{ $t('m.m384_13') }}</span>
        </div>
        <div class="ai-select-tab">
          <div
            class="ai-select-tab-i"
            :class="aiUploadTabActive == 1 ? 'active' : ''"
            @click="handleChangeAiUploadTab(1)"
          >
            <span>{{ $t('m.m384_4') }}</span>
          </div>
          <div
            class="ai-select-tab-i"
            :class="aiUploadTabActive == 2 ? 'active' : ''"
            @click="handleChangeAiUploadTab(2)"
          >
            <span>{{ $t('m.m384_5') }}</span>
          </div>
        </div>
        <div class="ai-select-main-m">
          <!-- 文本生成 -->
          <template v-if="aiUploadTabActive == 1">
            <div class="ai-select-m-m">
              <div class="ai-select-m-m-m">
                <el-input
                  type="textarea"
                  :rows="8"
                  :placeholder="$t('m.m384_6')"
                  v-model="aiTextValue"
                ></el-input>
              </div>
              <div class="ai-select-m-m-b">
                <div class="ai-select-m-m-bi" @click="handleAiUploadText">
                  <span>{{ $t('m.m384_7') }}</span>
                </div>
              </div>
            </div>
          </template>
          <template v-if="aiUploadTabActive == 2">
            <div class="ai-select-m-tm">
              <template v-if="!aiVideoValue">
                <el-upload
                  class="ai-upload"
                  drag
                  action="/"
                  accept=".mp4"
                  :show-file-list="false"
                  :limit="1"
                  :file-list="aiFileList"
                  :http-request="handleAIUpload"
                  :on-error="uploadError"
                  :multiple="false"
                >
                  <i class="el-icon-upload"></i>
                  <div class="el-upload__text">
                    {{ $t('m.m384_8') }}<em>{{ $t('m.m384_10') }}</em>
                  </div>
                  <div class="el-upload__tip" slot="tip">
                    {{ $t('m.m384_9') }}
                  </div>
                </el-upload>
              </template>
              <div class="ai-select-m-tm-m" v-else>
                <video :src="aiVideoValue"></video>
                <div class="ai-select-m-tm-mf" @click="handleClearAiTextValue">
                  <i class="el-icon-error"></i>
                </div>
              </div>
              <div class="ai-select-m-m-b">
                <div class="ai-select-m-m-bi" @click="handleAiUploadText">
                  <span>{{ $t('m.m384_7') }}</span>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import flowPermission from '@/views/flow/components/flowPermission.vue'
import FlowPanel from '@/components/logicflow/index'
import { ObjectTrans, TemplateTrans, sleep } from '@/utils/index'
import { COSUpload } from '@/utils/upload'
import { uploadFileMinio } from '@/api/user'
import { getUserInfo } from '@/utils/auth'
export default {
  name: 'FlowAddView',
  components: {
    FlowPanel,
    flowPermission
  },
  data() {
    return {
      userInfo: {},
      editVisible: false,
      flowFormData: {},
      // 权限相关
      permissionVisible: false,
      propsParams: null,
      permissionList: [],
      iconLoading: false,
      // 流程导入说明
      importFlowDialogVisible: false,
      downloadUrl: {},
      importFlowLoading: false,
      uploadLoadingVisible: false,
      language: localStorage.getItem('arco-locale'),
      loadingText: this.$t('m.m384_1'),
      aiUploadTabActive: 1,
      aiUploadVisible: false,
      aiUploadResourceVisible: false,
      aiTextValue: '',
      aiVideoValue: '',
      aiFileList: []
    }
  },
  created() {},
  async mounted() {
    await this.handleInitData()
  },
  methods: {
    handleInitData: async function () {
      const userInfoStr = getUserInfo()
      if (userInfoStr) {
        this.$store.commit('user/SET_USERINFO', JSON.parse(userInfoStr))
      }
      await this.handleGetSopDetail()
      if (this.$route.query.type == 'sop_edit') {
        this.handleInitCheckAI()
      }
      this.handleGetPermissionList(this.$store.getters.flow.flowData.sopCode)
    },
    handleInitCheckAI: function () {
      if (
        this.$store.getters.flow.flowData &&
        this.$store.getters.flow.flowData.aiProcessingComplete === 0
      ) {
        this.uploadLoadingVisible = true
        this.handleIntervalAIGenerateRes()
      } else if (
        this.$store.getters.flow.flowData &&
        this.$store.getters.flow.flowData.aiProcessingComplete === 1
      ) {
        this.$message.error(this.$t('m.m384_11'))
      }
    },
    // 返回首页
    handleBack: async function () {
      this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m4'))
      sessionStorage.removeItem('flowData')
      this.$router.back()
    },
    handleSopNameEdit: function () {
      const that = this
      this.editVisible = true
      this.flowFormData = ObjectTrans(this.$store.getters.flow.flowData)
      this.$nextTick(() => {
        that.$refs.sopNameInput.focus({
          cursor: 'end' // 聚焦在文本的开始位置
        })
      })
    },
    handleSopNameEnter: function () {
      this.$refs.sopNameInput.$el.querySelector('input').blur()
    },
    handleSopNameBlur: function () {
      if (!this.flowFormData.sopName) {
        this.$message.error(this.$t('m.m51'))
        return false
      }
      if (!this.flowFormData.sopId) {
        return false
      }
      this.$store
        .dispatch('flow/updateFlow', {
          id: this.flowFormData.sopId,
          dto: {
            sopName:
              this.$i18n.locale === 'zh-CN' ? this.flowFormData.sopName : this.flowFormData.sopDesc
          }
        })
        .then(res => {
          if (res.code == 200) {
            this.editVisible = false
            this.flowFormData = {}
            this.handleGetSopDetail()
          } else {
            this.$message.error(res.msg)
          }
        })
        .catch(err => {
          console.log(err)
        })
    },
    // 获取SOP详情
    handleGetSopDetail: async function () {
      if (!this.$route.query.id) {
        return false
      }
      const res = await this.$store.dispatch('flow/getFlowDetail', {
        id: this.$route.query.id
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)
      if (this.$refs.logicFlowRef && this.$refs.logicFlowRef.lf) {
        this.$refs.logicFlowRef.lf.render(this.$store.getters.flow.flowData.templateContent)
        this.$refs.logicFlowRef.handleTransform()
      }
    },
    showIcon: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require('@/assets/permission/dept.png')
      } else {
        return !row.iconUrl ? require('@/assets/image/layout/psn_default_icon.png') : row.iconUrl
      }
    },
    // 分享
    handleSharePermission: function () {
      this.permissionVisible = true
      this.propsParams = this.$store.getters.flow.flowData
    },
    handleSharePermissionClose: function () {
      this.permissionVisible = false
      this.propsParams = null
      this.handleGetPermissionList(this.$store.getters.flow.flowData.sopCode)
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
    // 校验流程
    async handleCheckSop() {
      const flowData = ObjectTrans(this.$store.getters.flow.flowData)
      const res = await this.$store.dispatch('flow/checkFlow', {
        sopId: flowData.sopId
      })
      if (res.code == 200) {
        this.$message(this.$t('m.m301'))
      } else {
        this.$message.error(res.msg)
      }
      this.handleGetSopDetail()
    },
    // 手动保存流程
    async handleSopTemplateSave() {
      const graphData = this.$refs.logicFlowRef.lf.getGraphData()
      const res = await this.$store.dispatch('flow/updateFlow', {
        id: this.$store.getters.flow.flowData.sopId,
        dto: {
          templateContent: JSON.stringify(graphData)
        }
      })
      if (res.code == 200) {
        this.$store.commit('flow/SET_FLOWDATA', res.data)
        this.$message.success(this.$t('m.m55'))
      } else {
        this.$message.error(res.msg)
      }
    },
    // 上传图标
    handleUploadIcon: async function (uploadData) {
      try {
        this.flowFormData = ObjectTrans(this.$store.getters.flow.flowData)
        const that = this
        this.iconLoading = true
        const file = uploadData.file
        const filename = file.name
        const isImg =
          file.type === 'image/bmp' ||
          file.type === 'image/png' ||
          file.type === 'image/jpeg' ||
          file.type === 'image/gif'
        if (!isImg) {
          this.iconLoading = false
          this.$message.warning(this.$t('m.m52'))
          uploadData.onError()
          return
        }
        const userInfo = this.$store.getters.user.userInfo
        const nowTime = new Date().getTime()
        const path = `company_${userInfo.companyId}/sop_${this.$store.getters.flow.flowData.sopId}/icon/${nowTime}-${file.name}`
        const res = await that.$store.dispatch('user/getCOSParams', {
          isTmp: 0,
          name: filename,
          path,
          size: file.size
        })
        if (res.code !== 200) {
          that.$message.error(res.msg)
          return false
        }
        if (!res.data.region) {
          // 私有化上传
          this.handlePrivateUploadIcon(uploadData, res.data, `${res.data.basicPath}${path}`)
        } else {
          // 公有化上传
          this.handlePublicUploadIcon(uploadData, res.data, `${res.data.basicPath}${path}`)
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.iconLoading = false
      }
    },
    handlePublicUploadIcon: async function (uploadData, uploadConfig, path) {
      const cosRes = await COSUpload(uploadData.file, uploadConfig, path)
      if (cosRes.statusCode == 200) {
        this.$set(this.flowFormData, 'iconUrl', `${uploadConfig.bucketUrl}${path}`)
        this.handleGlobalPropertiesChange()
        this.iconLoading = false
      } else {
        uploadData.onError()
        this.iconLoading = false
      }
    },
    handlePrivateUploadIcon: async function (uploadData, uploadConfig, path) {
      const formData = new FormData()
      formData.append('file', uploadData.file)
      formData.append('path', path)
      const res = await uploadFileMinio(formData, {
        token: uploadConfig.sessionToken
      })
      if (res.code != 200) {
        this.iconLoading = false
        this.$message.error(res.msg)
        uploadData.onError()
        return false
      }
      this.iconLoading = false
      this.handleGlobalPropertiesChange()
    },
    // 全局属性
    handleGlobalPropertiesChange: async function () {
      const res = await this.$store.dispatch('sop/updateAbbreviatedData', {
        ...this.flowFormData
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m417'))
      this.handleGetSopDetail()
    },
    // 清除表单
    handleClearFlowFormData: function () {
      this.flowFormData = {}
      this.$store.commit('flow/SET_FLOWDATA', null)
    },
    // 显示下载导入模板
    handleImportFlowDialogClose: function () {
      this.importFlowLoading = false
      this.importFlowDialogVisible = false
      this.downloadUrl = {}
    },
    // 打开导入模板
    handleOpenImportFlowExplain: async function () {
      this.importFlowDialogVisible = true
      this.handleGetSopTemplateDownloadUrl()
    },
    // 获取下载导入模板
    handleGetSopTemplateDownloadUrl: async function () {
      const res = await this.$store.dispatch('flow/getSopTemplateData')
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.downloadUrl = res.data
    },
    // 下载导入模板
    handleDownloadTemplate: function (type) {
      if (type == 'json') {
        window.open(this.downloadUrl.json, '_blank')
      } else if (type == 'excel') {
        window.open(this.downloadUrl.excel, '_blank')
      }
    },
    // 上传导入模板
    handleUploadFlowData: async function (uploadData) {
      const formData = new FormData()
      formData.append('sopId', this.$store.getters.flow.flowData.sopId)
      formData.append('file', uploadData.file)
      let res
      if (
        uploadData.file.type == 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      ) {
        res = await this.$store.dispatch('flow/importFlowExcelData', formData)
      } else if (uploadData.file.type == 'application/json') {
        console.log(uploadData)
        res = await this.$store.dispatch('flow/importFlowJsonData', formData)
      } else {
        this.$message.error(this.$t('m.m424'))
        return false
      }
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m417'))
      this.handleImportFlowDialogClose()
      await sleep(1000 * 0.2)
      await this.handleGetSopDetail()
      this.$refs.logicFlowRef.handleBeautifyNode()
    },
    uploadError: function (err) {
      this.$message.error(err)
    },
    // 打开AI上传
    handleOpenAiUpload: function () {
      this.aiUploadResourceVisible = true
    },
    // 关闭AI上传
    handleCloseAiUpload: function () {
      this.aiUploadResourceVisible = false
      this.aiUploadTabActive = 1
      this.aiTextValue = ''
      this.aiVideoValue = ''
    },
    // 改变AI 类型
    handleChangeAiUploadTab: function (type) {
      this.aiUploadTabActive = type
      this.aiTextValue = ''
      this.aiVideoValue = ''
    },
    // 清除AI文本
    handleClearAiTextValue: function () {
      this.aiVideoValue = ''
    },
    handleAiUploadText: async function () {
      if (this.$store.getters.flow.flowData.sopId) {
        let res
        if (this.aiUploadTabActive == 1) {
          if (!this.aiTextValue) {
            this.$message.error(this.$t('m.m384_6'))
            return false
          }
          res = await this.$store.dispatch('flow/sopAiTextGenerate', {
            sopId: this.$store.getters.flow.flowData.sopId,
            content: this.aiTextValue
          })
        } else if (this.aiUploadTabActive == 2) {
          if (!this.aiVideoValue) {
            this.$message.error(this.$t('m.m426'))
            return false
          }
          res = await this.$store.dispatch('flow/sopAiGenerate', {
            sopId: this.$store.getters.flow.flowData.sopId,
            aiProcessUrl: this.aiVideoValue
          })
        }
        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }
        this.loadingText = this.$t('m.m384_1')
        this.handleCloseAiUpload()
        this.uploadLoadingVisible = true
        this.handleIntervalAIGenerateRes()
      }
    },
    // AI上传视频
    handleAIUpload: async function (uploadData) {
      this.aiFileList = []
      let url
      this.loadingText = this.$t('m.m384_2')
      this.aiUploadVisible = true
      const that = this
      const file = uploadData.file
      const filename = file.name
      const userInfo = this.$store.getters.user.userInfo
      const nowTime = new Date().getTime()
      const path = `company_${userInfo.companyId}/sop_${this.$store.getters.flow.flowData.sopId}/ai/${nowTime}-${file.name}`
      const res = await that.$store.dispatch('user/getCOSParams', {
        isTmp: 0,
        name: filename,
        path,
        size: file.size
      })
      if (res.code !== 200) {
        that.$message.error(res.msg)
        this.aiUploadVisible = false
        this.uploadLoadingVisible = false
      }
      if (!res.data.region) {
        // 私有化上传
        url = await this.handlePrivateUploadAI(uploadData, res.data, `${res.data.basicPath}${path}`)
      } else {
        // 公有化上传
        url = await this.handlePublicUploadAI(uploadData, res.data, `${res.data.basicPath}${path}`)
      }
      if (!url) {
        this.aiUploadVisible = false
        this.uploadLoadingVisible = false
        return false
      }
      this.aiVideoValue = url
    },
    handlePublicUploadAI: async function (uploadData, uploadConfig, path) {
      const cosRes = await COSUpload(uploadData.file, uploadConfig, path)
      if (cosRes.statusCode == 200) {
        this.aiUploadVisible = false
        this.uploadLoadingVisible = false
        return `${uploadConfig.bucketUrl}${path}`
      } else {
        this.aiUploadVisible = false
        this.uploadLoadingVisible = false
        return false
      }
    },
    handlePrivateUploadAI: async function (uploadData, uploadConfig, path) {
      const formData = new FormData()
      formData.append('file', uploadData.file)
      formData.append('path', path)
      const res = await uploadFileMinio(formData, {
        token: uploadConfig.sessionToken
      })
      if (res.code != 200) {
        this.aiUploadVisible = false
        this.uploadLoadingVisible = false
        return false
      }
      this.aiUploadVisible = false
      this.uploadLoadingVisible = false
      return `${uploadConfig.bucketUrl}${path}`
    },
    handleIntervalAIGenerateRes: function () {
      const that = this
      this.AiGenerateResInterval = setInterval(() => {
        that.handleGetAiGenerateRes()
      }, 1000 * 5)
    },
    handleGetAiGenerateRes: async function () {
      const that = this
      const res = await this.$store.dispatch('flow/getAiGenerateSop', {
        sopId: this.$store.getters.flow.flowData.sopId
      })
      if (res.code != 200) {
        this.uploadLoadingVisible = false
        this.$message.error(res.msg)
        if (this.AiGenerateResInterval) {
          clearInterval(this.AiGenerateResInterval)
        }

        return false
      }
      if (res.data.aiProcessingComplete == 9 || res.data.aiProcessingComplete == 1) {
        this.uploadLoadingVisible = false
        clearInterval(this.AiGenerateResInterval)
        if (res.data.aiProcessingComplete == 1) {
          this.$message.error(this.$t('m.m384_11'))
          return false
        }
        await sleep(1000 * 0.2)
        await this.handleGetSopDetail()
        this.$refs.logicFlowRef.handleBeautifyNode()
      } else if (res.data.aiProcessingComplete == 2) {
        clearInterval(this.AiGenerateResInterval)
      }
    }
  },
  beforeDestroy() {
    if (this.AiGenerateResInterval) {
      clearInterval(this.AiGenerateResInterval)
    }
    this.handleClearFlowFormData()
  }
}
</script>

<style lang="scss" scoped>
.flow-container {
  width: 100%;
  height: 100%;
  overflow: hidden;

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

  .ef-tooltar-m {
    display: flex;
    align-items: center;
    justify-content: center;
  }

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
      width: 36px;
      height: 36px;
      top: 0;
      left: 0;
      background: linear-gradient(315deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 100%);
      border-radius: 8px;

      i {
        position: absolute;
        bottom: 1px;
        right: 3px;
        font-size: 12px;
        color: #ffffff;
      }
    }
  }

  .sop-name-input {
    max-width: 200px;
  }

  .sop-name-main {
    cursor: pointer;
    max-width: 200px;
    display: inline-block;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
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
    background-color: #c6c6c6;
  }

  $colors: #2883fb, #fb8128, #fb2828, #31d109, #a909d1, #e8a700;

  @for $i from 1 through length($colors) {
    $color: nth($colors, $i);

    .bg-color-#{$i} {
      background-color: $color;
    }
  }
}

.ai-loading {
  width: 100%;
  height: 100%;
  z-index: 99;
  position: absolute;
  top: 0;
  left: 0;
  // background-color: transparent;
  background-color: rgba($color: #000000, $alpha: 0.5);

  .ai-loading-t {
    height: 60px;
    display: flex;
    align-items: center;
    padding: 0 8px;
  }

  .ai-loading-m {
    width: 100%;
    height: calc(100% - 60px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .ai-loading-m-m {
      flex-shrink: 0;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .ai-loading-m-it {
        width: 100%;
        height: 202px;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;

        img {
          flex-shrink: 0;
          width: 202px;
          height: 202px;
          // animation: rotate 5s linear infinite;
        }

        .ai-loading-m-itb {
          position: absolute;
          bottom: -18px;
          left: 0;
          right: 0;
          margin: auto;
          text-align: center;

          span {
            font-size: 24px;
            color: transparent;
            font-weight: 500;
            color: #ffffff;
            // background-image: linear-gradient(to right, #fff, #fff, #fff);
            // background-repeat: no-repeat;
            // -webkit-background-clip: text;
            // background-size: 100% 100%;
            // animation: reveal 2s linear infinite;
          }
        }
      }

      .ai-loading-m-ib {
        margin-top: 50px;

        span {
          font-size: 18px;
          color: #fff;
        }
      }
    }

    .ai-loading-m-b {
      margin-top: 34px;
      cursor: pointer;
      flex-shrink: 0;
      width: 111px;
      height: 48px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #ffffff;

      span {
        font-size: 20px;
        color: #000000;
      }
    }
  }
}

/* 定义一个名为rotate的动画 */
@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@keyframes reveal {
  0% {
    background-size: 0% 100%;
  }

  100% {
    background-size: 100% 100%;
  }
}
</style>
