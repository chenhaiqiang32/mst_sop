<template>
  <div class="view-container">
    <div class="top">
      <div class="top_l"></div>
      <div class="top_m">
        <span>{{ viewProps.title ? viewProps.title : $t('m.m177') }}</span>
      </div>
      <div class="top_r"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StartView',
  data() {
    return {
      viewProps: {}
    }
  },
  watch: {
    '$store.getters.flow.flowData': {
      handler() {
        this.viewProps = this.$store.getters.flow.flowFormData
      },
      deep: true
    }
  }
}
</script>

<style lang="scss" scoped>
.view-container {
  width: 100%;
  height: 100%;
  background: black;
  display: flex;
  align-items: center;
  .top {
    width: 100%;
    height: 3.125rem;
    display: flex;
    align-items: center;
    justify-content: center;
    .top_l {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      span {
        font-size: 0.875rem;
        color: #fff;
      }
    }
    .top_m {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      span {
        font-size: 25px;
        color: #fff;
      }
    }
  }
}
</style>
