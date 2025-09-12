<template>
  <div class="record-content">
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
          <el-input
            v-model="searchOptions.taskName"
            :placeholder="$t('m.m102')"
            @input="handelSearchTaskRecord"
            style="width: 120px;"
            clearable
          ></el-input>
        </div>
        <div class="desc-item">
          <el-input
            v-model="searchOptions.sopName"
            :placeholder="$t('m.m85')"
            @input="handelSearchTaskRecord"
            style="width: 120px;"
            clearable
          ></el-input>
        </div>

        <div class="desc-item">
          <el-select
            size="small"
            v-model="searchOptions.taskStatus"
            :placeholder="$t('m.m104')"
            @visible-change="handleGetTaskStatusList"
            clearable
            @change="handelSearchTaskRecord"
            style="width: 120px;"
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
        <div class="desc-item" v-if="tabActive == 1">
          <el-date-picker
            v-model="searchOptions.rangeDate"
            type="daterange"
            range-separator="~"
            :start-placeholder="$t('m.m82')"
            :end-placeholder="$t('m.m83')"
            value-format="yyyy-MM-dd"
            @change="handelSearchTaskRecord"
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
        >
          <el-table-column
            prop="taskName"
            :label="$t('m.m102')"
            min-width="200"
          >
          </el-table-column>
          <el-table-column prop="sopName" :label="$t('m.m85')" min-width="200">
          </el-table-column>
          <el-table-column prop="startTime" width="180" :label="$t('m.m160')">
          </el-table-column>
          <el-table-column prop="endTime" width="180" :label="$t('m.m161')">
          </el-table-column>
          <el-table-column
            prop="realStartTime"
            width="200"
            :label="$t('m.m162')"
          >
          </el-table-column>
          <el-table-column prop="realEndTime" width="180" :label="$t('m.m163')">
          </el-table-column>
          <el-table-column prop="operatorName" width="200" :label="$t('m.m88')">
          </el-table-column>
          <el-table-column
            prop="taskStatusStr"
            width="200"
            :label="$t('m.m89')"
          >
          </el-table-column>
          <el-table-column prop="execStatus" width="200" :label="$t('m.m165')">
            <!-- <template slot-scope="scope">
              <span>{{ showExecStatusLabel(scope.row.execStatus) }}</span>
            </template> -->
          </el-table-column>
          <el-table-column prop="elapsedTime" width="200" :label="$t('m.m90')">
          </el-table-column>
          <el-table-column width="180" :label="$t('m.m91')" fixed="right">
            <template slot-scope="scope">
              <el-button type="text" @click="handleCheckDetail(scope.row)">{{
                $t("m.m92")
              }}</el-button>
              <el-button type="text" @click="handleAerialView(scope.row)">
                <!-- 鸟瞰图 -->
                {{ $t("m.m425") }}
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
            :total="taskRecordListData.total"
          >
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { getToken } from "@/utils/auth";
export default {
  name: "myTaskRecord",
  components: {},
  data() {
    return {
      tabActive: 0,
      tabListType: [
        {
          value: 0,
          // label: '今日任务'
          label: this.$t("m.m93"),
        },
        {
          value: 1,
          // label: '全部任务'
          label: this.$t("m.m164"),
        },
      ],
      searchOptions: {
        pageNum: 1,
        pageSize: 20,
        recordType: "0",
        taskName: "",
        sopName: "",
        taskStatus: "",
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
      this.handleGetTaskStatusList(true);
      this.handelSearchTaskRecord();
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
      this.handelSearchTaskRecord();
    },
    handelSearchTaskRecord: function () {
      this.$set(this.searchOptions, "pageNum", 1);
      this.handleGetTaskRecordList();
    },
    handleGetTaskRecordList: async function () {
      let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch("task/getTaskRecordList", {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        planId: this.searchOptions.planId,
        taskName: this.searchOptions.taskName,
        sopName: this.searchOptions.sopName,
        recordType: this.tabActive,
        taskStatus: this.searchOptions.taskStatus,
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
      this.handleGetTaskRecordList();
    },
    handleCurrentChange: function (pageNum) {
      this.$set(this.searchOptions, "pageNum", pageNum);
      this.handleGetTaskRecordList();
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
    handleCheckDetail: function (record) {
      const noTypeToken = localStorage.getItem("tokenSop");
      console.log("noTypeToken", noTypeToken);
      const routeUrl = this.$router.resolve({
        path: "/TaskRecord",
        query: {
          recordId: record.taskId,
          token: noTypeToken,
        },
      });
      window.open(routeUrl.href, "_blank");
    },
    handleAerialView: async function (record) {
      const noTypeToken = localStorage.getItem("tokenSop");
      const routeUrl = this.$router.resolve({
        path: "/FlowLook",
        query: {
          type: "sop_record_task",
          taskId: record.taskId,
          token: noTypeToken,
        },
      });
      window.open(routeUrl.href, "_blank");
    },
  },
};
</script>
<style lang="scss" scoped>
.record-content {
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
    }
  }
}
</style>
