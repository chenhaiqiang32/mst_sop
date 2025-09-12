<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid-l">
        <img :src="require('@/assets/flow/warning.png')" alt="" />
      </div>
      <div class="mid-r wsl-hide-scroll" :style="{ fontSize: viewProps.contentFontSize + 'px' }">
        {{ viewProps.content }}
      </div>
    </div>
    <div class="bot">
      <footer-vue :viewProps="viewProps"></footer-vue>
    </div>
  </div>
</template>

<script>
import headerVue from '@/components/flowViews/components/header.vue'
import footerVue from '@/components/flowViews/components/footer.vue'
export default {
  name: 'warningView',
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
  },
  mounted() {
  }
}
</script>

<style lang="scss" scoped>
.view-container {
  width: 100%;
  height: calc(100% - 28px);
  background: black;
  padding-top: 28px;

  .top {
    width: 100%;
    height: 50px;
  }

  .mid {
    width: 100%;
    height: calc(100% - 30px - 50px - 50px);
    display: flex;
    flex-direction: row;
    margin-top: 15px;
    justify-content: space-between;

    .mid-l {
      flex-shrink: 0;
      height: 100%;
      width: 50%;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      background: #1d1d1d;

      img {
        flex-shrink: 0;
        width: 100px;
        height: 100px;
        object-fit: contain;
      }
    }

    .mid-r {
      width: calc(50% - 40px);
      height: calc(100% - 40px);
      color: #fff;
      overflow: hidden;
      overflow-y: scroll;
      word-break: break-all;
      white-space: pre-line;
      background: #282929;
      padding: 20px;
    }
  }

  .bot {
    width: 100%;
    height: 42px;
    margin-top: 10px;
  }
}
</style>
