<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div
        class="mid_m"
        :class="viewProps.options.length > 1 ? 'left' : 'center'"
      >
        <div
          class="mid_i"
          v-for="(item, index) in viewProps.options"
          :key="`option_${index}`"
        >
          <div
            class="desc-l"
            :style="{ backgroundImage: 'url(' + numBg + ')' }"
          >
            {{ index + 1 }}
          </div>
          <div class="mid_it">
            {{ item.label }}
          </div>
          <div class="mid_ir">
            <div class="mid_iri"></div>
          </div>
        </div>
      </div>
    </div>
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
  computed: {
    numBg: function () {
      return require('@/assets/flow/left-t.png')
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
    flex-direction: row;
    justify-content: space-between;
    .mid_m {
      flex-shrink: 0;
      width: calc(100% - 20px);
      height: 100%;
      display: flex;
      padding: 0 10px;
      .mid_i {
        flex-shrink: 0;
        width: calc(100% / 4.5 - 20px - 10px);
        padding: 20px 10px;
        margin: 0 5px;
        position: relative;
        border: 1px solid #ffffff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        border-radius: 4px;
        .desc-l {
          flex-shrink: 0;
          width: 30px;
          height: 35px;
          position: absolute;
          top: -3px;
          right: -3px;
          z-index: 666;
          background-size: 100% 100%;
          background-position: center;
          background-repeat: no-repeat;
          text-align: right;
          padding: 5px 10px 0 0;
          color: #ffffff;
          font-size: 14px;
        }
        .mid_it {
          font-size: 16px;
          color: #ffffff;
          word-wrap: break-word;
        }
        .mid_ir {
          width: 100%;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          .mid_iri {
            flex-shrink: 0;
            width: 15px;
            height: 15px;
            border-radius: 50%;
            border: 1px solid #ffffff;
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
