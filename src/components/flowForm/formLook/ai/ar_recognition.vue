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
        <!-- 媒体资源 -->
        <div class="form-node-m-i">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m256') }}</span> <span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-res">
            <div class="form-node-m-i-res-i" v-for="(item, index) in viewProps.arRecognitionList"
              :key="`multi_${index}`" @click="handleShowMulti(item)">
              <img :src="item.label" alt="" />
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
  name: 'PictureView',
  props: ['lf'],
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      tabActive: 1,
      uploadLoadingVisible: false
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
  components: {
    TabMain,
    AttachmentMain
  },
  mounted() { },
  methods: {
    handleShowMulti: function (item) {
      window.open(item.label, '_blank')
    }
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
