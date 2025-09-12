<template>
  <div class="dynamic-content">
    <div class="flow-main">
      <div class="flow-left">
        <!-- 企业角色 -->
        <template
          v-if="
            $store.getters.user.userInfo.roleId == 1 ||
            $store.getters.user.userInfo.roleId == 2
          "
        >
          <div
            class="flow-l-i"
            :class="typeActive == 0 ? 'active' : ''"
            @click="handleSelectType('0')"
          >
            <div class="flow-l-ii">
              <i class="el-icon-office-building"></i>
            </div>
            <div class="flow-l-il">
              <span>{{ $t('m.m169') }}</span>
            </div>
          </div>
        </template>
        <!-- 个人 -->
        <template>
          <div
            class="flow-l-i"
            :class="typeActive == 1 ? 'active' : ''"
            @click="handleSelectType('1')"
          >
            <div class="flow-l-ii">
              <i class="el-icon-money"></i>
            </div>
            <div class="flow-l-il">
              <span>{{ $t('m.m170') }}</span>
            </div>
          </div>
        </template>
      </div>
      <div class="flow-right">
        <div class="flow-r-main wsl-hide-scroll" v-if="flowListData && flowListData.length > 0">
          <el-timeline>
            <el-timeline-item
              v-for="(item, index) in flowListData"
              :timestamp="item.createdTime"
              color="#2287f9"
              placement="top"
              :key="`timeline_${index}`"
            >
              <div class="flow-r-mmi">
                <div class="flow-r-mmim">
                  <div class="flow-r-mmim-i">
                    <img
                      :src="
                        item.iconUrl
                          ? item.iconUrl
                          : require('@/assets/flow/flow_default_icon.png')
                      "
                      alt=""
                    />
                  </div>
                  <div class="flow-r-mmim-l">
                    {{ item.sopName }}
                  </div>
                  <div class="flow-r-mmim-b">
                    {{ item.operatorName }} {{ item.operatorType }}
                  </div>
                </div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
        <div class="no-data" v-else>
          <no-data></no-data>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { NavBar, SideBar, RightPanel } from '@/views/Layout/components'
import NoData from '@/components/noData'
export default {
  name: 'DynamicStateView',
  components: {
    NavBar,
    NoData
  },
  data() {
    return {
      searchParams: {
        pageNum: 1,
        pageSize: 20
      },
      typeActive: '1',
      flowListData: []
    }
  },
  created() {},
  mounted() {
    this.handleCheckFlowList()
  },
  methods: {
    // 选择类型
    handleSelectType: function (type) {
      this.typeActive = type
      if (type == 0) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m169'))
      } else if (type == 1) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m170'))
      }
      this.flowListData = []
      this.handleCheckFlowList()
    },
    // 获取流程数据集
    handleCheckFlowList: async function () {
      const res = await this.$store.dispatch('state/getDynamicState', {
        pageNum: this.searchParams.pageNum,
        pageSize: this.searchParams.pageSize,
        menuType: this.typeActive
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.flowListData = res.data.data
    }
  },
  beforeDestroy() {}
}
</script>

<style lang="scss" scoped>
.dynamic-content {
  width: 100%;
  height: 100%;
  .n-top {
    width: calc(100% - 2.5rem);
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0 0 2.5rem;
    .n-t-l {
      flex-shrink: 0;
      width: 16.875rem;
      span {
        font-size: 1.25rem;
        color: #1f2329;
      }
    }
    .n-t-m {
      width: 100%;
      span {
        font-size: 1.125rem;
        color: #1f2329;
      }
    }
  }
  .flow-main {
    display: flex;
     justify-content: space-between;
    width: calc(100% - 2.5rem);
    height: calc(100% - 4.0625rem);
    padding-left: 2.5rem;
    padding-top: 2rem;

    .flow-left {
      flex-shrink: 0;
      width: 16.25rem;
      display: flex;
      flex-direction: column;
      height: calc(100% - 1.5625rem);
      overflow-y: auto;
      min-height: 10.625rem;

      .flow-l-i {
        padding: 0  0.625rem 0 1.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 2.25rem !important;
        border-radius: 0.3125rem !important;
        margin-bottom: 0.125rem;
        cursor: pointer;
        .flow-l-ii {
          margin-right: 0.625rem;
          i {
            color: rgb(82, 94, 113);
          }
        }
        .flow-l-il {
          width: 100%;
          overflow: hidden;
          span {
            font-size: 0.875rem;
            color: rgb(82, 94, 113);
          }
        }
        &.active {
          background-color: rgb(223, 230, 248);
          .flow-l-ii {
            i {
              color: rgb(41, 141, 248);
            }
          }
          .flow-l-il {
            span {
              color: rgb(41, 141, 248);
            }
          }
        }
      }
    }
    .flow-right {
      width: 100%;
      height: 100%;
      background-color: rgb(247, 247, 249);
      .flow-r-main {
        height: 100%;
        width: calc(100% - 5rem);
        padding: 0 2.5rem;
        overflow: hidden;
        overflow-y: scroll;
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
              img {
                flex-shrink: 0;
                width: 2.5rem;
                height: 2.5rem;
              }
              .dialog-menu {
                width: 100%;
                height: 100%;
                position: absolute;
                top: 0;
                left: 0;
                background: rgb(226, 229, 231);
                display: flex;
                border-radius: 0.5rem;
                justify-content: space-between;
                .dialog-menu-i {
                  width: 50%;
                  height: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  i {
                    font-size: 1.25rem;
                  }
                  &:hover {
                    background: rgb(215, 216, 217);
                  }
                  &:first-child {
                    border-radius: 0.5rem 0 0 0.5rem;
                  }
                  &:last-child {
                    border-radius: 0 0.5rem 0.5rem 0;
                  }
                }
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
              margin: 0.3125rem 0;
            }
            .flow-r-mmim-b {
              flex-shrink: 0;
              width: 100%;
              overflow: hidden;
              text-align: center;
              white-space: nowrap;
              text-overflow: ellipsis;
              -o-text-overflow: ellipsis;
              color: rgb(141, 158, 167);
              font-size: 0.75rem;
            }
          }
        }
      }
      .no-data {
        @extend .flow-r-main;
      }
    }
  }
}
</style>
