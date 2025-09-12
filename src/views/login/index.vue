<template>
  <div class="container">
    <div class="logo">
      <!-- <img alt="logo" :src="logoIcon" /> -->
    </div>

    <div class="content">
      <div class="content-left">
        <LoginBanner />
      </div>
      <div class="content-right">
        <LoginForm />
      </div>
    </div>
  </div>
</template>

<script>
import { Loading, MessageBox } from "element-ui";
import { LoginApi } from "@/api/login";
import {
  setRefreshToken,
  setToken,
  setTokenHead,
  setUserInfo,
} from "@/utils/auth";
import LoginBanner from "./component/banner.vue";
import LoginForm from "./component/login-form.vue";
import {isWujie} from "@/utils/wujie";

export default {
  data() {
    return {};
  },
  components: {
    LoginBanner,
    LoginForm,
  },
  watch: {
    // 监听$route的变化
    $route(to, from) {
      // // 可以在这里处理 query 参数变化的逻辑
      // console.log("Query changed:", to.query);
      // // 你可以获取新的 query 参数
      // const newQueryParam = to.query.example;
      // // 执行相关的操作，比如更新数据
      // this.loginToSOP();
    },
  },
  methods: {
    // 根据页面query请求登录接口
    // loginToSOP: async function () {
    //   // const token = getToken();
    //   const that = this;
    //   const loading = Loading.service();
    //   const data = {
    //     accountNo: that.$route.query.accountNo,
    //     password: that.$route.query.password,
    //   };
    //   // if (token) {
    //   //   that.$router.push({
    //   //     name: "Home",
    //   //   });
    //   //   loading.close();
    //   //   return;
    //   // }
    //   // 请求登录接口
    //   const res = await LoginApi(data);
    //   if (res.code === 200) {
    //     loading.close();
    //     setUserInfo(res.data);
    //     setToken(res.data.token);
    //     setTokenHead("Bearer");
    //     that.$router.push({
    //       name: "Home",
    //     });
    //   } else {
    //     MessageBox.confirm(res.msg, "提示", {
    //       confirmButtonText: "重试",
    //       cancelButtonText: "返回",
    //       type: "error",
    //     })
    //       .then(() => {
    //         window.location.reload();
    //       })
    //       .catch(() => {
    //         window.close();
    //       });
    //   }
    // },
  },
  mounted() {
    // this.loginToSOP();
    // this.$router.push({
    //   name: "Home",
    // });
    if (isWujie()) {
      window?.$wujie?.bus?.$emit('REPEAT_LOGIN', {
        name: 'login'
      })
    }
  },
};
</script>

<style lang="scss" scoped>
.container {
  min-width: 800px;
  min-height: 630px;
  height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: auto;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  background-position: center;
  background-image: url("@/assets/login/bg_login.png");

  .logo {
    position: absolute;
    top: 35px;
    left: 35px;
    height: 52px;
    img {
      width: auto;
      height: 100%;
    }
  }
  .content {
    width: 800px;
    height: 460px;
    display: flex;
    border-radius: 12px;
    overflow: hidden;
    background-color: #fff;
    box-shadow: 0px 8px 12px 0px rgba(184, 184, 184, 0.25);
    .content-left {
      width: 360px;
      height: 100%;
      background: #165dff;
    }
    .content-right {
      width: 440px;
      height: 100%;
    }
  }

  .footer {
    width: 100%;
    height: auto;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 16px;
    margin: 0 auto;
    z-index: 2;
  }
}
</style>
