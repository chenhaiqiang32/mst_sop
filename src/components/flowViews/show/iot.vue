<template>
  <div class="view-container">
   <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid_t">
      </div>
      <div class="mid_m">
      </div>
    </div>
    <div class="bot">
      <footer-vue></footer-vue>
    </div>
  </div>
</template>

<script>
import headerVue from '@/components/flowViews/components/header.vue'
import footerVue from '@/components/flowViews/components/footer.vue'
export default {
  name: 'StartView',
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData
    }
  },
  watch: {
     '$store.getters.flow.flowFormData': {
      handler() {
        this.viewProps = this.$store.getters.flow.flowFormData
      },
      deep: true
    }
  },
  components: {
    headerVue,
    footerVue
  }
}
</script>

<style lang="scss" scoped>
.view-container {
  width: 100%;
  height: calc(100% - 28px);
  padding-top: 28px;
  background: black;
   .top {
    width: 100%;
    height: 50px;
  }
  .mid {
    width: 100%;
    height: calc(100% - 50px - 40px - 32px);
    padding-top: 32px;
    .mid_t {
      width: calc(100% - 150px - 150px);
      height: 90px;
      padding: 0 150px;
      word-break: break-all;
      color: rgba($color: #fff, $alpha: 0.7);
      font-size: 21px;
    }
    .mid_m {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 48px;
    }
  }
  .bot {
    width: 100%;
    height: 40px;
  }
}
</style>
