<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid-m" :style="{ fontSize: viewProps.contentFontSize + 'px' }">
        <div class="nested-process">
          <div class="process-title">{{ $t('m.m472') }}:</div>
          <div class="process-name">{{ viewProps.selectedSopName || '未选择流程' }}</div>
        </div>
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
  name: 'ImplantSopView',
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
    .mid-m {
      width: calc(100% - 40px);
      height: calc(100% - 40px);
      color: #fff;
      overflow: hidden;
      overflow-y: scroll;
      word-break: break-all;
      white-space: pre-line;
      background: #282929;
      padding: 20px;
      
      .nested-process {
        .process-title {
          font-weight: bold;
          margin-bottom: 10px;
          color: #2883fb;
        }
        .process-name {
          font-size: 1.1em;
          padding: 10px;
          background: #3a3a3a;
          border-radius: 4px;
          border-left: 3px solid #2883fb;
        }
      }
    }
  }
  .bot {
    width: 100%;
    height: 42px;
    margin-top: 10px;
  }
}
</style>
