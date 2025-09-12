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
        <!-- 单位 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m236') }}</span>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input disabled type="text" size="small" :placeholder="$t('m.m237')" v-model="viewProps.unit"
              maxlength="20"></el-input>
          </div>
        </div>
        <!-- 标准范围 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m416') }}</span>
            </div>
          </div>
          <div class="form-node-m-i-m row">
            <el-input-number disabled v-model="viewProps.standardRangeLowerLimit" :placeholder="$t('m.m305')"
              :precision="2" :step="1" maxlength="8"></el-input-number>
            <div class="link-line"><span>-</span></div>
            <el-input-number disabled v-model="viewProps.standardRangeUpperLimit" :placeholder="$t('m.m304')"
              :precision="2" :step="1" maxlength="8"></el-input-number>
          </div>
        </div>
        <!-- 必填 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m222') }}</span>
            </div>
            <div class="form-node-m-i-t-r">
              <el-switch disabled size="small" v-model="viewProps.submitRequire" active-value="1" inactive-value="0">
              </el-switch>
            </div>
          </div>
        </div>
        <!-- 统计 -->
        <div class="form-node-m-i">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m223') }}</span>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input disabled v-model="viewProps.statisticsTitle" size="small" :placeholder="$t('m.m224')"></el-input>
          </div>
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
export default {
  name: 'numFormView',
  props: ['lf'],
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      tabActive: 1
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
        this.$store.getters.flow.flowShowData = val
      },
      deep: true
    }
  },
  components: {
    TabMain,
    AttachmentMain
  },
  methods: {}
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
