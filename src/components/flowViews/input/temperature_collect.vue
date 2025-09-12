<template>
<!-- 测温 -->
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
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
    height: calc(100% - 30px - 50px - 50px);
     margin-top: 15px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
  }
 .bot {
    width: 100%;
    height: 42px;
    margin-top: 10px;
  }
}
</style>
