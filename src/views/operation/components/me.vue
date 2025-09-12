<template>
  <div class="my-operation-content">
    <div class="navbar">
      <div class="navbar_l">
        <span>{{ $store.getters.layout.rightPlaneTitle }}</span>
      </div>
      <div class="navbar_r">
        <nav-bar></nav-bar>
      </div>
    </div>
    <div class="main">
      <!-- 组 -->
      <template v-if="groupList && groupList.length > 0">
        <div
          class="main-i"
          v-for="(item, index) in groupList"
          :key="`group_${index}`"
        >
          <div class="main-i-t">
            <span>{{ item.teamName }}</span>
          </div>
          <div class="flow-r-mm" v-if="item.sops && item.sops.length > 0">
            <div
              class="flow-r-mmi"
              v-for="(sItem, sIndex) in item.sops"
              :key="`flow_${sIndex}`"
              @click="handleLookFlow(sItem)"
            >
              <div class="flow-r-mmim">
                <div class="flow-r-mmim-i">
                  <img
                    :src="
                      sItem.iconUrl
                        ? sItem.iconUrl
                        : require('@/assets/flow/flow_default_icon.png')
                    "
                    alt=""
                  />
                </div>
                <div class="flow-r-mmim-l">
                  {{ sItem.sopName }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import { NavBar } from '@/views/Layout/components'
import moment from 'moment'
export default {
  name: 'mySop',
  components: { NavBar },
  data() {
    return {
      groupList: []
    }
  },
  computed: {},
  mounted() {
    this.handleGetGroup()
  },
  methods: {
    // 获取分组
    handleGetGroup: async function () {
      const res = await this.$store.dispatch('sop/getMyGroupList')
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.groupList = res.data
    },
    handleLookFlow: async function (content) {
      if (!content.sopId) {
        return false
      }
      const res = await this.$store.dispatch('flow/getFlowDetail', {
        id: content.sopId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)
      window.open('#/FlowLook', '_blank')
    }
  }
}
</script>
<style lang="scss" scoped>
.my-operation-content {
  width: 100%;
  height: 100%;
  .navbar {
    width: 100%;
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .navbar_l {
      margin-left: 2.5rem;
      span {
        font-size: 1.125rem;
        color: rgb(31, 41, 46);
      }
    }
  }
  .main {
    width: calc(100% - 5rem) !important;
    height: calc(100% - 1.5rem - 4.0625rem - 4.0625rem);
    padding: 0.75rem 2.5rem;
    overflow: hidden;
    overflow-y: scroll;
    .main-i {
      width: 100%;
      .main-i-t {
        width: 100%;
        height: 3.75rem;
        display: flex;
        align-items: center;
      }
      .flow-r-mm {
        width: 100%;
        height: calc(100% - 2.5rem - 1.25rem);
        overflow: hidden;
        overflow-y: scroll;
        display: flex;
        align-content: flex-start;
        flex-wrap: wrap;
        padding: 0.625rem 0;
        .flow-r-mmi {
          flex-shrink: 0;
          width: 10.625rem;
          height: 10.5rem;
          .flow-r-mmim {
            width: 8.75rem;
            height: 100%;
            cursor: pointer;

            .flow-r-mmim-i {
              flex-shrink: 0;
              width: 100%;
              height: 6.25rem;
              background-color: rgb(255, 255, 255);
              box-shadow: rgb(0 0 0 / 8%) 0px 2px 4px 0px;
              margin-bottom: 0.3125rem;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 0.5rem;
              position: relative;
              &:hover {
                background: rgb(215, 216, 217);
              }
              img {
                flex-shrink: 0;
                width: 2.5rem;
                height: 2.5rem;
              }
            }
            .flow-r-mmim-l {
              flex-shrink: 0;
              width: 100%;
              overflow: hidden;
              text-align: center;
              white-space: nowrap;
              text-overflow: ellipsis;
              -o-text-overflow: ellipsis;
              color: rgb(31, 41, 46);
              font-size: 0.8125rem;
            }
          }
        }
      }
    }
  }
}
</style>
