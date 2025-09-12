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
              <el-switch disabled size="small" v-model="viewProps.title_autoRead" active-value="1" inactive-value="0">
              </el-switch>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input disabled type="text" size="small" :placeholder="$t('m.m218')" maxlength="50"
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
            <el-input disabled v-model="viewProps.iotDataUrl" @input="handleChangeIotUrl"
              :placeholder="$t('m.m311')"></el-input>
          </div>
          <!-- 数据节点 -->
          <template v-if="viewProps.nodeOptions && viewProps.nodeOptions.length > 0">
            <div class="form-node-m-i-b">
              <div class="form-node-m-i-b-t">
                <span>{{ $t('m.m321') }}</span> <span class="mustCss">*</span>
              </div>
              <div class="form-node-m-i-b-m">
                <el-cascader disabled v-model="viewProps.iotDataNode" :options="viewProps.nodeOptions"
                  @change="handleDealTreeNodeList" :props="{ checkStrictly: true }" clearable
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
                <el-select disabled size="small" v-model="viewProps.iotIconKey" :placeholder="$t('m.m226')">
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
                <el-select size="small" v-model="viewProps.iotNameKey" :placeholder="$t('m.m226')" disabled>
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
                <el-select size="small" v-model="viewProps.iotValueKey" :placeholder="$t('m.m226')" disabled>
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
                <el-select size="small" v-model="viewProps.iotTrendKey" :placeholder="$t('m.m226')" disabled>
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
                <el-input-number disabled v-model="viewProps.iotRefreshRate" size="small" :precision="0" :step="1"
                  :min="0" :placeholder="$t('m.m318')"></el-input-number>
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
// import NodeFormTitle from '../common/title.vue'
import AttachmentMain from '../common/attachment.vue'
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
  },
  beforeDestroy() {
    this.jsonData = undefined
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
