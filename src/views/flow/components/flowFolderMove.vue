<template>
  <div class="form-main">
    <el-form ref="flowForm" :model="formData">
      <el-form-item :label="$t('m.m341')" prop="dirId">
        <el-cascader
          size="small"
          v-model="formData.dirId"
          :options="filesTreeData"
          :props="filesTreeProps"
          :placeholder="$t('m.m341')"
          clearable
        >
          <template slot-scope="{ node, data }">
            <span>
              <i
                :node="node"
                :key="data.dirId"
                class="el-icon-folder"
                style="margin-right: 10px"
              ></i>
              {{ data.dirName }}
            </span>
          </template>
        </el-cascader>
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
  name: 'flowFolderMove',
  props: ['flowFolderParams'],
  data() {
    return {
      formData: {
        dirId: ''
      },
      filesTreeData: [],
      filesTreeProps: {
        multiple: false,
        checkStrictly: true,
        label: 'dirName',
        value: 'dirId'
      }
    }
  },
  computed: {},
  created() {},
  mounted() {
    this.handleLoadTreeData()
  },
  methods: {
    // 组织结构
    handleLoadTreeData: async function () {
      const res = await this.$store.dispatch('files/getDirTreeData')
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.filesTreeData = res.data
    },
    handleSave: async function () {
      console.log()
      const res = await this.$store.dispatch('flow/sopBatchMoveToFolder', {
        parentId: this.formData.dirId[this.formData.dirId.length - 1],
        dirIds: this.flowFolderParams.ids
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$emit('handleSopMoveClose')
    },
    handleDestroy: function () {
      this.formData = {
        dirId: ''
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
