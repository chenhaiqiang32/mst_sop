<template>
  <div class="record-content">
    <div class="navbar">
      <div class="navbar_l">
        <span>{{ $store.getters.layout.rightPlaneTitle }}</span>
      </div>
      <div class="navbar_r">
        <nav-bar></nav-bar>
      </div>
    </div>
    <div class="desc">
      <div class="desc-l">
        <div class="tab-main">
          <div
            class="tab-main-i"
            v-for="(item, index) in tabListType"
            :key="`tab_${index}`"
            :class="tabActive == item.value ? 'active' : ''"
            @click="handleTabActive(item)"
          >
            <span>{{ item.label }}</span>
          </div>
        </div>
      </div>
      <div class="desc-r">
        <div class="desc-item">
          <!-- placeholder="作业名称" -->
          <el-input
            v-model="searchOptions.sopName"
            :placeholder="$t('m.m85')"
            @input="handelSearchSopRecord"
            clearable
          ></el-input>
        </div>
        <div class="desc-item">
          <!-- placeholder="执行人" -->
          <el-input
            v-model="searchOptions.operatorName"
            :placeholder="$t('m.m88')"
            @input="handelSearchSopRecord"
            clearable
          ></el-input>
        </div>
        <div class="desc-item" v-if="tabActive != 0">
          <!-- start-placeholder="开始日期"
            end-placeholder="结束日期" -->
          <el-date-picker
            v-model="searchOptions.rangeDate"
            type="daterange"
            range-separator="~"
            :start-placeholder="$t('m.m82')"
            :end-placeholder="$t('m.m83')"
            value-format="yyyy-MM-dd"
            @change="handelSearchSopRecord"
            clearable
          >
          </el-date-picker>
        </div>
        <div class="desc-item">
          <!-- placeholder="状态" -->
          <el-select
            size="small"
            v-model="searchOptions.status"
            :placeholder="$t('m.m84')"
            clearable
            @change="handelSearchSopRecord"
          >
            <el-option
              v-for="item in sopStatusList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
      </div>
    </div>
    <div class="main">
      <div class="m-table">
        <el-table
          ref="recordTable"
          style="width: 100%"
          :data="sopRecordListData.data"
          height="calc(100% - 4.0625rem)"
        >
          <!-- label="作业名称" -->
          <el-table-column prop="sopName" :label="$t('m.m85')" min-width="200">
          </el-table-column>
          <!-- label="开始时间" -->
          <el-table-column
            prop="startTime"
            :label="$t('m.m86')"
            min-width="200"
          >
          </el-table-column>
          <!-- label="结束时间" -->
          <el-table-column prop="endTime" width="180" :label="$t('m.m87')">
          </el-table-column>
          <!-- label="执行人" -->
          <el-table-column prop="operatorName" width="180" :label="$t('m.m88')">
          </el-table-column>
          <!-- label="执行结果" -->
          <el-table-column prop="statusStr" width="200" :label="$t('m.m89')">
          </el-table-column>
          <!-- label="耗时" -->
          <el-table-column prop="elapsedTime" width="180" :label="$t('m.m90')">
          </el-table-column>
          <!-- label="操作" -->
          <el-table-column width="180" :label="$t('m.m91')" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="handleCheckDetail(scope.row)">
                <!-- 查看详情 -->
                {{ $t('m.m92') }}
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="t-pagination row">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="searchOptions.pageNum"
            :page-size="searchOptions.pageSize"
            layout="prev, pager, next"
            :total="sopRecordListData.total"
          >
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { NavBar } from '@/views/Layout/components'
import { getToken } from '@/utils/auth'
export default {
  name: 'myOperation',
  components: { NavBar },
  data() {
    return {
      tabActive: 0,
      tabListType: [
        {
          value: 0,
          // label: '今日任务'
          label: this.$t('m.m322')
        },
        {
          value: 1,
          // label: '历史'
          label: this.$t('m.m94')
        }
      ],
      searchOptions: {
        pageNum: 1,
        pageSize: 20,
        tabType: '0',
        operatorName: '',
        sopName: '',
        status: '',
        rangeDate: ''
      },
      sopStatusList: [
        {
          value: '0',
          // label: '执行中'
          label: this.$t('m.m95')
        },
        {
          value: '1',
          // label: '已完成'
          label: this.$t('m.m96')
        },
        {
          value: '9',
          // label: '已取消'
          label: this.$t('m.m97')
        }
      ],
      sopRecordListData: {
        data: [],
        total: 0
      }
    }
  },
  computed: {},
  mounted() {
    this.handleInit()
  },
  methods: {
    handleInit: async function () {
      this.handelSearchSopRecord()
    },
    handleTabActive: function (record) {
      this.tabActive = record.value
      this.$set(this.searchOptions, 'rangeDate', '')
      this.handelSearchSopRecord()
    },
    handelSearchSopRecord: function () {
      this.$set(this.searchOptions, 'pageNum', 1)
      this.handleGetSopRecordList()
    },
    handleGetSopRecordList: async function () {
      let startDate
      let endDate
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0]
        endDate = this.searchOptions.rangeDate[1]
      }
      const res = await this.$store.dispatch('record/getRecordFlowList', {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        planId: this.searchOptions.planId,
        operatorName: this.searchOptions.operatorName,
        sopName: this.searchOptions.sopName,
        tabType: this.tabActive,
        status: this.searchOptions.status,
        startDate,
        endDate
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.sopRecordListData = res.data
    },
    handleSizeChange: function (pageSize) {
      this.$set(this.searchOptions, 'pageNum', 1)
      this.$set(this.searchOptions, 'pageSize', pageSize)
      this.handleGetSopRecordList()
    },
    handleCurrentChange: function (pageNum) {
      this.$set(this.searchOptions, 'pageNum', pageNum)
      this.handleGetSopRecordList()
    },
    handleCheckDetail: function (record) {
      const noTypeToken = localStorage.getItem('token')
      console.log('noTypeToken', noTypeToken)
      const routeUrl = this.$router.resolve({
        path: '/SopRecord',
        query: {
          recordId: record.recordId,
          token: noTypeToken
        }
      })
      window.open(routeUrl.href, '_blank')
    }
  }
}
</script>
<style lang="scss" scoped>
.record-content {
  width: 100%;
  height: 100%;
  .navbar {
    width: 100%;
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .navbar_l {
      flex-shrink: 0;
      width: calc(50% - 2.5rem);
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
    flex: 1;
    position: relative;
    .m-table {
      box-shadow: 0 0.0625rem 0.0625rem rgb(0 0 0 / 5%),
        0 0.125rem 0.375rem 0 rgb(0 0 0 / 5%);
      border-radius: 0.25rem;
      height: calc(100% - 1.5rem);
      width: calc(100% - 5rem);
      background: #fff;
      position: absolute;
    }
  }
}
</style>
