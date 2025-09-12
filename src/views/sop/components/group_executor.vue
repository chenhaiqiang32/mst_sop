<template>
  <div class="form-main">
    <el-form ref="flowForm" :rules="formRules" :model="formData">
      <el-form-item :label="$t('m.m88')" prop="executor">
        <el-cascader
          size="small"
          v-model="formData.executor"
          :options="executorData"
          :props="executorProps"
          :placeholder="$t('m.m116')"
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
        <el-button @click="handleExecutorSave">{{ $t('m.m50') }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ObjectTrans, findNode, findNodePath } from '@/utils'
export default {
  props: ['propsParams'],
  data() {
    return {
      groupDetail: {},
      formData: {
        executor: []
      },
      formRules: {
        executor: [
          {
            required: true,
            message: this.$t('m.m116')
          }
        ]
      },
      executorProps: {
        multiple: true,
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
    this.handleInit()
  },
  methods: {
    // 初始化
    handleInit: async function () {
      this.groupDetail = ObjectTrans(this.propsParams)
      await this.handleGetOrgTreeData()
      if (
        this.groupDetail.permissions &&
        this.groupDetail.permissions.length > 0
      ) {
        const executers = await this.handleFindNodePath(
          this.groupDetail.permissions
        )

        this.$set(this.formData, 'executor', executers)
      }
    },
    // 组织结构
    handleGetOrgTreeData: async function () {
      const res = await this.$store.dispatch('user/getOrgPossessionsData')
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.executorData = res.data
    },
    handleExecutorSave: async function () {
      const executors = this.handleFormateExecutor(this.formData.executor)
      const res = await this.$store.dispatch('sop/addGroupExecutor', {
        teamId: this.groupDetail.teamId,
        data: {
          permissions: executors
        }
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m55'))
      this.$emit('handleExecutorDialogClose')
    },
    handleFormateExecutor: function (executors) {
      const newArr = []
      for (let i = 0; i < executors.length; i++) {
        const executor = executors[i]
        const newItem = this.handleCheckNode(executor[executor.length - 1])
        newArr.push(newItem)
      }
      return newArr
    },
    handleCheckNode: function (id) {
      const data = findNode(this.executorData, (node) => {
        return node.id === id
      })
      return data
    },
    handleFindNodePath: async function (taskPermissions) {
      const that = this
      const executers = []
      taskPermissions.forEach((item) => {
        const executor = findNodePath(that.executorData, item.id, [])
        executers.push(executor)
      })
      return executers
    }
  },
  beforeDestroy() {}
}
</script>

<style lang="scss" scoped>
</style>
