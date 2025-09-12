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
        <span>{{ viewProps.title ? viewProps.title : $t('m.m193') }}</span>
      </div>
      <div class="top_r"></div>
    </div>
    <div class="mid">
      <div class="mig_l">
        <video v-if="multItem.type == 'video'" :src="multItem.url"></video>
        <img v-if="multItem.type == 'image'" :src="multItem.url" alt="" />
      </div>
      <div class="mid_m">
        <div
          class="mid_i"
          v-for="(item, index) in viewProps.options"
          :key="`option_${index}`"
        >
          <div class="mid_il reverse">
            <div class="mid_ill">{{ $t('m.m214') }}{{ index + 1 }}</div>
            <div class="mid_ilr"></div>
          </div>
          <div class="mid_ir">{{ item.label }}</div>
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
    width: calc(100% - 50px - 50px);
    height: calc(100% - 50px - 40px);
    padding-left: 50px;
    padding-right: 50px;
    overflow: hidden;
    overflow-y: scroll;
    display: flex;
    align-items: center;
    .mig_l {
      flex-shrink: 0;
      width: 256px;
      height: 144px;
      margin-right: 24px;
      border-radius: 8px;
      overflow: hidden;
      img {
        width: 100%;
        height: 100%;
      }
      video {
        width: 100%;
        height: 100%;
      }
    }
    .mid_m {
      flex-shrink: 0;
      height: 100%;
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
    height: 40px;
  }
}
</style>
