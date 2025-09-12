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
        <!-- 选项 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m264') }}</span> <span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-m selectItem" ref="qrMainRef">
            <div class="form-node-m-i-ms-i borderB" v-for="(item, index) in viewProps.scanCode"
              :key="`options_${index}`">
              <div class="form-node-m-i-ms-it">
                <span>{{ $t('m.m264') }} {{ index + 1 }}</span>
              </div>
              <div class="form-node-m-i-ms-im">
                <div class="form-node-m-i-ms-iml">
                  <el-input disabled size="small" class="options" v-model="item.label" :key="`options_i_${index}`"
                    :placeholder="$t('m.m265')" maxlength="50"></el-input>
                </div>
                <div class="form-node-m-i-ms-imr">
                  <div class="form-node-m-i-ms-imr-qr" v-if="item.label && item.label.length > 0"
                    @click="downloadQrCode(index)">
                    <vue-qr :ref="`itemQrCode${index}`" class="itemQrCodeImg" width="30" height="30" :text="item.label"
                      :margin="0"></vue-qr>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 是否必填 -->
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
        <!--统计标识 -->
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
import vueQr from 'vue-qr'
export default {
  name: 'multiFormView',
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      tabActive: 1
    }
  },
  props: ['lf'],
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
    AttachmentMain,
    vueQr
  },
  methods: {
    downloadQrCode: function (index) {
      const iconUrl = this.$refs['itemQrCode' + index][0].$el.src
      const a = document.createElement('a')
      const event = new MouseEvent('click')
      a.download = a.href = iconUrl
      a.dispatchEvent(event)
    }
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
