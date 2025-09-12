<template>
  <div class="plan-task-content">
    <div class="desc">
      <div class="desc-l"></div>
      <div class="desc-r">
        <div class="desc-item">
          <el-button type="primary" @click="handleExport">{{
            $t("m.m454")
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

        <div class="desc-item">
          <el-input
            v-model="searchOptions.taskExecutorName"
            :placeholder="$t('m.m88')"
            @input="handelSearchTask"
            style="width: 120px;"
            clearable
          ></el-input>
        </div>
        <div class="desc-item">
          <el-date-picker
            v-model="searchOptions.rangeDate"
            type="daterange"
            range-separator="~"
            :start-placeholder="$t('m.m82')"
            :end-placeholder="$t('m.m83')"
            value-format="yyyy-MM-dd"
            @change="handelSearchTask"
            clearable
          >
          </el-date-picker>
        </div>
      </div>
    </div>
    <div class="main">
      <div class="m-table">
        <el-table
          ref="recordTable"
          style="width: 100%"
          :data="taskRecordListData.data"
          height="calc(100% - 4.0625rem)"
          @selection-change="handleSelectionChange"
        >
          <!-- <el-table-column type="selection" width="55"> </el-table-column> -->
          <el-table-column
            prop="taskName"
            :label="$t('m.m102')"
            min-width="200"
          >
          </el-table-column>
          <el-table-column prop="sopName" :label="$t('m.m85')" min-width="200">
          </el-table-column>
          <el-table-column prop="operatorName" width="200" :label="$t('m.m88')">
          </el-table-column>
          <el-table-column
            prop="executeStartTime"
            width="200"
            :label="$t('m.m86')"
          >
          </el-table-column>
          <el-table-column
            prop="executeEndTime"
            width="180"
            :label="$t('m.m87')"
          >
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
          <el-table-column prop="execStatus" width="120" :label="$t('m.m84')">
          </el-table-column>
          <el-table-column prop="remarks" width="120" :label="$t('m.m127')">
          </el-table-column>
        </el-table>
        <div class="t-pagination row">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page.sync="searchOptions.pageNum"
            :page-size="searchOptions.pageSize"
            layout="prev, pager, next"
            :total="taskRecordListData.total"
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
import { getToken } from "@/utils/auth";
export default {
  name: "myTaskRecord",
  components: {},
  data() {
    return {
      multipleSelection: [],
      searchOptions: {
        pageNum: 1,
        pageSize: 20,
        taskName: "",
        sopName: "",
        taskExecutorName: "",
        rangeDate: "",
      },
      taskStatusList: [],
      taskRecordListData: {
        data: [],
        total: 0,
      },
    };
  },
  computed: {},
  mounted() {
    this.handleInit();
  },
  methods: {
    handleInit: async function () {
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
      const res = await this.$store.dispatch("task/getMyPlanTask", {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        taskName: this.searchOptions.taskName,
        sopName: this.searchOptions.sopName,
        taskExecutorName: this.searchOptions.taskExecutorName,
        startDate,
        endDate,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.taskRecordListData = res.data;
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
    handleSelectionChange: function (val) {
      this.multipleSelection = val;
    },
    handleExport: async function (type) {
      let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch("task/exportPlanTask", {
        taskName: this.searchOptions.taskName,
        sopName: this.searchOptions.sopName,
        taskExecutorName: this.searchOptions.taskExecutorName,
        startDate,
        endDate,
        // taskIds: objToArrForKey(this.multipleSelection, 'taskId')
      });
      downloadFile(
        res,
        `${this.$t("m.m457")}${moment(new Date()).format("YYYY-MM-DD")}.xlsx`
      );
    },
    showExecStatusLabel: function (record) {
      let label = "";
      switch (record.execStatus) {
        case -1:
          // label = '延期'
          label = this.$t("m.m166");
          break;
        case 0:
          // label = '正常'
          label = this.$t("m.m167");
          break;
        case 1:
          // label = '提前'
          label = this.$t("m.m168");
          break;
        default:
          label = "";
      }
      return label;
    },
  },
};
</script>
<style lang="scss" scoped>
.plan-task-content {
  width: 100%;
  height: 100%;

  .main {
    width: calc(100% - 1.25rem) !important;
    height: calc(100% - 1.5rem - 4.0625rem);
    padding: 0.75rem 0.625rem;
    flex: 1;
    position: relative;

    .m-table {
      box-shadow: 0 0.0625rem 0.0625rem rgb(0 0 0 / 5%),
        0 0.125rem 0.375rem 0 rgb(0 0 0 / 5%);
      border-radius: 0.25rem;
      height: calc(100% - 1.5rem);
      width: calc(100% - 1.25rem);
      background: #fff;
      position: absolute;
      .table_col_ico {
        width: 0.75rem;
        height: 0.75rem;
        margin-right: 0.625rem;
      }
    }
  }
}
</style>
