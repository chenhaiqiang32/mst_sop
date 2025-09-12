<template>
  <div class="plan-content">
    <div class="navbar">
      <div class="navbar_l">
        <span>{{ $store.getters.layout.rightPlaneTitle }}</span>
      </div>
      <div class="navbar_r">
        <nav-bar></nav-bar>
      </div>
    </div>
    <template v-if="!drawerVisible">
      <div class="desc">
        <div class="desc-l"></div>
        <div class="desc-r">
          <div class="desc-item">
            <el-select
              filterable
              v-model="searchOptions.activeStatus"
              @change="handelSearchGroup"
              clearable
            >
              <el-option
                v-for="(item, index) in activeStatusList"
                :key="`active_status_${index}`"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </div>
          <div class="desc-item">
            <!-- placeholder="工作组名称" -->
            <el-input
              v-model="searchOptions.teamName"
              :placeholder="$t('m.m67')"
              @input="handelSearchGroup"
              clearable
            ></el-input>
          </div>
          <div class="desc-item">
            <el-button type="primary" @click="handleAddGroup">
              <!-- 新增工作组 -->
              {{ $t('m.m68') }}
            </el-button>
          </div>
        </div>
      </div>
      <div class="main">
        <div class="main-mid">
          <div
            class="main-item"
            v-for="(item, index) in groupListData.data"
            :key="`plan_${index}`"
          >
            <group-item
              @handleGroupAe="handleGroupItemAe"
              :groupItem="item"
            ></group-item>
          </div>
        </div>
      </div>

      <div class="bot">
        <div class="t-pagination row" v-if="groupListData.total > 0">
          <el-pagination
            @current-change="handleCurrentChange"
            :current-page.sync="searchOptions.pageNum"
            :page-size="searchOptions.pageSize"
            layout="prev, pager, next"
            :total="groupListData.total"
          >
          </el-pagination>
        </div>
      </div>
    </template>
    <!-- 组详情维护 -->
    <template v-if="drawerVisible">
      <group-detail
        :groupAePropParams="groupAePropParams"
        @handleDrawerClose="handleDrawerClose"
      ></group-detail>
    </template>
  </div>
</template>
<script>
import { NavBar } from '@/views/Layout/components'
import groupItem from './groupItem.vue'
import groupDetail from '@/views/sop/index.vue'
export default {
  name: 'TaskPlan',
  components: {
    NavBar,
    groupItem,
    groupDetail
  },
  data() {
    return {
      searchOptions: {
        pageNum: 1,
        pageSize: 9,
        activeStatus: '',
        teamName: ''
      },
      activeStatusList: [
        {
          // label: '全部',
          label: this.$t('m.m69'),
          value: ''
        },
        {
          // label: '启用中',
          label: this.$t('m.m70'),
          value: '1'
        },
        {
          // label: '禁用中',
          label: this.$t('m.m71'),
          value: '0'
        }
      ],
      groupListData: {
        total: 0,
        data: []
      },
      // 组维护
      drawerVisible: false,
      groupAePropParams: {}
    }
  },
  mounted() {
    this.handelSearchGroup()
  },
  methods: {
    handelSearchGroup: function () {
      this.$set(this.searchOptions, 'pageNum', 1)
      this.handleGetGroupList()
    },
    handleGetGroupList: async function () {
      const res = await this.$store.dispatch('sop/getGroupList', {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        activeStatus: this.searchOptions.activeStatus,
        teamName: this.searchOptions.teamName
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.groupListData = res.data
    },
    // 新增工作组
    handleAddGroup: function () {
      this.drawerVisible = true
    },
    // 编辑
    handleGroupItemAe: function (record) {
      this.drawerVisible = true
      this.groupAePropParams = record
    },
    // 工作组Drawer关闭
    handleDrawerClose: function () {
      this.drawerVisible = false
      this.groupAePropParams = {}
      this.handleGetGroupList()
    },
    handleCurrentChange: function (pageNum) {
      this.$set(this.searchOptions, 'pageNum', pageNum)
      this.handleGetGroupList()
    }
  }
}
</script>
<style lang="scss" scoped>
.plan-content {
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
    width: calc(100% - 5rem);
    padding: 0.75rem 2.5rem;
    height: calc(100% - 4.0625rem - 1.5rem - 9.6875rem);
    overflow: hidden;
    overflow-y: scroll;
    .main-mid {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      .main-item {
        width: calc(100% / 3 - 1.5rem);
        min-width: 21.875rem;
        height: 12.5rem;
        margin: 0.75rem 1.5rem 0.75rem 0;
      }
    }
  }
  .bot {
    width: calc(100% - 5rem);
    padding: 0.75rem 2.5rem;
  }
}
</style>
