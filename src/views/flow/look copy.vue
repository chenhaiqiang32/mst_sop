<template>
  <div class="flow-container">
    <div class="flow-top">
      <el-row>
        <!--顶部工具菜单-->
        <el-col :span="24">
          <div class="ef-tooltar">
            <div class="ef-tooltar-l">
              <!-- 图标 -->
              <div class="sop-ico-main" v-if="$store.getters.flow.flowData">
                <img :src="$store.getters.flow.flowData.iconUrl" />
              </div>
              <!-- 名称 -->
              <span v-if="$store.getters.flow.flowData">{{
          $store.getters.flow.flowData.sopName
        }}</span>
            </div>
            <div class="ef-tooltar-m">

            </div>
            <div class="ef-tooltar-r">
              <div class="ef-tooltar-rl">
                <!-- 权限 -->
                <template v-for="(item, index) in permissionList">
                  <div class="ef-tooltar-rli" :key="`permission_item_${index}`" v-if="index <=
          (permissionList.length > 4 ? 3 : permissionList.length)
          ">
                    <el-tooltip class="tree-node-mr" effect="dark" :content="showPermissionUserLabel(item)"
                      placement="top">
                      <img :src="showIcon(item)" alt="" />
                    </el-tooltip>
                    <div class="ef-tooltar-rl-fix" :class="`bg-color-${(index % 4) + 1}`"></div>
                  </div>
                </template>
                <el-popover placement="bottom" width="200" trigger="hover" v-if="permissionList.length > 3">
                  <div class="permission-main">
                    <div class="permission-m-i" v-for="(item, index) in permissionList"
                      :key="`permission_m_i_${index}`">
                      <div class="permission-m-il">
                        <img :src="showIcon(item)" alt="" />
                        <div class="permission-m-il-fix" :class="`bg-color-${(index % 4) + 1}`"></div>
                      </div>
                      <div class="permission-m-im">
                        <div class="permission-m-imt">
                          <span>{{ item.relationName }} </span>
                        </div>
                        <div class="permission-m-imb">
                          <span>{{
          showUserPermission(item.permissionType)
        }}</span>
                        </div>
                      </div>
                      <div class="permission-m-ir">
                        <span></span>
                      </div>
                    </div>
                  </div>
                  <div class="ef-tooltar-rli more" slot="reference">
                    <i class="el-icon-more"></i>
                  </div>
                </el-popover>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="flow-main" v-if="initData">
      <flow-panel ref="logicFlowLookRef" :initData="initData"></flow-panel>
    </div>
  </div>
</template>

