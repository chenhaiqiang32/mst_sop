<template>
  <div class="record-content">
    <div class="menu">
      <div size="16">
        <div size="16">
          <el-button type="primary" @click="handleRecord(1)">{{
          $t("m.m435")
        }}</el-button>
          <el-button type="primary" @click="handleRecord(0)">{{
          $t("m.m436")
        }}</el-button>
          <el-button type="primary" @click="handleERecord(1)">{{ $t("m.m437") }}</el-button>
        </div>
      </div>
    </div>

    <div class="main">
      <div class="desc">
        <div class="desc-l">
          <div class="tab-main">
            <div class="tab-main-i" v-for="(item, index) in tabListType" :key="`tab_${index}`"
              :class="tabActive == item.value ? 'active' : ''" @click="handleTabActive(item)">
              <span>{{ item.label }}</span>
            </div>
          </div>
        </div>
        <div class="desc-r">
          <!-- 站名 -->
          <div class="desc-item">
            <el-input v-model="searchOptions.locationName" :placeholder="$t('m.m442')" @input="handelSearchSopRecord"
              clearable></el-input>
          </div>
          <!-- 区/县 -->
          <div class="desc-item">
            <el-input v-model="searchOptions.district" :placeholder="$t('m.m443')" @input="handelSearchSopRecord"
              clearable></el-input>
          </div>

          <div class="desc-item">
            <!-- placeholder="作业名称" -->
            <el-input v-model="searchOptions.sopName" :placeholder="$t('m.m85')" @input="handelSearchSopRecord"
              clearable></el-input>
          </div>
          <div class="desc-item">
            <el-select size="small" v-model="searchOptions.sourceType" :placeholder="$t('m.m384')" clearable
              @change="handelSearchSopRecord">
              <el-option v-for="item in sopOriginList" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </div>
          <div class="desc-item">
            <!-- placeholder="执行人" -->
            <el-input v-model="searchOptions.operatorName" :placeholder="$t('m.m88')" @input="handelSearchSopRecord"
              clearable></el-input>
          </div>
          <div class="desc-item">
            <el-date-picker v-model="searchOptions.rangeDate" type="daterange" range-separator="~"
              :start-placeholder="$t('m.m82')" :end-placeholder="$t('m.m83')" value-format="yyyy-MM-dd"
              @change="handelSearchSopRecord" clearable>
            </el-date-picker>
          </div>
          <div class="desc-item">
            <!-- placeholder="状态" -->
            <el-select size="small" v-model="searchOptions.status" :placeholder="$t('m.m84')" clearable
              @change="handelSearchSopRecord">
              <el-option v-for="item in sopStatusList" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </div>
        </div>
      </div>
      <div class="main-mid">
        <div class="statistics">
          <el-card class="statistics-item" v-if="!searchOptions.status">
            <div class="statistics-item-top">{{ sopRecordStatistics.total }}</div>
            <div class="statistics-item-bot">
              <span>{{ $t("m.m438") }}</span>
            </div>
          </el-card>
          <el-card class="statistics-item" v-if="!searchOptions.status || searchOptions.status == 0">
            <div class="statistics-item-top">{{ sopRecordStatistics.executeNum }}</div>
            <div class="statistics-item-bot">
              <span>{{ $t("m.m439") }}</span>
            </div>
          </el-card>
          <el-card class="statistics-item" v-if="!searchOptions.status || searchOptions.status == 1">
            <div class="statistics-item-top">{{ sopRecordStatistics.finishedNum }}</div>
            <div class="statistics-item-bot">
              <span>{{ $t("m.m440") }}</span>
            </div>
          </el-card>
          <el-card class="statistics-item" v-if="!searchOptions.status || searchOptions.status == 9">
            <div class="statistics-item-top">{{ sopRecordStatistics.canceledNum }}</div>
            <div class="statistics-item-bot">
              <span>{{ $t("m.m441") }}</span>
            </div>
          </el-card>
        </div>
        <div class="m-table">
          <el-table ref="recordTable" style="width: 100%" :data="sopRecordListData.data" height="calc(100% - 4.0625rem)"
            @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"> </el-table-column>
            <!-- label="作业名称" -->
            <el-table-column prop="sopName" :label="$t('m.m85')" min-width="200">
            </el-table-column>
            <el-table-column :label="$t('m.m384')">
              <template slot-scope="scope">
                <span>{{
          scope.row.sourceType == 2 ? $t("m.sideBar.d4") : $t("m.m72")
        }}</span>
              </template>
            </el-table-column>
              <!-- label='站名' -->
              <el-table-column prop="locationName" :label="$t('m.m442')" min-width="200">
            </el-table-column>
            <!-- label='区县' -->
            <el-table-column prop="district"  :label="$t('m.m443')" min-width="200">
            </el-table-column>
            <!-- label='开始时间' -->
            <el-table-column prop="startTime" :label="$t('m.m86')" min-width="200">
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
                  {{ $t("m.m92") }}
                </el-button>
                <el-button type="text" @click="handleAerialView(scope.row)">
                  <!-- 鸟瞰图 -->
                  {{ $t("m.m425") }}
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          <div class="t-pagination row">
            <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
              :current-page.sync="searchOptions.pageNum" :page-size="searchOptions.pageSize" layout="prev, pager, next"
              :total="sopRecordListData.total">
            </el-pagination>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { NavBar } from '@/views/Layout/components';
