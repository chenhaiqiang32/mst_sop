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
        <!-- 选项 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m264') }}</span> <span class="mustCss">*</span>
            </div>
            <div class="form-node-m-i-t-r">
              <i class="el-icon-circle-plus-outline" @click="handleAddOptions"></i>
            </div>
          </div>
          <div class="form-node-m-i-m selectItem" ref="brandMainRef">
            <div class="form-node-m-i-ms-i borderB" v-for="(item, index) in viewProps.brandRecognition"
              :key="`options_${index}`">
              <div class="form-node-m-i-ms-it">
                <span>{{ $t('m.m264') }} {{ index + 1 }}</span> <i class="el-icon-error"
                  @click="handleDelOption(index)"></i>
              </div>
              <div class="form-node-m-i-ms-im">
                <el-input size="small" class="options" v-model="item.label" :key="`options_i_${index}`"
                  :placeholder="$t('m.m265')" maxlength="50"></el-input>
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
              <el-switch size="small" v-model="viewProps.submitRequire" active-value="1" inactive-value="0">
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
            <el-input v-model="viewProps.statisticsTitle" size="small" :placeholder="$t('m.m224')"></el-input>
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
import { sleep } from '@/utils'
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
    AttachmentMain
  },
  methods: {
    handleAddOptions: async function () {
      const newOptions = this.viewProps.brandRecognition
      newOptions.push({
        value: ''
      })
      this.$set(this.viewProps, 'brandRecognition', newOptions)
      const brandMainRef = this.$refs.brandMainRef
      await sleep(1000 * 0.2)
      this.$refs.brandMainRef.scrollTop = brandMainRef.scrollHeight;
    },
    handleDelOption: function (index) {
      const newOptions = JSON.parse(JSON.stringify(this.viewProps.brandRecognition))
      newOptions.splice(index, 1)
      this.$set(this.viewProps, 'brandRecognition', newOptions)
    }
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
