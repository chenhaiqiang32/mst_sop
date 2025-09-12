<template>
  <div class="banner">
    <div class="banner-inner">
      <div class="banner-inner-t">
        <span>SOP流程设计平台</span>
      </div>
      <div class="banner-inner-b">
        <span>无代码工作流程引擎</span>
      </div>
    </div>
    <div class="banner-bot">
      <img src="@/assets/login/banner_bg.png" alt="" />
    </div>
  </div>
</template>

<script>
export default {};
</script>

<style lang="scss" scoped>
.banner {
  width: 100%;
  height: 100%;

  &-inner {
    padding: 60px 42px 0;

    z-index: 1;
    &-t {
      span {
        font-weight: bold;
        font-size: 32px;
        color: #ffffff;
      }
    }
    &-b {
      margin-top: 20px;
      span {
        font-weight: 400;
        font-size: 16px;
        color: #ffffff;
        line-height: 20px;
      }
    }
  }
  &-bot {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    img {
      flex-shrink: 0;
      width: 295px;
      height: 314px;
    }
  }
}
</style>
