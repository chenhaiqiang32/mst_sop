<template>
  <div class="container"></div>
</template>

<script>
import { MessageBox } from "element-ui";
import { getTokenByCode } from "@/api/login";
import { setRefreshToken, setToken, setTokenHead } from "@/utils/auth";

export default {
  data() {
    return {};
  },
  methods: {
    handleInitLogin: async function () {
      const that = this;
      if (this.$route.query.code) {
        // 获取access_token
        const res = await getTokenByCode({
          code: that.$route.query.code,
        });
        if (res.code !== 200 && res.code !== 401) {
          MessageBox.confirm(res.msg, that.$t("m.m468"), {
            confirmButtonText: that.$t("m.m468"),
            cancelButtonText: that.$t("m.m57"),
            type: "error",
          })
            .then(() => {
              window.location.reload();
            })
            .catch(() => {
              window.close();
            });
        } else {
          setTokenHead(res.data.tokenType);
          setToken(res.data.token);
          setRefreshToken(res.data.refreshToken);
          that.$router.push({
            name: "Home",
          });
        }
      }
    },
  },
  mounted() {
    this.handleInitLogin();
  },
};
</script>

<style lang="scss">
.container {
  width: 100%;
  height: 100%;
}
</style>
