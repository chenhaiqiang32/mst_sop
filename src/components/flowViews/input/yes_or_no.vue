<template>
  <div class="view-container">
    <div class="top">
      <div class="top_l">
        <img :src="require('@/assets/flow/left.png')" alt="" />
        <div class="top_lil">
          <span>{{ $t('m.m207') }}</span>
        </div>
      </div>
      <div class="top_m"></div>
      <div class="top_r">
        <div class="top_rm">
          <div class="top_rmil">
            <span>{{ $t('m.m208') }}</span>
          </div>
          <img :src="require('@/assets/flow/left.png')" alt="" />
        </div>
      </div>
    </div>
    <div class="mid">
      <div class="mid-m">
        <span>{{
          viewProps.yesOrNoTitle ? viewProps.yesOrNoTitle : $t('m.m194')
        }}</span>
      </div>
    </div>
    <div class="bot">
      <div class="footer-mi">
        <span>{{ viewProps.yesValue }}</span>
      </div>
      <div class="footer-mi">
        <span>{{ viewProps.noValue }}</span>
      </div>
    </div>
  </div>
</template>

<script>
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
      margin: 0 10px;
      padding: 0 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba($color: #363636, $alpha: 0.5);
      border-radius: 5px;
      img {
        flex-shrink: 0;
        width: 10px;
        height: 18px;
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
        font-size: 20px;
        color: #fff;
      }
    }
    .top_r {
      flex-shrink: 0;
      width: 120px;
      height: 42px;
      display: flex;
      align-items: center;
      justify-content: center;
      .top_rm {
        flex-shrink: 0;
        height: 100%;
        padding: 0 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba($color: #363636, $alpha: 0.5);
        border-radius: 5px;
        img {
          flex-shrink: 0;
          width: 10px;
          height: 18px;
          margin-left: 6px;
          transform: rotate(180deg);
        }
        .top_rmil {
          span {
            font-size: 18px;
            color: #ffffff;
          }
        }
      }
    }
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
    }
  }
  .bot {
    width: calc(100% - 20px);
    height: 42px;
    margin-top: 10px;
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 0 10px;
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
