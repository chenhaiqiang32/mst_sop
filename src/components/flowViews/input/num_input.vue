<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid-t">
        <div class="mid-tl"><span>0.0</span></div>
        <div class="mid-tr">{{ viewProps.unit }}</div>
      </div>
      <div class="mid-b">
        <div class="num-i cline" v-for="item in 10" :key="`num_i${item}`">
          {{ item - 1 }}
        </div>
        <div class="num-i">.</div>
      </div>
    </div>
    <div class="bot">
      <footer-vue :viewProps="footerProps"></footer-vue>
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
      viewProps: this.$store.getters.flow.flowFormData,
      footerProps: {
        customButtons: [
          {
            zh: this.$t('m.m326')
          },
          {
            zh: this.$t('m.m17')
          }
        ]
      }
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
    numBg: function () {
      return require('@/assets/flow/numBg.png')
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
    margin-top: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .mid-t {
      width: calc(300px - 10px);
      height: 40px;
      border-radius: 25px;
      display: flex;
      justify-content: space-between;
      padding: 0 20px;
      background: #393939;
      .mid-tl {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        span {
          font-size: 15px;
          color: #ffffff;
        }
      }
      .mid-tr {
        flex-shrink: 0;
        font-size: 15px;
        color: rgba($color: #ffffff, $alpha: 0.5);
        display: flex;
        align-items: center;
      }
    }
    .mid-m {
      font-size: 18px;
      color: rgba($color: #fff, $alpha: 0.7);
      margin: 26px 0 14px 0;
    }
    .mid-b {
      width: 80%;
      height: 74px;
      background-position: center;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-around;
      .num-i {
        flex-grow: 1;
        font-size: 18px;
        color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        background: #393939;
        padding: 5px;
        margin: 5px;
        border-radius: 4px;
        // &.cline {
        //   &::after {
        //     width: 1px;
        //     height: 30px;
        //     content: '';
        //     position: absolute;
        //     right: -1px;
        //     background: linear-gradient(180deg, #5da2f2 0%, #4d30e8 100%);
        //   }
        // }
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
