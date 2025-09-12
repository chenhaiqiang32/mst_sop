<template>
  <div class="form-container">
    <tab-main :tabActive="tabActive" :options="[1, 3]"></tab-main>
    <div class="form-node-m wsl-hide-scroll">
      <template v-if="tabActive == 1">
        <!-- 标题 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m220') }}</span> <span class="mustCss">*</span>
            </div>
            <div class="form-node-m-i-t-r">
              <div class="form-node-m-i-t-rl">
                <span>{{ $t('m.m221') }}</span>
              </div>
              <el-switch size="small" v-model="viewProps.title_autoRead" active-value="1" inactive-value="0">
              </el-switch>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input type="text" size="small" :placeholder="$t('m.m218')" maxlength="50"
              v-model="viewProps.title"></el-input>
          </div>
        </div>
        <!-- 数据链接 -->
        <div class="form-node-m-i">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m309') }}</span> <span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-m row">
            <el-input v-model="viewProps.iotDataUrl" @input="handleChangeIotUrl" :placeholder="$t('m.m311')"></el-input>
            <el-button type="primary" @click="handleDebug">
              {{ $t('m.m308') }}
            </el-button>
          </div>
          <!-- 数据节点 -->
          <template v-if="viewProps.nodeOptions && viewProps.nodeOptions.length > 0">
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m321') }}</span> <span class="mustCss">*</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-cascader v-model="viewProps.iotDataNode" :options="viewProps.nodeOptions"
                  @change="handleDealTreeNodeList" :props="{ checkStrictly: true }" clearable :disabled="!connectStatus"
                  :placeholder="$t('m.m313')"></el-cascader>
              </div>
            </div>
          </template>
          <!-- 节点维护 -->
          <template v-if="viewProps.keyOptions && viewProps.keyOptions.length > 0">
            <!-- 图标 -->
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m314') }}</span> <span class="mustCss">*</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-select size="small" v-model="viewProps.iotIconKey" :placeholder="$t('m.m226')"
                  :disabled="!connectStatus">
                  <el-option v-for="item in viewProps.keyOptions" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </div>
            <!-- 名称 -->
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m315') }}</span> <span class="mustCss">*</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-select size="small" v-model="viewProps.iotNameKey" :placeholder="$t('m.m226')"
                  :disabled="!connectStatus">
                  <el-option v-for="item in viewProps.keyOptions" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </div>
            <!-- 值 -->
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m316') }}</span> <span class="mustCss">*</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-select size="small" v-model="viewProps.iotValueKey" :placeholder="$t('m.m226')"
                  :disabled="!connectStatus">
                  <el-option v-for="item in viewProps.keyOptions" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </div>
            <!-- 数据趋势 -->
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m317') }}</span> <span class="mustCss">*</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-select size="small" v-model="viewProps.iotTrendKey" :placeholder="$t('m.m226')"
                  :disabled="!connectStatus">
                  <el-option v-for="item in viewProps.keyOptions" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </div>
            <!-- 调用频率 -->
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m318') }}</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-input-number v-model="viewProps.iotRefreshRate" size="small" :precision="0" :step="1" :min="0"
                  :placeholder="$t('m.m318')"></el-input-number>
              </div>
            </div>
          </template>
        </div>
      </template>
      <!-- 附件 -->
      <template v-if="tabActive == 3">
        <attachment-main :attachmentProps="viewProps"></attachment-main>
      </template>
    </div>
  </div>
</template>

<script>
import TabMain from '../common/tab.vue'
import AttachmentMain from '../common/attachment.vue'
import { ObjectTrans } from '@/utils'
export default {
  name: 'iotFormView',
  props: ['lf'],
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      tabActive: 1,
      jsonData: undefined,
      connectStatus: false,
      nodeContentStatus: false,
      keysContentStatus: false
    }
  },
  watch: {
    '$store.getters.flow.flowFormData': {
      handler(val) {
        this.viewProps = val
      },
      deep: true
    },
    viewProps: {
      handler(val) {
        this.$store.getters.flow.flowFormData = val
      },
      deep: true
    }
  },
  mounted() { },
  components: {
    TabMain,
    AttachmentMain
  },
  methods: {
    // 获取json集合
    handleDebug: async function () {
      const JsonDataRes = await this.$store.dispatch('sop/getIotJsonData', {
        iotDataUrl: this.viewProps.iotDataUrl
      })
      if (JsonDataRes.code != 200) {
        this.$message.error(JsonDataRes.msg)
        return false
      }
      this.connectStatus = true
      // 调用初始化
      this.handleInitData()
      this.jsonData = ObjectTrans(JsonDataRes.data)
      this.handleGetJsonTree(this.jsonData)
    },
    // 获取json 路径 树
    handleGetJsonTree: function (jsonData) {
      const jsonTreeOptions = this.handleGetJsonNode(jsonData)
      this.$set(this.viewProps, 'nodeOptions', jsonTreeOptions)
    },
    handleGetJsonNode: function (jsonData) {
      const res = []
      for (const i in jsonData) {
        if (!!jsonData[i] && typeof jsonData[i] == 'object') {
          if (
            this.handleJudgeType(jsonData[i], typeof jsonData[i]) == 'array'
          ) {
            // 当前key 为数组时，停止遍历
            res.push({
              label: i,
              value: i,
              disabled: false,
              type: this.handleJudgeType(jsonData[i], typeof jsonData[i])
            })
          } else {
            // 当前key 为对像，继续遍历
            res.push({
              label: i,
              value: i,
              disabled: false,
              type: this.handleJudgeType(jsonData[i], typeof jsonData[i]),
              children: this.handleGetJsonNode(jsonData[i])
            })
          }
        } else {
          res.push({
            label: i,
            value: i,
            disabled: true,
            type: this.handleJudgeType(jsonData[i], typeof jsonData[i])
          })
        }
      }
      return res
    },
    handleJudgeType: function (data, type) {
      if (type == 'object') {
        if (!Array.isArray(data)) {
          return type
        } else {
          return 'array'
        }
      }
      return type
    },
    // 根节点选择后，加载节点数据
    handleDealTreeNodeList: function () {
      const nowData = ObjectTrans(this.jsonData)
      this.handleInitData('selectNode')
      if (this.viewProps.iotDataNode && this.viewProps.iotDataNode.length > 0) {
        const node = this.viewProps.iotDataNode.join('.')
        const iotDataList = this.handleGetJsonNode(nowData[node][0])
        this.$set(this.viewProps, 'keyOptions', iotDataList)
      } else {
        this.$set(this.viewProps, 'keyOptions', [])
        this.$message.error(this.$t('m.m319'))
      }
    },
    handleChangeIotUrl: function () {
      this.handleInitData()
    },
    // 初始化iot相关参数
    handleInitData: function (type) {
      this.$set(this.viewProps, 'iotIconKey', '')
      this.$set(this.viewProps, 'iotNameKey', '')
      this.$set(this.viewProps, 'iotValueKey', '')
      this.$set(this.viewProps, 'iotTrendKey', '')
      this.$set(this.viewProps, 'keyOptions', [])
      if (type == 'selectNode') {
        return false
      }
      this.$set(this.viewProps, 'nodeOptions', [])
      if (type == 'selectLoad') {
        return false
      }
      this.$set(this.viewProps, 'iotDataNode', [])
    }
  },
  beforeDestroy() {
    this.jsonData = undefined
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
