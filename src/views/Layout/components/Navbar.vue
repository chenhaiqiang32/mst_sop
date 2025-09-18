<template>
  <div class="navbar">
    <div class="n_left wsl-el-cursor">
      <div class="menu-title">
        <img
          src="../../../assets/logo_icon.png"
          style="height: 32px; margin-right: 8px"
        />
        <!-- SOP流程设计平台 -->
      </div>
      <!-- <span v-if="$route.name == 'Home'">{{ $t("m.sideBar.d8") }}</span>
      <span v-if="$route.name == 'Files'">{{ $t("m.sideBar.d2") }}</span>
      <span v-if="$route.name == 'Task'">{{ $t("m.sideBar.d4") }}</span>
      <span v-if="$route.name == 'ExecuteRecord'">{{
        $store.getters.layout.rightPlaneTitle
      }}</span>
      <span v-if="$route.name == 'DynamicState'">{{ $t("m.sideBar.d5") }}</span>
      <span v-if="$route.name == 'RecycleBin'">{{ $t("m.sideBar.d9") }}</span> -->
    </div>
    <div class="n_right wsl-el-cursor">
      <el-dropdown trigger="click">
        <el-tooltip :content="$t('m.m469')">
          <img src="" alt="" />
          <el-button
            class="nav-btn"
            circle
            @click="handleInitQuitList"
            style="margin-right: 20px"
          >
            <template>
              <img
                class="navbar-icon"
                src="@/assets/image/icon/icon_apps.png"
                alt=""
              />
            </template>
          </el-button>
        </el-tooltip>
        <el-dropdown-menu slot="dropdown">
          <div class="quick_access_main">
            <div
              v-for="(link, lIndex) in quickEnters"
              :key="`quick_${lIndex}`"
              class="quick_access_main_item"
              @click="handleSkip(link)"
            >
              <div class="quick_access_main_item_main">
                <img
                  class="quick_access_main_item_m_icon"
                  :src="link.iconUrl"
                  alt=""
                />
                <div class="quick_access_main_item_m_label">
                  <span> {{ showQuickItem(link) }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-dropdown-menu>
      </el-dropdown>
      <el-tooltip :content="$t('m.m470')" style="margin-right: 20px">
        <div class="cicrl">
          <img src="@/assets/image/icon/icon_qr.png" @click="openModal" />
        </div>
      </el-tooltip>
      <el-dropdown @command="dropdownCommand" placement="bottom-start">
        <div class="n_r_name">
          <span class="el-dropdown-link">
            {{ userInfo.name }}
          </span>

          <div class="n_r_icon">
            <img
              :src="
                userInfo.avatarUrl
                  ? userInfo.avatarUrl
                  : require('@/assets/image/layout/psn_default_icon.png')
              "
              alt=""
            />
          </div>
        </div>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="exit">
            <span>{{ $t("m.navBar.d1") }}</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>

    <el-dialog
      :title="$t('m.m471')"
      :visible.sync="windowLog"
      width="300px"
      center
    >
      <div style="text-align: center">
        <vue-qr :text="qrCodeValue" :margin="0"></vue-qr>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { removeToken, setUserInfo } from '@/utils/auth';
import { getUserInfo, getArLoginQrCode, logout } from '@/api/login';
import { getQuickList, getApplicationCode } from '@/api/user';
import vueQr from 'vue-qr';

export default {
  name: 'NavBarView',
  data() {
    return {
      userInfo: {},
      windowLog: false,
      qrCodeValue: '',
      quickEnters: [],
      locale: 'zh-CN'
    };
  },
  components: {
    vueQr
  },
  methods: {
    openModal: async function () {
      this.windowLog = true;
      const res = await getArLoginQrCode();
      if (res.code === 200) {
        this.qrCodeValue = res.data;
      }
    },
    changeMenuStatus: function () {
      this.$store.commit(
        'sidebar/SET_MENUSTATUS',
        !this.$store.getters.menuStatus
      );
    },
    dropdownCommand: function (command) {
      const that = this;
      if (command == 'exit') {
        this.$confirm(this.$t('m.m272'), this.$t('m.m30'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(async () => {
            removeToken();
            that.$router.push({
              name: 'Login'
            });
          })
          .catch(() => {});
      }
    },
    handleInitQuitList: async function () {
      const res = await getQuickList();
      if (res.code === 200) {
        this.quickEnters = res.data;
      }
    },
    showQuickItem: function (data) {
      const nameObj = JSON.parse(data.entryName);
      return nameObj[this.locale];
    },
    handleSkip: async function (data) {
      if (data.isOwnApp === 0) {
        window.open(data.entryUri, '_blank');
      } else {
        const res = await getApplicationCode({
          client_id: data.appId,
          redirect_uri: data.entryUri,
          scope: 'snsapi_base'
        });
        if (res.code !== 200 && res.code !== 401) {
          if (res.code === 20408) {
            return false;
          }
          this.$message.error(res.msg);
          return false;
        }
        window.open(`${data.entryUri}?code=${res.data.code}`, '_blank');
        return true;
      }
      return false;
    },
    getInfo: async function () {
      const res = await getUserInfo();
      if (res.code === 200) {
        this.userInfo = res.data;
        setUserInfo(res.data);
        // 同时更新 store 中的用户信息，使菜单能够响应式更新
        this.$store.dispatch('user/updateUserInfo', res.data);
      }
    }
  },
  mounted() {
    this.getInfo();
  }
};
</script>

<style scoped="scoped" lang="scss">
.navbar {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  .n_left {
    display: flex;
    align-items: center;

    span {
      font-size: 1.25rem;
      color: #1f2329;
    }

    .menu-title {
      margin-left: 1.25rem;
      height: 4.0625rem;
      box-sizing: border-box;
      margin-right: 1.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgb(255, 255, 255);
      flex-shrink: 0;

      span {
        font-size: 1.875rem;
        color: #000000;
        font-weight: bolder;
      }
    }
  }

  .n_right {
    flex-shrink: 0;
    min-width: 300px;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;

    .n_r_icon {
      width: 1.5rem;
      height: 1.5rem;
      margin-right: 2.625rem;

      img {
        border-radius: 50%;
        width: 100%;
        height: 100%;
      }
    }

    .n_r_name {
      font-size: 0.875rem;
      color: rgba(0, 0, 0, 0.65);
      padding-right: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      .n_r_icon{
        margin-left: 10px;
      }
    }
  }
}

.cicrl {
  width: 36px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid #dcdfe6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  img {
    width: 16px;
    height: 16px;
  }
}

.cicrl:hover {
  background-color: #ecf5ff;
  border-color: rgb(198, 226, 255);
}

.quick_access_main {
  width: 245px;
  border-radius: 6px;
  margin: 0;
  overflow-y: auto;
  overflow-y: overlay;
  padding: 10px 10px 5px;
  scrollbar-width: thin;

  .quick_access_main_item {
    box-sizing: border-box;
    padding: 12px 2px;
    width: 108px;
    display: inline-grid;
    cursor: pointer;
    margin-bottom: 5px;

    .quick_access_main_item_main {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .quick_access_main_item_m_icon {
        flex-shrink: 0;
        height: 40px;
        margin-bottom: 4px;
        width: 40px;
      }

      .quick_access_main_item_m_label {
        span {
          display: inline-block;
          font-size: 14px;
          height: 22px;
          line-height: 22px;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
    }

    &:hover {
      background-color: #f2f3f5;
    }
  }
}

.navbar-icon {
  width: 16px;
  height: 16px;
}
</style>
