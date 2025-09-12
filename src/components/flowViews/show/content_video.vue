<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid_l">
        <video v-if="multItem.type == 'video'" :src="multItem.url"></video>
        <img v-if="multItem.type == 'image'" :src="multItem.url" alt="" />
      </div>
       <div
        class="mid-r wsl-hide-scroll"
        :style="{ fontSize: viewProps.contentFontSize + 'px' }"
      >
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
  computed: {
    multItem: function () {
      return this.viewProps &&
        this.viewProps.videotapes &&
        this.viewProps.videotapes.length > 0
        ? this.viewProps.videotapes[0]
        : {}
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
    .mid_l {
      flex-shrink: 0;
      height: 100%;
      width: 50%;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      background: #1d1d1d;
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      video {
        width: 100%;
        height: 100%;
      }
    }
    .mid-r {
      width: calc(50% - 40px);
      height: calc(100% - 40px);
      color: #fff !important;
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
