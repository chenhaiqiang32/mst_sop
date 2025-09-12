<template>
  <div class="line-form">
    <template v-if="$store.getters.flow.activeElement.type == 'sequence'">
      <line-view ref="lineRef" :lf="lf"></line-view>
    </template>
  </div>
</template>
<script>
import lineView from '@/components/flowForm/form/general/line.vue'
export default {
  name: 'lineFormView',
  props: ['lf'],
  data() {
    return {
    }
  },
  watch: {
    '$store.getters.flow.flowLineData': {
      handler(val, oldVal) {
        if (!this.$store.getters.flow.formAutoSave) {
          return false
        }
        this.handleAutoSave()
      },
      deep: true
    }
  },
  components: {
    lineView
  },
  methods: {
    // 节点自动保存
    handleAutoSave: async function () {
      // 线条表单自动保存
      console.log('line-handleAutoSave', this.$store.getters.flow.formAutoSave)
      const stepUuid = this.$store.getters.flow.activeElement.id
      const res = await this.$store.dispatch('condition/updateCondition', {
        conditionUuid: this.$store.getters.flow.activeElement.id,
        detailContent: JSON.stringify(this.$store.getters.flow.flowLineData)
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$emit('handleUpdateNodeData', 'line', null, res.data, null, stepUuid)
    }
  }
}
</script>
<style lang="scss" scoped>
.line-form {
  width: 100%;
  height: 100%;
}
</style>
