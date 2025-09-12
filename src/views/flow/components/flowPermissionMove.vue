<template>
  <div class="form-main">
    <el-form ref="flowForm" :rules="formRules" :model="formData">
      <el-form-item :label="$t('m.m366')" prop="executor">
        <el-cascader
          size="small"
          v-model="formData.executor"
          :options="executorData"
          :props="executorProps"
          :placeholder="$t('m.m366')"
          clearable
        >
          <template slot-scope="{ node, data }">
            <span>
              <i
                :node="node"
                v-if="data.type == 1"
                :key="data.id"
                class="el-icon-folder"
                style="margin-right: 10px"
              ></i>
              {{ data.name }}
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
import { ObjectTrans, findNode, findNodePath, treeAddDisabled } from '@/utils'
export default {
  name: 'FilesAe',
  props: ['flowCreatePermissionParams', 'commandEvent'],
  data() {
    return {
      formData: {
        executor: ''
      },
      formRules: {
        executor: [
          {
            required: true,
            message: this.$t('m.m345')
          }
        ]
      },
      executorProps: {
        multiple: false,
        checkStrictly: true,
        label: 'name',
        value: 'id'
      },
      executorData: []
    }
  },
  computed: {},
  created() {},
  mounted() {
    this.handleGetOrgTreeData()
  },
  methods: {
    // 组织结构
    handleGetOrgTreeData: async function () {
      const res = await this.$store.dispatch('common/getExecutorTree')
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }

      this.executorData = treeAddDisabled(res.data)
    },
    handleSave: async function () {
      const res = await this.$store.dispatch('flow/setCreatePermission', {
        userCompanyId:
          this.formData.executor[this.formData.executor.length - 1].substring(
            1
          ),
        sopCode: this.flowCreatePermissionParams.sopCode
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message(this.$t('m.m36'))
      this.$emit(this.commandEvent)
    },
    handleDestroy: function () {
      this.formData = {
        executor: ''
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
