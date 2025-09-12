<template>
  <div class="login-form-wrapper">
    <div class="login-form-title">{{ $t("m.m463") }}</div>
    <el-form
      :model="loginForm"
      :rules="rules"
      ref="loginForm"
      @submit="submitForm('loginForm')"
    >
      <el-form-item prop="companyNo">
        <el-input
          v-model="loginForm.companyNo"
          size="large"
          :placeholder="$t('m.m464')"
        ></el-input>
      </el-form-item>
      <el-form-item prop="username">
        <el-input
          v-model="loginForm.username"
          size="large"
          :placeholder="$t('m.m465')"
        ></el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input
          type="password"
          v-model="loginForm.password"
          size="large"
          :placeholder="$t('m.m466')"
          show-password
        ></el-input>
      </el-form-item>
      <el-button
        type="primary"
        style="width: 100%; margin-top: 36px"
        html-type="submit"
        @click="submitForm('loginForm')"
      >
        {{ $t("m.m467") }}
      </el-button>
    </el-form>
  </div>
</template>

<script>
import { LoginApi } from "@/api/login";
import {
  setRefreshToken,
  setToken,
  setTokenHead,
  getToken,
  setLoginConfig,
  getLoginConfig,
} from "@/utils/auth";

export default {
  data() {
    return {
      loginForm: {
        companyNo: "",
        username: "",
        password: "",
      },
      rules: {
        companyNo: [
          { required: true, message: this.$t("m.m464"), trigger: "blur" },
        ],
        username: [{ required: true, message: this.$t("m.m465"), trigger: "blur" }],
        password: [{ required: true, message: this.$t("m.m466"), trigger: "blur" }],
      },
    };
  },
  mounted() {
    this.handleInitLoginParams();
  },
  methods: {
    handleInitLoginParams: function () {
      const loginConfig = JSON.parse(getLoginConfig());
      if (loginConfig) {
        this.loginForm = loginConfig;
      }
    },
    submitForm: function (formName) {
      const that = this;

      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          // 请求登录接口
          const res = await LoginApi(that.loginForm);
          if (res.code === 200) {
            setTokenHead(res.data.tokenType);
            setToken(res.data.token);
            setRefreshToken(res.data.refreshToken);
            setLoginConfig(this.loginForm);
            that.$router.push({
              name: "Home",
            });
          } else {
            this.$message.error(res.msg);
          }
        } else {
          return false;
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.login-form {
  width: 100%;
  height: 100%;

  &-wrapper {
    width: 100%;
    height: 100%;
    padding: 57px 62px 0;
    box-sizing: border-box;
  }

  &-title {
    color: rgb(29, 33, 41);
    font-weight: 500;
    font-size: 32px;
    margin-bottom: 46px;
  }

  &-forget-password {
    cursor: pointer;
    display: flex;
    justify-content: flex-end;
    margin-bottom: 37px;

    span {
      font-weight: 400;
      font-size: 14px;
      color: #0267ff;
    }
  }

  &-password-actions {
    display: flex;
    justify-content: space-between;
  }

  .login-form-protocol-actions {
    display: flex;
    align-items: center;
  }

  .protocolBlue {
    cursor: pointer;
    color: rgb(22, 93, 255) !important;
  }

  .btn-main {
    width: 100%;
    margin-bottom: 20px;
  }
}
</style>
