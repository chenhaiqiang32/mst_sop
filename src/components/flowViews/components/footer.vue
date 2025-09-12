<template>
  <div class="footer-content">
    <div class="footer-m">
      <template
        v-if="
          viewProps &&
          viewProps.customButtons &&
          viewProps.customButtons.length > 0
        "
      >
        <div
          class="footer-mi"
          v-for="(item, index) in viewProps.customButtons"
          :key="index"
        >
          <span>{{ item.zh }}</span>
        </div>
      </template>
      <div
          class="footer-mi"
        >
          <span>{{ $t('m.navBar.d1') }}</span>
        </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FlowFooterView',
  props: ['viewProps'],
  data() {
    return {}
  },
  watch: {}
}
</script>

<style lang="scss" scoped>
.footer-content {
  width: calc(100% - 20px);
  height: 42px;
  padding: 0 10px;
  display: flex;
  flex-direction: row;
  align-items: center;
  .footer-m {
    display: flex;
    flex-direction: row;
    align-items: center;
    .footer-mi {
      height: 42px;
      padding: 0 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba($color: #363636, $alpha: 0.5);
      border-radius: 6px;
      margin-right: 12px;
      span {
        color: #ffffff;
        font-size: 0.75rem;
      }
    }
  }
}
</style>
