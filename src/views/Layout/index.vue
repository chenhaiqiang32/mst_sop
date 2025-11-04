<template>
  <div class="page">
    <right-panel class="right-panel-container"></right-panel>
  </div>
</template>

<script>
import { refreshToken } from '@/api/login';
import { RightPanel } from './components';
import { getRefreshToken, setRefreshToken, setToken, setTokenHead, removeToken } from '@/utils/auth'

export default {
  name: 'LayOut',
  components: {
    RightPanel
  },
  computed: {},
  created() {
  },
  mounted() {
    this.handleMinorTokenChange();
    this.handleMinorTokenRefresh();
  },
  methods: {
    handleMinorTokenChange: function () {
      window.addEventListener('storage', (e) => {
        if (e.key === 'token') {
          this.tokenValue = e.newValue;
          window.location.reload();
        }
      });
    },
    handleRefreshToken: async function () {
      if (sessionStorage.getItem('refreshTokenStatus') != 1) {
        sessionStorage.setItem('refreshTokenStatus', 1)
        const res = await refreshToken({
          refresh_token: getRefreshToken()
        })
        sessionStorage.setItem('refreshTokenStatus', 0)
        if (res.code === 200) {
          setTokenHead(res.data.tokenType);
          setToken(res.data.token);
          setRefreshToken(res.data.refreshToken);
          window.location.reload();
          return true;
        }
        // removeToken()
        // this.$router.push({
        //   path: '/login'
        // })
      }
    },
    handleMinorTokenRefresh: function () {
      this.$bus.$on(
        'token-refresh',
        () => {
          this.handleRefreshToken();
        }
      );
    }
  }
};
</script>

<style lang="scss" scoped>
.page {
  width: 100%;
  height: 100%;
  display: flex;
  overflow: hidden;
  box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.08);
  .right-panel-container {
    width: 100%;
    height: 100%;
  }
}
</style>
