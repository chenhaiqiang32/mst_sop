<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>
<script>
import { getQueryObject } from '@/utils/index';
import { setToken, setTokenHead, getToken, setUserInfo } from '@/utils/auth';
import { isWujie } from "@/utils/wujie";
export default {
  data() {
    return {};
  },
  computed: {},
  created() {
  },
  async mounted() {
    this.handleLanguage();
    // this.handleInitAuth();
    if (isWujie()) {
      window?.$wujie?.bus?.$on('CHANGE_LOCAL', this.handleLanguage);
    }
  },
  methods: {
    handleInitAuth: async function () {
      const that = this;
      const token = getToken();
      if (!token) {
        that.$message.error(this.$t('m.m1'));
        setTimeout(() => {
          window.open(
            that.$store.getters.common.platformInfo.loginUrl,
            '_self'
          );
        });
      } else {
        this.$router.push({
          name: 'Home'
        });
      }
    },
    // 处理语言
    handleLanguage: function () {
      if (localStorage.getItem('arco-locale')) {
        this.$il8n.locale = localStorage.getItem('arco-locale');
      }
      // document.title = this.$store.getters.common.platformInfo.sopTitle;
    }
  }
};
</script>
<style lang="scss">
@import "@/style/reset-breadcrumb/index.scss";
@import "@/style/reset-dialog/index.scss";
@import "@/style/reset-select/index.scss";
@import "@/style/reset-tree-view/index.scss";
@import "@/style/reset-flow-form/index.scss";
@import "@/style/reset-flow-view/index.scss";
@import "@/style/reset-popover/index.scss";
@import "@/style/reset-table/index.scss";
@import "@/style/reset-radio/index.scss";

#app {
  width: 100%;
  height: 100%;
  background: rgb(247, 247, 249);
}

.mustCss {
  color: #ff5858 !important;
}

.reset_search {
  input {
    border-radius: 1.125rem;
  }
}

.tableIcon {
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
}

.scheme-table-menu {
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.lf-control {
  top: auto !important;
  right: auto !important;
  bottom: 10px !important;
  left: 220px !important;
}

.beautify-flow {
  background-image: url("../src/assets/flow/menu/beautify.svg");
  width: 20px;
  height: 20px;
}

.lf-inner-node-menu {
  width: auto;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: blue;

  .lf-node-menu-item {
    padding: 5px;

    img {
      width: 20px;
      height: 20px;
    }
  }
}

.required {
  color: #ff5858;
}

// // 设置滚动条的背景色为透明
// ::-webkit-scrollbar{
//   background-color: transparent;
// }
// // 设置滚动条轨道的颜色为透明
// ::-webkit-scrollbar-track{
//   background-color: transparent;
// }
// // 设置滚动条的颜色为透明
// ::-webkit-scrollbar-thumb{
//   background-color: transparent;
// }
// // 设置滚动条在hover时的颜色为透明
// ::-webkit-scrollbar-thumb:hover{
//   background-color: transparent;
// }
</style>
