<template>
  <div class="view-container">
    <!-- 铭牌识别 -->
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid"></div>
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
    display: flex;
    align-items: center;
    justify-content: space-between;
    .top_l {
      flex-shrink: 0;
      width: 80px;
      height: 42px;
      margin-left: 20px;
      padding: 0 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba($color: #363636, $alpha: 0.5);
      border-radius: 8px;
      img {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        margin-right: 6px;
      }
      .top_lil {
        span {
          font-size: 18px;
          color: #ffffff;
        }
      }
    }
    .top_m {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      word-break: break-all;
      text-align: center;
      span {
        font-size: 25px;
        color: #fff;
      }
    }
    .top_r {
      flex-shrink: 0;
      width: 80px;
      height: 42px;
      margin-right: 20px;
      padding: 0 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba($color: #363636, $alpha: 0.5);
      border-radius: 8px;
      img {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        margin-right: 6px;
      }
      .top_ril {
        span {
          font-size: 18px;
          color: #ffffff;
        }
      }
    }
  }
  .mid {
    width: 100%;
    height: calc(100% - 30px - 50px - 50px);
    margin-top: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    .mid_m {
      flex-shrink: 0;
      .mid_i {
        font-size: 21px;
        color: rgba($color: #ffffff, $alpha: 0.7);
        height: 42px;
        margin-bottom: 5px;
        display: flex;
        align-items: center;
        .mid_il {
          flex-shrink: 0;
          display: flex;
          min-width: 60px;
          height: 32px;
          margin-right: 10px;
          box-shadow: 0px 0px 6px 0px #2c39f7;
          border-radius: 50px;
          &.reverse {
            flex-direction: row-reverse;
          }
          .mid_ill {
            font-size: 16px;
            color: rgba($color: #ffffff, $alpha: 0.5);
            margin: 0 10px;
            display: flex;
            align-items: center;
          }
          .mid_ilr {
            flex-shrink: 0;
            width: 30px;
            height: 30px;
            margin-top: 1px;
            margin-left: 1px;
            border-radius: 50%;
            background: linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.5) 0%,
              rgba(255, 255, 255, 0.1) 100%
            );
          }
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
