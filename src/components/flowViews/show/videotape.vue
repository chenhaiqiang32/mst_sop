<template>
  <div class="view-container videotape">
    <div class="main">
      <video v-if="multItem.type == 'video'" :src="multItem.url"></video>
      <img v-if="multItem.type == 'image'" :src="multItem.url" alt="" />
    </div>
    <div class="main-m">
      <div class="top">
        <header-vue :viewProps="viewProps"></header-vue>
      </div>
      <div class="mid">
        <img
          v-if="
            viewProps && viewProps.videotapes && viewProps.videotapes.length > 0
          "
          :src="require('@/assets/flow/play.png')"
          alt=""
        />
      </div>
      <div class="bot">
        <footer-vue :viewProps="viewProps"></footer-vue>
      </div>
    </div>
  </div>
</template>

<script>
import headerVue from '@/components/flowViews/components/header.vue'
import footerVue from '@/components/flowViews/components/footer.vue'
export default {
  name: 'multiView',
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
  computed: {
    multItem: function () {
      return this.viewProps &&
        this.viewProps.videotapes &&
        this.viewProps.videotapes.length > 0
        ? this.viewProps.videotapes[0]
        : {}
    }
  }
}
</script>

<style lang="scss" scoped>
.view-container {
  width: 100%;
  height: calc(100% - 28px);
  background: black;
  position: relative;
  padding-top: 28px;
  .main {
    position: absolute;
    z-index: 1;
    width: 100%;
    height: calc(100% - 28px);
    img {
      flex-shrink: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    video {
      flex-shrink: 0;
      width: 100%;
      height: 100%;
    }
  }
  .main-m {
    position: absolute;
    z-index: 2;
    width: 100%;
    height: calc(100% - 28px);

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
      justify-content: center;
      align-items: center;
      img {
        flex-shrink: 0;
        width: 80px;
        height: 120px;
      }
    }
    .bot {
      width: 100%;
      height: 42px;
      margin-top: 10px;
    }
  }
}
</style>
