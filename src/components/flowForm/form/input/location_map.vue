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
        <!-- 基站上传 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m448') }}</span><span class="mustCss">*</span>
            </div>
            <div class="form-node-m-i-t-r">
              <el-upload class="form-node-upload" action="/"
                accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" :show-file-list="false"
                :http-request="handleUpload" :on-error="uploadError" :multiple="true">
                <el-button type="text"><span>{{ $t('m.m447') }}</span></el-button>
              </el-upload>
              &nbsp;
              <el-button type="text" @click="handleDownload"><span>{{ $t('m.m450') }}</span></el-button>
            </div>
          </div>
          <div class="form-node-m-i-m">
            {{ viewProps.locationExcel.excelName }}
          </div>
        </div>
        <!-- 映射范围 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m445') }}</span><span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-m row">
            <el-input-number :style="{ width: '100%' }" :min="1" :max="1147483647" precision="0" v-model="viewProps.locationScope"
              controls-position="right" :controls="false">
            </el-input-number>
            <div class="form-node-m-i-m-r" style="flex-shrink: 0; padding: 0 10px;">
              <span>{{ $t('m.m446') }}</span>
            </div>
          </div>
        </div>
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
      <!-- 动态指令（条件） -->
      <template v-if="tabActive == 2">
        <dynamic-instruction :dynamicProps="viewProps"></dynamic-instruction>
      </template>
      <!-- 附件 -->
      <template v-if="tabActive == 3">
        <attachment-main :attachmentProps="viewProps"></attachment-main>
      </template>
    </div>
  </div>
</template>

<script>
import { ObjectTrans } from '@/utils'
import { COSUpload } from '@/utils/upload'
import TabMain from '../common/tab.vue'
import DynamicInstruction from '../common/dynamic_instruction.vue'
import AttachmentMain from '../common/attachment.vue'
export default {
  name: 'locationReportFormView',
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
        console.log('location-map', val, this.$store.getters.flow)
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
    DynamicInstruction,
    AttachmentMain
  },
  methods: {
    uploadError: (err) => {
      this.$message.error(err)
    },
    handleDownload: async function () {
      window.open('https://resource-1258209752.cos.ap-nanjing.myqcloud.com/teamhelper/sop/%E4%BD%8D%E7%BD%AE%E4%BF%A1%E6%81%AF%E5%AF%BC%E5%85%A5%E6%A8%A1%E6%9D%BF.xlsx')
    },
    handleUpload: async function (uploadData) {
      const newFormData = new FormData()
      newFormData.append('file', uploadData.file)
      newFormData.append('stepId', this.$store.getters.flow.activeElement.stepId)
      this.$store
        .dispatch('flow/importLocalMapData', newFormData)
        .then((res) => {
          if (res.code == 200) {
            this.$message.success(this.$t('m.m333'))
            this.viewProps.locationExcel = res.data
          } else {
            this.$message.error(res.msg)
          }
        })
        .catch((err) => {
          console.log(err)
        })
    }
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
