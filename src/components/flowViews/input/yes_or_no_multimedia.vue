<template>
  <div class="view-container">
    <div class="top">
      <div class="top_l">
        <img :src="require('@/assets/flow/left.png')" alt="" />
        <div class="top_lil">
          <span>{{ $t('m.m207') }}</span>
        </div>
      </div>
      <div class="top_m">
        <span>{{
          viewProps.yesOrNoTitle ? viewProps.yesOrNoTitle : $t('m.m194')
        }}</span>
      </div>
      <div class="top_r"></div>
    </div>
    <div class="mid">
      <div class="mid_m">
        <div class="mid-m-l">
          <img :src="require('@/assets/flow/next.png')" alt="" />
          <div class="mid-m-ll">
            <span>{{ $t('m.m270') }}</span>
          </div>
        </div>
        <div class="mid-m-i">
          <video v-if="multItem.type == 'video'" :src="multItem.url"></video>
          <img v-if="multItem.type == 'image'" :src="multItem.url" alt="" />
        </div>
        <div class="mid-m-r">
          <div class="mid-m-rl">
            <span>{{ $t('m.m271') }}</span>
          </div>
          <img :src="require('@/assets/flow/pre.png')" alt="" />
        </div>
      </div>
      <div class="mid_b">
        <div class="flow_view_botton">
          <span>{{ viewProps.yesValue }}</span>
        </div>
        <div class="flow_view_botton">
          <span>{{ viewProps.noValue }}</span>
        </div>
      </div>
    </div>
    <div class="bot">
      <footer-vue></footer-vue>
    </div>
  </div>
</template>

<script>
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
    footerVue
  },
  computed: {
    multItem: function () {
      return this.viewProps &&
        this.viewProps.multimedia &&
        this.viewProps.multimedia.length > 0
        ? this.viewProps.multimedia[0]
        : {}
    }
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
      display: flex;
      align-items: center;
      padding-left: 34px;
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
      width: 100px;
    }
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
      width: calc(100% - 30px);
      height: calc(100% - 100px);
      padding: 0 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .mid-m-l {
        display: flex;
        align-items: center;
        img {
          width: 45px;
        }
        span {
          font-size: 14px;
          color: #fff;
        }
      }
      .mid-m-i {
        flex-shrink: 0;
        width: 405px;
        height: 100%;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        overflow: hidden;
        img {
          flex-shrink: 0;
          border-radius: 8px;
          width: 100%;
          height: 100%;
        }
        video {
          flex-shrink: 0;
          border-radius: 8px;
          width: 100%;
          height: 100%;
        }
      }
      .mid-m-r {
        display: flex;
        align-items: center;

        span {
          font-size: 14px;
          color: #fff;
        }
      }
    }
    .mid_b {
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
