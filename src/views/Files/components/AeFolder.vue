<template>
  <div class="form-main">
    <el-form ref="flowForm" :rules="formRules" :model="formData">
      <el-form-item :label="$t('m.m344')" prop="dirName">
        <el-input
          size="small"
          v-model="formData.dirName"
          maxlength="20"
          @keydown.enter.native="handleSave"
        ></el-input>
      </el-form-item>
      <el-form-item class="menu">
        <el-button @click="handleSave">{{ $t('m.m50') }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ObjectTrans, findNode, findNodePath } from '@/utils'
export default {
  name: 'FilesAe',
  props: ['aeFolderOptions'],
  data() {
    return {
      formData: {
        dirName: ''
      },
      formRules: {
        executor: [
          {
            required: true,
            message: this.$t('m.m345')
          }
        ]
      }
    }
  },
  computed: {},
  created() {},
  mounted() {
    this.handleInitFormData()
  },
  methods: {
    handleInitFormData: function () {
      if (this.aeFolderOptions) {
        if (this.aeFolderOptions.type != 'node') {
          this.formData = ObjectTrans(this.aeFolderOptions)
        } else {
          const parentId =
            this.aeFolderOptions.parentId == 'published'
              ? ''
              : this.aeFolderOptions.parentId
          this.$set(this.formData, 'parentId', parentId)
        }
      }
    },
    handleSave: async function () {
      let res
      if (!this.aeFolderOptions) {
        res = await this.$store.dispatch('files/createDirData', this.formData)
      } else {
        if (!this.aeFolderOptions.dirId) {
          res = await this.$store.dispatch('files/createDirData', this.formData)
        } else {
          res = await this.$store.dispatch('files/editDirData', this.formData)
        }
      }
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m55'))

      this.$emit('handleAEFolderFormClose')
    },
    handleDestroy: function () {
      this.formData = {
        dirName: ''
      }
    }
  },
  beforeDestroy() {
    this.handleDestroy()
  }
}
</script>

<style lang="scss" scoped>
</style>
