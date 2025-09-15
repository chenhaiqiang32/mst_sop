<template>
  <div class="sidebar wsl-scroll">
    <div class="menu-content">
      <template v-for="item in filteredMenus">
        <div class="menu-item" :class="defaultKey == item.meta.key ? 'active' : ''" v-if="item.meta.isMenu"
          :key="item.meta.key" @click="skipPage(item)">
          <div class="menu-i-i">
            <i v-if="defaultKey == item.meta.key" :class="item.meta.activeIcon" alt="" />
            <i v-else :class="item.meta.icon" alt="" />
          </div>
          <div class="menu-i-l">
            <span>{{ $t(item.meta.sign) }}</span>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import { isWujie } from '@/utils/wujie';
import { getUserInfo } from '@/utils/auth';

export default {
  name: 'SideBar',
  data() {
    return {
      isWujie: isWujie(),
      defaultKey: this.$store.getters.common.currentKey
        ? this.$store.getters.common.currentKey
        : '1'
    }
  },
  computed: {
    // 获取过滤后的菜单
    filteredMenus() {
      const userInfoStr = getUserInfo();
      const userInfo = userInfoStr ? JSON.parse(userInfoStr) : null;
      return this.$store.getters['sideBar/filteredMenus'](userInfo);
    }
  },
  watch: {
    '$store.getters.common.currentKey': function () {
      this.defaultKey = this.$store.getters.common.currentKey
    }
  },
  created() { },
  components: {},
  mounted() {
    this.getMenusData()
  },
  methods: {
    showTitle: function (text) {
      if (text && text.length > 2) {
        return text.substring(0, 2)
      }
      return text
    },
    getMenusData: function () {
      this.getInitData()
    },
    getInitData: function () {
      this.defaultKey = this.$store.getters.common.currentKey
    },
    skipPage: function (item) {
      const page = item.path
      if (page == '/FlowAdd') {
        const _this = this
        this.$store.dispatch('flow/addFlow', {}).then((res) => {
          if (res.code == 200) {
            const routeUrl = this.$router.resolve({
              path: page,
              query: {
                type: 'sop_add',
                id: res.data.sopId
              }
            })
            if (_this.isWujie) {
              this.$router.push({
                path: page,
                query: {
                  type: 'sop_add',
                  id: res.data.sopId
                }
              })
            } else {
              window.open(routeUrl.href, '_self')
            }
          } else {
            this.$message.error(res.msg)
          }
        })
      } else {
        this.$router.push({
          path: page
        })
        switch (page) {
          case '/Flow':
            this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m4'))
            break
          case '/DynamicState':
            this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m170'))
            break
          case '/Task':
            this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m98'))
            this.$store.commit('task/SET_TYPEACTIVE', 0)
            break
          case '/Operation':
            this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m64'))
            this.$store.commit('sop/SET_TYPEACTIVE', 0)
            break
          case '/Audit':
            this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m491'))
            break
          default:
            this.$store.commit(
              'layout/SET_RIGHTPLANETITLE',
              this.$t(item.meta.sign)
            )
            break
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped="scoped">
.sidebar {
  width: 100%;
  height: 100%;

  .menu-content {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    .menu-item {
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      -webkit-box-align: center;
      align-items: center;
      -webkit-box-pack: center;
      justify-content: center;
      height: 4.125rem;
      width: 4rem;
      border-radius: 0.25rem;
      cursor: pointer;

      .menu-i-i {
        flex-shrink: 0;
        width: 1.875rem;
        height: 1.875rem;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;

        i {
          font-size: 1.25rem;
        }
      }

      .menu-i-l {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        margin-top: 0.25rem;
        text-align: center;

        span {
          font-size: 0.75rem;
          color: rgb(31, 41, 46);
        }
      }

      &:hover {
        background-color: rgb(243, 244, 245);
      }

      &.active {
        background-color: rgba(255, 140, 0, 0.1);

        .menu-i-i {
          i {
            color: rgb(255, 140, 0);
          }
        }

        .menu-i-l {
          span {
            color: rgb(255, 140, 0);
          }
        }
      }
    }
  }
}
</style>