import moment from 'moment'
import { downloadFile, objToArrForKey } from '@/utils'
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
        locationName: '',
        district: '',
        sourceType: '',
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
      sopOriginList: [
        {
          value: '1',
          // label: '流程'
          label: this.$t('m.m72')
        },
        {
          value: '2',
          // label: '任务'
          label: this.$t('m.sideBar.d4')
        }
      ],
      multipleSelection: [],
      sopRecordListData: {
        data: [],
        total: 0
      },
      sopRecordStatistics: {
        total: 0,
        canceledNum: 0,
        finishedNum: 0,
        executeNum: 0
      }
    };
  },
  computed: {},
  mounted() {
    this.handleInit();
  },
  methods: {
    handleInit: async function () {
      this.handelSearchSopRecord();
    },
    handleTabActive: function (record) {
      this.tabActive = record.value;
      this.$set(this.searchOptions, 'rangeDate', '');
      this.handelSearchSopRecord();
    },
    handelSearchSopRecord: function () {
      this.$set(this.searchOptions, 'pageNum', 1);
      this.handleGetSopRecordList();
      this.handleGetRecordStatistics()
    },
    handleGetSopRecordList: async function () {
      let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch('record/getRecordFlowList', {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        planId: this.searchOptions.planId,
        operatorName: this.searchOptions.operatorName,
        locationName: this.searchOptions.locationName,
        district: this.searchOptions.district,
        sopName: this.searchOptions.sopName,
        tabType: this.tabActive,
        status: this.searchOptions.status,
        sourceType: this.searchOptions.sourceType,
        startDate,
        endDate
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.sopRecordListData = res.data;
    },
    handleGetRecordStatistics: async function () {
      let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch('record/getRecordStatistics', {
        planId: this.searchOptions.planId,
        operatorName: this.searchOptions.operatorName,
        locationName: this.searchOptions.locationName,
        district: this.searchOptions.district,
        sopName: this.searchOptions.sopName,
        tabType: this.tabActive,
        status: this.searchOptions.status,
        sourceType: this.searchOptions.sourceType,
        startDate,
        endDate
      })
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.sopRecordStatistics = res.data;
    },
    handleSizeChange: function (pageSize) {
      this.$set(this.searchOptions, 'pageNum', 1);
      this.$set(this.searchOptions, 'pageSize', pageSize);
      this.handleGetSopRecordList();
    },
    handleCurrentChange: function (pageNum) {
      this.$set(this.searchOptions, 'pageNum', pageNum);
      this.handleGetSopRecordList();
    },
    handleCheckDetail: function (record) {
      const noTypeToken = localStorage.getItem('token');
      const routeUrl = this.$router.resolve({
        path: '/SopRecord',
        query: {
          recordId: record.recordId,
          token: noTypeToken
        }
      });
      window.open(routeUrl.href, '_blank');
    },
    handleAerialView: async function (record) {
      const noTypeToken = localStorage.getItem('token');
      const routeUrl = this.$router.resolve({
        path: '/FlowLook',
        query: {
          type: 'sop_record',
          recordId: record.recordId,
          token: noTypeToken
        }
      });
      window.open(routeUrl.href, '_blank');
    },
    // 多选
    handleSelectionChange: function (val) {
      this.multipleSelection = val;
    },
    handleRecord: async function (type) {
      // 1: 选择导出， 0: 全部导出
      if (type == 1 && !(this.multipleSelection.length > 0)) {
        this.$message(this.$t('m.m449'))
        return false
      }
       let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch('record/exportRecordExcel', {
        planId: this.searchOptions.planId,
        operatorName: this.searchOptions.operatorName,
        locationName: this.searchOptions.locationName,
        district: this.searchOptions.district,
        sopName: this.searchOptions.sopName,
        tabType: this.tabActive,
        status: this.searchOptions.status,
        sourceType: this.searchOptions.sourceType,
        startDate,
        endDate,
        importType: type,
        recordIds: objToArrForKey(this.multipleSelection, 'recordId')
      })
      downloadFile(
        res,
        `${this.$t('m.m288')}${moment(new Date()).format('YYYY-MM-DD')}.xlsx`
      )
    },
    handleERecord: async function () {
      if (!(this.multipleSelection.length > 0)) {
        this.$message(this.$t('m.m449'))
        return false
      }
      const res = await this.$store.dispatch('record/batchExportRecordPdf', {
        recordIds: objToArrForKey(this.multipleSelection, 'recordId')
      })
      downloadFile(
        res,
        `${this.$t('m.m288')}${moment(new Date()).format('YYYY-MM-DD')}.zip`
      )
    }
  }
};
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

  .menu {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 0 2.5rem;
  }

  .main {
    width: calc(100% - 5rem) !important;
    height: calc(100% - 0.75rem - 4.0625rem - 4.0625rem - 60px);
    padding: 2rem 2.5rem 0 0.75rem;
    flex: 1;
    position: relative;

    .main-mid {
      height: calc(100% - 1.5rem);
      background-color: #fff;

      .statistics {
        height: 80px;
        padding: 20px;
        display: flex;
        align-items: center;

        .statistics-item {
          min-width: 200px;
          height: 100%;
          margin-right: 16px;
          display: flex;
          align-items: center;

          .statistics-item-top {
            font-size: 24px;
            color: #000;
            font-weight: 500;
          }

          .statistics-item-bot {
            margin-top: 5px;
            font-size: 14px;
            color: #415058;
          }
        }
      }

      .m-table {
        box-shadow: 0 0.0625rem 0.0625rem rgb(0 0 0 / 5%),
          0 0.125rem 0.375rem 0 rgb(0 0 0 / 5%);
        border-radius: 0.25rem;
        height: calc(100% - 80px - 40px - 20px);
        width: calc(100% - 5rem - 20px);
        padding: 0 10px;
        background: #fff;
        position: absolute;
      }
    }
  }
}
</style>
