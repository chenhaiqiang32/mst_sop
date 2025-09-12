<template>
  <div class="form-container"></div>
</template>

<script>
export default {
  name: 'FormView',
  data() {
    return {
      flowFormData: {
        title: ''
      }
    }
  },
  watch: {
    flowFormData: {
      handler(val, oldVal) {
        this.$store.getters.flow.flowFormData = val
      },
      deep: true
    }
  }
}
</script>

<style lang="scss" scoped>
.form-container {
  width: 100%;
  height: 100%;
}
</style>
