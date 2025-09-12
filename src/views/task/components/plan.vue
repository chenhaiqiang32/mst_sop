<template>
  <div class="plan-content">
    <div class="desc">
      <div class="desc-l"></div>
      <div class="desc-r" style="display: flex;">
        <div class="desc-item">
          <el-button type="primary" @click="handleDownloadTemplate">
            {{ $t("m.m456") }}
          </el-button>
        </div>
        <div class="desc-item">
          <el-upload
            class="form-node-upload"
            action="/"
            accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            :show-file-list="false"
            :http-request="handleUpload"
            :on-error="uploadError"
            :multiple="true"
          >
            <el-button type="primary"
              ><span>{{ $t("m.m451") }}</span></el-button
            >
          </el-upload>
        </div>
        <div class="desc-item">
          <el-select
            filterable
            v-model="searchOptions.activeStatus"
            @change="handelSearchTaskPlan"
            style="width: 120px;"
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
          <el-input
            v-model="searchOptions.taskName"
            :placeholder="$t('m.m102')"
            @input="handelSearchTaskPlan"
            style="width: 160px;"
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
            @change="handelSearchTaskPlan"
            style="width: 300px;"
            clearable
          >
          </el-date-picker>
        </div>
        <div class="desc-item">
          <el-button type="primary" @click="handleAddPlan">
            {{ $t("m.m151") }}
          </el-button>
        </div>
      </div>
    </div>
    <div class="main wsl-hide-scroll">
      <div class="main-mid">
        <div
          class="main-item"
          v-for="(item, index) in planListData.data"
          :key="`plan_${index}`"
        >
          <plan-item
            @handlePlanAe="handlePlanItemAe"
            :planItem="item"
          ></plan-item>
        </div>
      </div>
    </div>
    <div class="bot">
      <div class="t-pagination row" v-if="planListData.total > 0">
        <el-pagination
          @current-change="handleCurrentChange"
          :current-page.sync="searchOptions.pageNum"
          :page-size="searchOptions.pageSize"
          layout="prev, pager, next"
          :total="planListData.total"
        >
        </el-pagination>
      </div>
    </div>

    <el-drawer
      :title="$t('m.m152')"
      :visible.sync="drawerVisible"
      v-if="drawerVisible"
      direction="rtl"
      :before-close="handleDrawerClose"
      :with-header="false"
      :wrapper-closable="false"
      size="600px"
    >
      <plan-ae
        :planAEProp="planAePropParams"
        @handleMonitorDrawerClose="handleDrawerClose"
      ></plan-ae>
    </el-drawer>
  </div>
</template>
<script>
import planItem from "./planItem.vue";
import planAe from "./plan-ae.vue";
export default {
  name: "TaskPlan",
  components: {
    planItem,
    planAe,
  },
  computed: {
    activeStatusList() {
      return [
        {
          // label: '全部',
          label: this.$t("m.m69"),
          value: "",
        },
        {
          // label: '启用中',
          label: this.$t("m.m70"),
          value: "1",
        },
        {
          // label: '禁用中',
          label: this.$t("m.m71"),
          value: "0",
        },
      ]
    }
  },
  data() {
    return {
      searchOptions: {
        activeStatus: "",
        pageNum: 1,
        pageSize: 9,
        taskName: "",
        rangeDate: [],
      },
      planListData: {
        data: [],
        total: 0,
      },
      // 计划维护
      drawerVisible: false,
      planAePropParams: {},
    };
  },
  mounted() {
    this.handelSearchTaskPlan();
  },
  methods: {
    handelSearchTaskPlan: function () {
      this.$set(this.searchOptions, "pageNum", 1);
      this.handleGetTaskPlanList();
    },
    handleGetTaskPlanList: async function () {
      console.log(this.searchOptions.rangeDate);
      let startDate;
      let endDate;
      if (
        this.searchOptions.rangeDate &&
        this.searchOptions.rangeDate.length > 0
      ) {
        startDate = this.searchOptions.rangeDate[0];
        endDate = this.searchOptions.rangeDate[1];
      }
      const res = await this.$store.dispatch("task/getTaskPlanList", {
        activeStatus: this.searchOptions.activeStatus,
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        taskName: this.searchOptions.taskName,
        startDate,
        endDate,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.planListData = res.data;
    },
    handleCurrentChange: function (pageNum) {
      this.$set(this.searchOptions, "pageNum", pageNum);
      this.handleGetTaskPlanList();
    },
    // 新增任务计划
    handleAddPlan: function () {
      // if (this.$store.getters.user.companyMeal.PLAN_TASK != 1) {
      //   this.$message(this.$t('m.m323'))
      //   return false
      // }
      this.drawerVisible = true;
    },
    // 编辑
    handlePlanItemAe: function (record) {
      this.drawerVisible = true;
      this.planAePropParams = {
        planId: record.planId,
      };
    },
    // 任务计划Drawer关闭
    handleDrawerClose: function () {
      this.drawerVisible = false;
      this.planAePropParams = {};
      this.handleGetTaskPlanList();
    },
    handleUpload: async function (uploadData) {
      const newFormData = new FormData();
      newFormData.append("file", uploadData.file);
      this.$store
        .dispatch("task/importTaskPlan", newFormData)
        .then((res) => {
          if (res.code == 200) {
            this.$message.success(res.data);
            this.handleGetTaskPlanList();
          } else {
            this.$message.error(res.msg);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    uploadError: (err) => {
      this.$message.error(err);
    },
    handleDownloadTemplate: function () {
      window.open(this.$store.getters.common.taskPlanTemplateUrl, "_blank");
    },
  },
};
</script>
<style lang="scss" scoped>
.plan-content {
  width: 100%;
  height: 100%;

  .main {
    width: 100% !important;
    padding: 0.75rem 0;
    height: calc(100% - 1.5rem - 9.6875rem);
    overflow: hidden;
    overflow-y: scroll;

    .main-mid {
      width: 100%;
      display: flex;
      flex-wrap: wrap;

      .main-item {
        width: calc(100% / 3 - 1.5rem);
        min-width: 21.875rem;
        height: 13.75rem;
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