<script>
import FlowPanel from '@/components/logicflow/look'
export default {
  name: 'FlowAddView',
  components: {
    FlowPanel
  },
  data() {
    return {
      editVisible: false,
      flowFormData: {},
      propsParams: null,
      permissionList: [],
      initData: null
    }
  },
  created() { },
  async mounted() {
    if (this.$route.query.type == 'sop_record') {
      this.handleClearInterval()
      await this.handleGetRecordDetail()
      this.handleIntervalGetRecordDetail()
    } else if (this.$route.query.type == 'sop_record_task') {
      this.handleClearInterval()
      await this.handleGetTaskRecordDetail()
      this.handleIntervalGetTaskRecordDetail()
    } else if (this.$route.query.type == 'sop_look') {
      await this.handleGetSopDetail()
    }
    if (this.$route.query.type != 'sop_record_task') {
      this.handleGetPermissionList(this.$store.getters.flow.flowData.sopCode)
    }
  },
  methods: {
    handleIntervalGetRecordDetail: function () {
      this.intervalRecord = setInterval(() => {
        this.handleGetRecordDetail()
      }, 1000 * 3)
    },
    handleIntervalGetTaskRecordDetail: function () {
      this.intervalTaskRecord = setInterval(() => {
        this.handleGetTaskRecordDetail()
      }, 1000 * 3)
    },
    handleGetRecordDetail: async function () {
      if (!this.$route.query.recordId) {
        return false
      }
      const res = await this.$store.dispatch('flow/getFlowLookRecordViewData', {
        recordId: this.$route.query.recordId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      if (res.data.sopRecordStatus !== 0) {
        this.handleClearInterval()
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)
      this.initData = res.data.templateContent
      if (this.$refs.logicFlowLookRef) {
        this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)
      }
    },
    // 任务流程记录
    handleGetTaskRecordDetail: async function () {
      if (!this.$route.query.taskId) {
        return false
      }
      const res = await this.$store.dispatch('flow/getFlowLookTaskViewData', {
        taskId: this.$route.query.taskId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      if (res.data.sopRecordStatus !== 0) {
        this.handleClearInterval()
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)
      this.initData = res.data.templateContent
      if (this.$refs.logicFlowLookRef) {
        this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)
      }
    },
    // 获取SOP详情
    handleGetSopDetail: async function () {
      const res = await this.$store.dispatch('flow/getFlowDetail', {
        id: this.$route.query.id
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data)
      this.initData = res.data.templateContent
      if (this.$refs.logicFlowLookRef) {
        this.$refs.logicFlowLookRef.handleRenderFlowView(this.initData)
      }
    },
    showIcon: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require('@/assets/permission/dept.png')
      } else {
        return !row.iconUrl
          ? require('@/assets/image/layout/psn_default_icon.png')
          : row.iconUrl
      }
    },
    showPermissionUserLabel: function (row) {
      if (row.permissionType == -1) {
        return `${row.relationName} ${this.$t('m.m22')}`
      } else if (row.permissionType === 0) {
        return `${row.relationName} ${this.$t('m.m359')}`
      } else if (row.permissionType === 1) {
        return `${row.relationName} ${this.$t('m.m360')}`
      } else if (row.permissionType === 2) {
        return `${row.relationName} ${this.$t('m.m361')}`
      } else {
        return ''
      }
    },
    showUserPermission: function (permissionType) {
      if (permissionType == -1) {
        return this.$t('m.m22')
      } else if (permissionType === 0) {
        return this.$t('m.m359')
      } else if (permissionType === 1) {
        return this.$t('m.m360')
      } else if (permissionType === 2) {
        return this.$t('m.m361')
      }
    },
    handleGetPermissionList: async function (sopCode) {
      const res = await this.$store.dispatch('files/getSopPermissionList', {
        code: sopCode,
        queryName: null
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.permissionList = res.data
    },
    handleClearInterval: function () {
      if (this.intervalRecord) {
        clearInterval(this.intervalRecord)
      }
      if (this.intervalTaskRecord) {
        clearInterval(this.intervalTaskRecord)
      }
    }
  },
  beforeDestroy() {
    this.handleClearInterval()
  }
}
</script>

<style lang="scss" scoped>
.flow-container {
  width: 100%;
  height: 100%;

  .flow-top {
    height: 60px;
  }

  .flow-main {
    width: 100%;
    display: flex;
    height: calc(100% - 65px);
    margin-top: 1px;
    justify-content: space-between;
    overflow: hidden;

    .flow-main-l {
      flex-shrink: 0;
      width: 210px;
      height: 100%;
      overflow: hidden;
      overflow-y: scroll;
      border-right: 1px solid #dce3e8;
      box-sizing: content-box;
      -webkit-box-align: stretch;
      align-items: stretch;
      background: rgb(255, 255, 255);
      border-right: 1px solid rgb(219, 219, 219);
      z-index: 4;
    }

    .flow-main-m {
      width: calc(100% - 211px);
      height: calc(100% - 10px);
      overflow: scroll;
      overflow: overlay;
      margin: 0 1px;
    }

    .flow-main-r {
      flex-shrink: 0;
      width: 320px;
      height: 100%;
      box-shadow: rgb(219 219 219) -1px 0px 0px;
      z-index: 4;
      border-left: 1px solid #dce3e8;
      background-color: rgb(255, 255, 255);
      position: relative;

      .ef-node-form-showView {
        position: absolute;
        width: 640px;
        height: 360px;
        bottom: 0;
        z-index: 111;
        overflow: hidden;

        &.show {
          right: 320px;
          transform: scale(1);
          transition: all 0.5s;
        }

        &.hide {
          right: 0;
          transform: scale(0.5);
          transform-origin: right bottom;
          transition: all 0.5s;
        }

        .showViewVisible {
          width: 30px;
          height: 30px;
          cursor: pointer;
          background: rgba($color: #ffffff, $alpha: 0.1);
          position: absolute;
          top: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 666;

          img {
            flex-shrink: 0;
            width: 18px;
            height: 18px;
          }
        }
      }
    }
  }

  .panel-c-fixed {
    height: 50px;
    position: absolute;
    top: 4.25rem;
    display: flex;
    align-items: center;
    z-index: 999;

    &.showForm {
      right: 325px;
    }

    &.hideForm {
      right: 5px;
    }
  }

  .ef-tooltar-l {

    .sop-ico-main {
      cursor: pointer;
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      position: relative;
      margin-right: 20px;

      .sop-ico-m-upload {
        width: 100% !important;
        height: 100% !important;
      }

      img {
        width: 36px;
        height: 36px;
        border-radius: 8px;
      }

      .sop-ico-m-f {
        position: absolute;
        bottom: 1px;
        right: 3px;

        i {
          font-size: 12px;
          color: #ffffff;
        }
      }
    }

  }

  .ef-tooltar-m {
    display: flex;
    align-items: center;
    justify-content: center;

    .sop-name-input {
      max-width: 200px;
    }
  }

  .ef-tooltar-rl {
    display: flex;
    align-items: center;

    .ef-tooltar-rli {
      flex-shrink: 0;
      width: 1.875rem;
      height: 1.875rem;
      position: relative;
      margin: 0 0.25rem;
      cursor: pointer;

      img {
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }

      .ef-tooltar-rl-fix {
        position: absolute;
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        border: 0.125rem solid #ffffff;
        bottom: -0.1875rem;
        right: -0.1875rem;
      }

      &.more {
        background-color: #f2f8ff;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;

        i {
          font-size: 0.75rem;
          color: #2883fb;
        }
      }
    }
  }

  .ef-tooltar-line {
    margin: 0 15px;
    flex-shrink: 0;
    height: 70%;
    width: 1px;
    background-color: #C6C6C6;
  }

  $colors: #2883fb, #fb8128, #fb2828, #31d109, #a909d1, #e8a700;

  @for $i from 1 through length($colors) {
    $color: nth($colors, $i);

    .bg-color-#{$i} {
      background-color: $color;
    }
  }
}
</style>
