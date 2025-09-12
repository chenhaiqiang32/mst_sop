<template>
  <div class="plan-item-content">
    <div class="status" :class="showStatusClass(groupItem)">
      <span>{{ showStatus(groupItem) }}</span>
    </div>
    <div class="mid">
      <div class="title">
        <span>{{ groupItem.teamName }}</span>
      </div>
      <div class="mid-m">
        <div class="mid-m-l">
          <div class="mid-m-lt">
            <span>{{ groupItem.sopCount }}</span>
          </div>
          <div class="mid-m-lm">
            <span class="mid-m-lml">{{ $t('m.m72') }}</span>
            <span class="mid-m-lmr">({{ $t('m.m73') }})</span>
          </div>
        </div>
        <div class="mid-m-r">
          <div class="mid-m-ri">
            <i class="el-icon-picture-outline-round"></i>
            <span>{{ groupItem.permissions }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="bot">
      <div class="gridMenuMain">
        <div
          class="menu-item cursor"
          v-if="groupItem.activeStatus == 1"
          @click="handleForbidden(groupItem)"
        >
          <i class="el-icon-picture-outline-round"></i>
          <span>
            <!-- 禁用 -->
            {{ $t('m.m74') }}
          </span>
        </div>
        <div class="menu-item cursor" v-else @click="handleEnable(groupItem)">
          <i class="el-icon-picture-outline-round"></i>
          <span>
            <!-- 启用 -->
            {{ $t('m.m75') }}
          </span>
        </div>
        <!-- 中线 -->
        <div class="menu-line"></div>
        <div
          class="menu-item cursor"
          :class="groupItem.activeStatus != 1 ? '' : 'noActive'"
          @click="handleAE(groupItem)"
        >
          <i class="el-icon-picture-outline-round"></i>
          <span>
            <!-- 设计 -->
            {{ $t('m.m76') }}
          </span>
        </div>
        <div class="menu-line"></div>
        <div
          class="menu-item cursor"
          :class="groupItem.activeStatus != 1 ? '' : 'noActive'"
          @click="handleDel(groupItem)"
        >
          <i class="el-icon-picture-outline-round"></i>
          <span>
            <!-- 删除 -->
            {{ $t('m.m17') }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import moment from 'moment'
export default {
  name: 'groupItem',
  props: ['groupItem'],
  components: {},
  data() {
    return {}
  },
  mounted() {},
  methods: {
    showStatus: function (record) {
      let label
      if (record.activeStatus == 1) {
        // label = '启用中'
        label = this.$t('m.m70')
      } else {
        // label = '禁用中'
        label = this.$t('m.m71')
      }
      return label
    },
    showStatusClass: function (record) {
      let css
      if (record.activeStatus == 1) {
        css = 'active'
      } else {
        css = ''
      }
      return css
    },
    handleEnable: function (record) {
      const that = this
      this.$confirm(this.$t('m.m159'), this.$t('m.m180'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleSureUpdateStatus(record)
        })
        .catch(() => {})
    },
    handleForbidden: function (record) {
      const that = this
      this.$confirm(this.$t('m.m77'), this.$t('m.m180'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleSureUpdateStatus(record)
        })
        .catch(() => {})
    },
    handleSureUpdateStatus: async function (record) {
      const res = await this.$store.dispatch('sop/changeGroupStatus', {
        teamId: record.teamId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      if (record.activeStatus != 1) {
        this.$message.success(this.$t('m.m78'))
      } else {
        this.$message.success(this.$t('m.m79'))
      }
      this.$parent.handleGetGroupList()
    },
    handleAE: function (record) {
      if (record.activeStatus == 1) {
        return false
      }
      this.$emit('handleGroupAe', record)
    },
    handleDel: function (record) {
      if (record.activeStatus == 1) {
        return false
      }
      const that = this
      this.$confirm(this.$t('m.m80'), this.$t('m.m180'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleSureDel(record)
        })
        .catch(() => {})
    },
    handleSureDel: async function (record) {
      const res = await this.$store.dispatch('sop/delGroup', {
        teamId: record.teamId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m81'))
      this.$parent.handleGetGroupList()
    }
  }
}
</script>
<style lang="scss" scoped>
.plan-item-content {
  width: 100%;
  height: 100%;
  background: #ffffff;
  box-shadow: 0rem 0.125rem 0.25rem 0rem rgba(0, 0, 0, 0.08);
  border-radius: 0.5rem;
  position: relative;
  .status {
    width: 4.125rem;
    height: 1.875rem;
    box-shadow: 0rem 0.125rem 0.25rem 0rem rgba(0, 0, 0, 0.08);
    border-radius: 0.25rem 1.125rem 0.25rem 1.125rem;
    position: absolute;
    top: -0.5rem;
    right: 0;
    background: #ec4954;
    &.active {
      background: #22b571;
    }
    display: flex;
    align-items: center;
    justify-content: center;
    span {
      font-size: 0.875rem;
      color: #ffffff;
    }
  }
  .mid {
    width: calc(100% - 3rem);
    padding: 0.625rem 1.25rem;

    .top {
      display: flex;
      align-items: center;
      i {
        color: #7d8694;
      }
      span {
        margin-left: 0.1875rem;
        font-size: 0.8125rem;
        color: #7d8694;
      }
    }
    .title {
      display: flex;
      align-items: center;
      margin: 0.6875rem 0 0.5rem 0;
      span {
        font-size: 0.9375rem;
        font-weight: 500;
        color: #1f292e;
        overflow: hidden;
        word-break: break-all;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
      }
    }
    .mid-m {
      display: flex;
      justify-content: space-between;
      .mid-m-l {
        flex-shrink: 0;
        width: 4.5rem;
        height: 4.5rem;
        padding: 0.625rem;
        background: #f2f8ff;
        border-radius: 0.5rem;
        margin-right: 1.375rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        .mid-m-lt {
          span {
            font-size: 2.125rem;
            color: #298df8;
          }
        }
        .mid-m-lm {
          .mid-m-lml {
            font-size: 0.75rem;
            color: #7d8694;
          }
          .mid-m-lmr {
            font-size: 0.75rem;
            color: #298df8;
          }
        }
      }
      .mid-m-r {
        width: calc(100% - 4.5rem - 1.375rem - 1.25rem);
        .mid-m-ri {
          width: 100%;
          display: flex;
          margin-bottom: 0.5rem;
          i {
            font-size: 0.8125rem;
            margin-right: 10px;
            color: rgba(0, 0, 0, 0.65);
            padding: 0.1875rem 0 0;
          }
          span {
            font-size: 0.8125rem;
            font-weight: 400;
            color: #415058;
            overflow: hidden;
            word-break: break-all;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 4;
          }
        }
      }
    }
  }
  .bot {
    width: 100%;
    height: 2.5rem;
  }
}
</style>
