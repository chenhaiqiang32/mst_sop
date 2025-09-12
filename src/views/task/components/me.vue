<template>
  <div class="my-task-content">
    <div class="nav-mid">
      <div class="nav_l">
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
      <div class="nav_r">
        <div class="nav_rl" v-if="tabActive == 1">
          <span>{{ nowTime }}</span>
        </div>
      </div>
    </div>
    <div class="desc" style="display:flex;flex-wrap: wrap;">
      <div class="desc-l">
        <template v-if="tabActive == 1">
          <div class="desc-item-count">
            <span>{{ $t("m.m100") }}：</span>
            <span>{{ taskCountData.taskCount }}</span>
          </div>
          <div class="desc-item-count">
            <span>{{ $t("m.m101") }}：</span>
            <span>{{ taskCountData.completeCount }}</span>
          </div>
        </template>
      </div>
      <div class="desc-r">
        <div class="desc-item">
          <el-button type="primary" @click="handleExport(1)">{{
            $t("m.m454")
          }}</el-button>
        </div>
        <div class="desc-item">
          <el-button type="primary" @click="handleExport(0)">{{
            $t("m.m455")
          }}</el-button>
        </div>
        <div class="desc-item">
          <el-input
            v-model="searchOptions.taskName"
            :placeholder="$t('m.m102')"
            @input="handelSearchTask"
            style="width: 120px;"
            clearable
          ></el-input>
        </div>
        <div class="desc-item">
          <el-input
            v-model="searchOptions.sopName"
            :placeholder="$t('m.m85')"
            @input="handelSearchTask"
            style="width: 120px;"
            clearable
          ></el-input>
        </div>
        <div class="desc-item" v-if="tabActive != 1">
          <el-date-picker
            v-model="searchOptions.rangeDate"
            type="daterange"
            range-separator="~"
            :start-placeholder="$t('m.m82')"
            :end-placeholder="$t('m.m83')"
            value-format="yyyy-MM-dd"
            style="width: 300px;"
            @change="handelSearchTask"
            clearable
          >
          </el-date-picker>
        </div>
        <div class="desc-item">
          <el-select
            filterable
            v-model="searchOptions.isOvertime"
            @change="handelSearchTask"
            :placeholder="$t('m.m103')"
            style="width: 120px;"
            clearable
          >
            <el-option
              v-for="(item, index) in timeoutType"
              :key="`active_status_${index}`"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </div>
        <div class="desc-item">
          <el-select
            size="small"
            v-model="searchOptions.taskStatus"
            :placeholder="$t('m.m104')"
            style="width: 120px;"
            @visible-change="handleGetTaskStatusList"
            clearable
            @change="handelSearchTask"
          >
            <el-option
              v-for="item in taskStatusList"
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
          style="width: 99.9%"
          :data="taskListData.data"
          height="calc(100% - 4.0625rem)"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="55"> </el-table-column>
          <el-table-column
            prop="taskName"
            :label="$t('m.m102')"
            min-width="200"
          >
          </el-table-column>
          <el-table-column prop="sopName" :label="$t('m.m85')" min-width="200">
          </el-table-column>
          <el-table-column prop="address" width="300" :label="$t('m.m105')">
            <template slot-scope="scope">
              <span>{{ scope.row.startTime }} ~ {{ scope.row.endTime }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="masterName" width="200" :label="$t('m.m106')">
          </el-table-column>
          <el-table-column prop="position" width="200" :label="$t('m.m452')">
          </el-table-column>
          <el-table-column prop="isOvertime" width="180" :label="$t('m.m103')">
            <template slot-scope="scope">
              <img
                v-if="scope.row.isOvertime == 1"
                class="table_col_ico"
                :src="require('@/assets/image/icon/time_out.png')"
                alt=""
              />
              <img
                v-else
                class="table_col_ico"
                :src="require('@/assets/image/icon/no_time_out.png')"
                alt=""
              />
              <span>{{
                scope.row.isOvertime == 1 ? $t("m.m107") : $t("m.m108")
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="taskStatusStr"
            width="120"
            :label="$t('m.m84')"
          >
          </el-table-column>
          <el-table-column width="180" :label="$t('m.m91')" fixed="right">
            <template slot-scope="scope">
              <el-button
                type="text"
                :disabled="
                  scope.row.taskStatus != 0 && scope.row.taskStatus != 1
                "
                @click="handleCancelTask(scope.row)"
                >{{ $t("m.m109") }}</el-button
              >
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
            :total="taskListData.total"
          >
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { downloadFile, objToArrForKey } from "@/utils";
import moment from "moment";
export default {
  name: "myTaskMain",
  components: {},
  data() {
    return {
      multipleSelection: [],
      nowTime: "",
      tabActive: 1,
      tabListType: [
        {
          value: 1,
          // label: '今日任务'
          label: this.$t("m.m93"),
        },
        {
          value: 2,
          // label: '未来任务'
          label: this.$t("m.m110"),
        },
        {
          value: 3,
          // label: '历史任务'
          label: this.$t("m.m111"),
        },
      ],
      searchOptions: {
        pageNum: 1,
        pageSize: 20,
        planId: "",
        taskName: "",
        sopName: "",
        taskType: "1",
        taskStatus: "",
        rangeDate: "",
      },
      taskStatusList: [],
      timeoutType: [
        {
          value: 0,
          // label: '未超时'
          label: this.$t("m.m108"),
        },
        {
          value: 1,
          // label: '已超时'
          label: this.$t("m.m107"),
        },
      ],
      taskListData: {
        data: [],
        total: 0,
      },
      taskCountData: {},
    };
  },
  computed: {},
  mounted() {
    this.handleGetNowTime();
    this.handleInit();
  },
  methods: {
    handleGetNowTime: function () {
      const that = this;
      this.nowTime = moment().format("YYYY-MM-DD HH:mm:ss");
      setInterval(() => {
        that.nowTime = moment().format("YYYY-MM-DD HH:mm:ss");
      }, 1000);
    },
    handleInit: async function () {
      this.tabActive = 1;
      this.handleGetTaskStatusList(true);
      this.handelSearchTask();
    },
    // 获取任务状态
    handleGetTaskStatusList: async function (type) {
      if (!type) {
        return false;
      }
      const res = await this.$store.dispatch("task/getTaskStatusList");
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.taskStatusList = res.data;
    },
    handleTabActive: function (record) {
      this.tabActive = record.value;
      this.$set(this.searchOptions, "rangeDate", "");
      this.handelSearchTask();
    },
    handelSearchTask: function () {
      this.$set(this.searchOptions, "pageNum", 1);
      this.handleGetTaskList();
    },
    handleGetTaskList: async function () {
      let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch("task/getTaskList", {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        planId: this.searchOptions.planId,
        taskName: this.searchOptions.taskName,
        sopName: this.searchOptions.sopName,
        taskType: this.tabActive,
        taskStatus: this.searchOptions.taskStatus,
        isOvertime: this.searchOptions.isOvertime,
        startDate,
        endDate,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.taskListData = res.data.data;
      if (this.tabActive == 1) {
        this.taskCountData = res.data;
      } else {
        this.taskCountData = {};
      }
    },
    handleSizeChange: function (pageSize) {
      this.$set(this.searchOptions, "pageNum", 1);
      this.$set(this.searchOptions, "pageSize", pageSize);
      this.handleGetTaskList();
    },
    handleCurrentChange: function (pageNum) {
      this.$set(this.searchOptions, "pageNum", pageNum);
      this.handleGetTaskList();
    },
    // 取消任务
    handleCancelTask: async function (record) {
      const that = this;
      this.$confirm(this.$t("m.m112"), this.$t("m.m180"), {
        confirmButtonText: this.$t("m.m260"),
        cancelButtonText: this.$t("m.m129"),
        type: "warning",
      })
        .then(() => {
          that.handleSureCancelTask(record);
        })
        .catch(() => {});
    },
    handleSureCancelTask: async function (record) {
      const res = await this.$store.dispatch("task/cancelTask", {
        id: record.taskId,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message.success(this.$t("m.m37"));
      this.handleGetTaskList();
    },
    handleSelectionChange: function (val) {
      this.multipleSelection = val;
    },
    handleExport: async function (type) {
      if (type == 1 && !(this.multipleSelection.length > 0)) {
        this.$message(this.$t("m.m449"));
        return false;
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
      const res = await this.$store.dispatch("task/exportTask", {
        planId: this.searchOptions.planId,
        taskName: this.searchOptions.taskName,
        sopName: this.searchOptions.sopName,
        taskType: this.tabActive,
        taskStatus: this.searchOptions.taskStatus,
        isOvertime: this.searchOptions.isOvertime,
        startDate,
        endDate,
        importType: type,
        taskIds: objToArrForKey(this.multipleSelection, "taskId"),
      });
      downloadFile(
        res,
        `${this.$t("m.m99")}${moment(new Date()).format("YYYY-MM-DD")}.xlsx`
      );
    },
  },
};
</script>
<style lang="scss" scoped>
.my-task-content {
  width: 100%;
  height: 100%;

  .nav-mid {
    width: 100%;
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .nav_l {
      width: calc(100% - 25rem);
    }

    .nav_r {
      display: flex;

      .nav_rl {
        margin-right: 1.5rem;

        span {
          font-size: 14px;
          color: #415058;
        }
      }
    }
  }

  .main {
    width: calc(100% - 1.25rem) !important;
    height: calc(100% - 1.5rem - 4.0625rem - 4.0625rem);
    padding: 0.75rem 0;

    .m-table {
      box-shadow: 0 0.0625rem 0.0625rem rgb(0 0 0 / 5%),
        0 0.125rem 0.375rem 0 rgb(0 0 0 / 5%);
      border-radius: 0.25rem;
      height: 100%;
      background: #fff;

      .table_col_ico {
        width: 0.75rem;
        height: 0.75rem;
        margin-right: 0.625rem;
      }
    }
  }
}
</style>
