<template>
  <div class="form-main flowAR">
    <el-form ref="flowFrom" :model="flowFrom">
      <el-form-item :label="$t('m.m42')">
        <el-input
          size="small"
          v-model="flowFrom.sopName"
          disabled
          maxlength="20"
        ></el-input>
      </el-form-item>
      <el-form-item :label="$t('m.m328')">
        <div class="remark_main" v-html="$t('m.m331')"></div>
      </el-form-item>
      <el-form-item :label="$t('m.m334')">
        <div class="remark_main" v-html="$t('m.m335')"></div>
      </el-form-item>
      <el-form-item class="menu">
        <el-upload
          action="/"
          :show-file-list="false"
          :http-request="handleUpload"
          accept=".jpg,.jpeg,.png"
        >
          <el-button>{{ $t('m.m329') }}</el-button>
        </el-upload>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { COSUpload } from '@/utils/upload'
import { ObjectTrans } from '@/utils'
export default {
  props: ['propsParams'],
  data() {
    return {
      iconLoading: false,
      leftLabel: 'left',
      formType: '',
      flowFrom: {
        sopName: ''
      }
    }
  },
  computed: {},
  created() {
    this.handleInitData()
  },
  mounted() {},
  methods: {
    handleInitData: async function () {
      this.handleFormatData(this.propsParams.params)
    },
    // 格式化
    handleFormatData: function (data) {
      this.flowFrom = ObjectTrans(data)
      console.log(this.flowFrom)
    },
    handleGetExecutorList: async function () {
      const res = await this.$store.dispatch('common/getExecutorList', {
        condition: ''
      })
      if (res.code == 200) {
        this.executorList = res.data
      }
    },
    handleUpload: async function (uploadData) {
      const loading = this.$loading({
        lock: true,
        text: this.$t('m.m332'),
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.3)'
      })
      const file = uploadData.file
      console.log(uploadData)
      const isImg =
        file.type === 'image/bmp' ||
        file.type === 'image/png' ||
        file.type === 'image/jpeg'
      if (!isImg) {
        loading.close()
        this.$message.warning(this.$t('m.m52'))
        uploadData.onError()

        return
      }
      if (file.size >= 10 * 1024 * 1024) {
        loading.close()
        this.$message.warning(this.$t('m.m336'))
        return false
      }
      const formData = new FormData()
      formData.append('sopId', this.propsParams.params.sopId)
      formData.append('file', uploadData.file)
      try {
        const res = await this.$store.dispatch('flow/revampFlowAI', formData)
        if (res.code != 200) {
          loading.close()
          this.$message.error(res.msg)
          return false
        }
        loading.close()
        this.$message.success(this.$t('m.m333'))
        this.flowFrom = {
          sopName: ''
        }
        this.$emit('handleARPictureClose')
      } catch (err) {
        loading.close()
        this.$message.error(err)
      }
    }
  },
  beforeDestroy() {
    this.flowFrom = {}
  }
}
</script>

<style lang="scss" scoped>
.flowAR::v-deep {
  .el-form-item__label {
    font-weight: bold;
  }
}

.remark_main {
  width: 100%;
  max-height: 12.5rem;
  font-size: 0.875rem;
  overflow: hidden;
  overflow-y: scroll;
}
</style>
