<template>
  <div class="view-container">
    <div class="top">
      <header-vue :viewProps="viewProps"></header-vue>
    </div>
    <div class="mid">
      <div class="mid-m">
        <div
          class="mid-m-i"
          v-for="(item, index) in viewProps.pdfs"
          :key="`pdf_${index}`"
        >
          <img :src="require('@/assets/flow/pdf.png')" alt="" />
          <div class="mid-m-il textEllipsis">
            {{ item.name }}
          </div>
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
  name: 'multiView',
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
  },
  computed: {},
  methods: {
    showUrlName: function (url) {
      const urls = url.split('/')
      if (urls && urls.length > 0) {
        return urls[urls.length - 1]
      }
      return ''
    }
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
    justify-content: space-between;
    .mid-m {
     width: calc(100% - 20px);
      height: calc(100% - 20px);
      display: flex;
      align-items: center;
      overflow: hidden;
      background: #1d1d1d;
      padding: 10px;
      .mid-m-i {
        width: 100px;
        margin-right: 50px;
        img {
          flex-shrink: 0;
          width: 70px;
          height: 70px;
          margin-left: 15px;
        }
        .mid-m-il {
          width: 100%;
          font-size: 18px;
          color: #fff;
          margin-top: 12px;
          text-align: center;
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
