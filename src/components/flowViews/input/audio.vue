<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid_t">
        <div class="mid_tl">
          <img :src="require('@/assets/flow/record_i.png')" alt="" />
        </div>
        <div class="mid_tr">
          <div class="mid_trt"><span>0</span>s</div>
          <div class="mid_trb">
            <img :src="require('@/assets/flow/record.png')" alt="" />
            <span>{{ $t('m.m211') }}</span>
          </div>
        </div>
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
  name: 'audioView',
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      footerProps: {
        customButtons: [
          {
            zh: this.$t('m.m212')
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
    align-items: center;
    justify-content: center;
    .mid_t {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;

      .mid_tl {
        flex-shrink: 0;
        width: 78px;
        height: 100px;
        margin-right: 60px;
        img {
          width: 100%;
          height: 100%;
        }
      }
      .mid_tr {
        flex-shrink: 0;
        height: 100px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        .mid_trt {
          font-size: 36px;
          color: rgba($color: #ffffff, $alpha: 0.5);

          span {
            font-size: 40px;
            color: rgba($color: #ffffff, $alpha: 0.9);
            margin-right: 6px;
          }
        }
        .mid_trb {
          display: flex;
          align-items: center;
          margin-top: 13px;
          img {
            flex-shrink: 0;
            width: 20px;
            height: 20px;

            margin-right: 2px;
          }
          font-size: 18px;
          color: rgba($color: #ffffff, $alpha: 0.7);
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
