<template>
  <div class="plan-ae-content">
    <div class="top">
      <div class="top-l">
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
      <div class="top-r">
        <i class="el-icon-close cursor" @click="handleClose" />
      </div>
    </div>
    <!-- 计划日期 -->
    <template v-if="tabActive == 0">
      <div class="formMain">
        <div class="form-m wsl-hide-scroll">
          <el-form
            ref="designForm"
            :rules="designFormRules"
            :model="designForm"
          >
            <el-row>
              <el-col :span="24">
                <el-form-item :label="`${$t('m.m102')}:`" prop="taskName">
                  <el-input
                    size="small"
                    v-model="designForm.taskName"
                    :placeholder="$t('m.m113')"
                    maxlength="15"
                    style="width: 120px;"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item :label="$t('m.m114')" prop="sopId">
                  <el-select
                    filterable
                    v-model="designForm.sopId"
                    :placeholder="$t('m.m115')"
                    @visible-change="handleGetPublishSopList"
                    style="width: 120px;"
                  >
                    <el-option
                      v-for="item in sopTypeList"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item :label="$t('m.m88')" prop="executers" style="line-height: 1">
                  <treeselect
                    :flat="true"
                    size="small"
                    v-model="designForm.executers"
                    :options="executorData"
                    :placeholder="$t('m.m116')"
                    :props="executorProps"
                    :multiple="true"
                    :clearable="false"
                  />

<!--                  <el-cascader-->
<!--                    size="small"-->
<!--                    v-model="designForm.executers"-->
<!--                    :options="executorData"-->
<!--                    :props="executorProps"-->
<!--                    :placeholder="$t('m.m116')"-->
<!--                    clearable-->
<!--                  >-->
<!--                    <template slot-scope="{ node, data }">-->
<!--                      <span>-->
<!--                        <i-->
<!--                          :node="node"-->
<!--                          v-if="data.type == 1"-->
<!--                          :key="data.id"-->
<!--                          class="el-icon-folder"-->
<!--                          style="margin-right: 10px"-->
<!--                        ></i>-->
<!--                        {{ data.name }}-->
<!--                      </span>-->
<!--                    </template>-->
<!--                  </el-cascader>-->
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item :label="$t('m.m117')" prop="rangeDate">
                  <el-date-picker
                    v-model="designForm.rangeDate"
                    type="daterange"
                    range-separator="~"
                    :start-placeholder="$t('m.m82')"
                    :end-placeholder="$t('m.m83')"
                    value-format="yyyy-MM-dd"
                    :picker-options="pickerOptions"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item :label="`${$t('m.m118')}：`" prop="cycleUnit">
                  <el-select
                    v-model="designForm.cycleUnit"
                    :placeholder="$t('m.m119')"
                    @change="handleCycleUnitChange"
                  >
                    <el-option
                      v-for="item in cycleUnitList"
                      :key="item.value"
                      :label="`${item.label}`"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- 重复 ： 日 -->
            <template v-if="designForm.cycleUnit == 0">
              <el-row>
                <el-col :span="12">
                  <el-form-item prop="cycleValue">
                    <el-select
                      v-model="designForm.cycleValue"
                      :placeholder="$t('m.m120')"
                    >
                      <el-option
                        v-for="item in cycleValueList"
                        :key="`days_${item}`"
                        :label="`${item}${$t('m.m121')}`"
                        :value="item"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item>
                    <span class="remarkStr"
                      >{{ $t("m.m122") }} {{ designForm.cycleValue
                      }}{{ $t("m.m123") }}</span
                    >
                  </el-form-item>
                </el-col>
              </el-row>
            </template>
            <!-- 重复：周 -->
            <template v-if="designForm.cycleUnit == 1">
              <div class="weekMain">
                <div
                  class="week-item cursor"
                  v-for="(item, index) in weekList"
                  :key="`week_${index}`"
                  :class="
                    designForm.cycleCondition &&
                    designForm.cycleCondition.indexOf(item.value) > -1
                      ? 'active'
                      : ''
                  "
                  @click="handleSelectWeek(item)"
                >
                  <span>{{ item.label }}</span>
                </div>
              </div>
            </template>
            <!-- 重复：月 -->
            <template v-if="designForm.cycleUnit == 2">
              <div class="monthMain">
                <div
                  class="month-item cursor"
                  v-for="(item, index) in 31"
                  :key="`month_${index}`"
                  :class="
                    designForm.cycleConditionArr &&
                    designForm.cycleConditionArr.indexOf(item) > -1
                      ? 'active'
                      : ''
                  "
                  @click="handleSelectMonth(item)"
                >
                  <span>{{ item }}</span>
                </div>
              </div>
            </template>
            <el-row>
              <el-col :span="24">
                <el-form-item :label="$t('m.m124')" prop="taskTimes">
                  <template>
                    <div class="executeTime">
                      <div
                        class="executeTime-i"
                        v-for="(item, index) in designForm.taskTimes"
                        :key="`executeTime_${index}`"
                      >
                        <div class="executeTime-i-l">
                          <div class="executeTime-i-lt">
                            <div
                              class="executeTime-i-li"
                              :class="{ error: item.startTime > item.endTime }"
                            >
                              <el-time-picker
                                v-model="item.startTime"
                                :picker-options="{
                                  start: '00:00',
                                  step: '00:01',
                                  end: '23:59',
                                }"
                                :placeholder="$t('m.m86')"
                                value-format="HH:mm"
                                format="HH:mm"
                              >
                              </el-time-picker>
                            </div>
                            <div class="executeTime-i-li">
                              <el-time-picker
                                :placeholder="$t('m.m87')"
                                v-model="item.endTime"
                                :picker-options="{
                                  start: '00:00',
                                  step: '00:01',
                                  end: '23:59',
                                  minTime: item.startTime,
                                }"
                                value-format="HH:mm"
                                format="HH:mm"
                              >
                              </el-time-picker>
                            </div>
                          </div>
                          <div
                            class="executeTime-i-lb"
                            v-if="item.startTime > item.endTime"
                          >
                            <span>{{ $t("m.m434") }}</span>
                          </div>
                        </div>
                        <div class="executeTime-i-m">
                          <i
                            class="el-icon-error"
                            @click="handleDelExecuteTimes(index)"
                          ></i>
                        </div>
                        <div class="executeTime-i-r">
                          <el-button
                            size="small"
                            type="primary"
                            @click="handleAddTime"
                            v-if="index == designForm.taskTimes.length - 1"
                          >
                            {{ $t("m.m126") }}
                          </el-button>
                        </div>
                      </div>
                    </div>
                  </template>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item :label="$t('m.m452')">
                  <el-input
                    type="textarea"
                    :placeholder="$t('m.m452')"
                    size="small"
                    v-model="designForm.position"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item :label="$t('m.m127')">
                  <el-input
                    type="textarea"
                    :placeholder="$t('m.m128')"
                    size="small"
                    v-model="designForm.remarks"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <div class="form-b">
          <el-button @click="handleClose">{{ $t("m.m129") }}</el-button>
          <el-button size="small" type="primary" @click="handleSave">{{
            $t("m.m50")
          }}</el-button>
        </div>
      </div>
    </template>
    <!-- 节假日 -->
    <template v-if="tabActive == 1">
      <div class="holidaysMain">
        <div class="h-mid">
          <div class="m-top">
            <span class="require">*</span>
            <span>{{ $t("m.m130") }}</span>
          </div>
          <div class="m-mid">
            <div
              class="m-mid-i"
              v-for="(item, index) in holidaysData"
              :key="`holidays_${index}`"
            >
              <div class="m-mid-il">
                <el-date-picker
                  type="dates"
                  v-model="item.datesArr"
                  :placeholder="$t('m.m131')"
                  value-format="yyyy-MM-dd"
                  :picker-options="pickerOptions"
                >
                </el-date-picker>
              </div>
              <div class="m-mid-im">
                <el-input
                  v-model="item.remarks"
                  :placeholder="$t('m.m132')"
                ></el-input>
              </div>
              <div class="m-mid-ir">
                <i
                  class="el-icon-error cursor"
                  @click="handleDelHoliday(item, index)"
                ></i>
              </div>
            </div>
          </div>
          <div class="m-bot">
            <el-button size="small" type="primary" @click="handleAddHoliday">
              {{ $t("m.sideBar.d1") }}
            </el-button>
          </div>
        </div>
        <div class="h-bot">
          <el-button @click="handleClose">{{ $t("m.m129") }}</el-button>
          <el-button size="small" type="primary" @click="handleSaveHoliday">{{
            $t("m.m50")
          }}</el-button>
        </div>
      </div>
    </template>
    <!-- 追加 -->
    <template v-if="tabActive == 2">
      <div class="holidaysMain">
        <div class="h-mid">
          <div class="m-top">
            <span class="require">*</span>
            <span>{{ $t("m.m133") }}</span>
          </div>
          <div class="m-mid">
            <div
              class="m-mid-i"
              v-for="(item, index) in includeData"
              :key="`include_${index}`"
            >
              <div class="m-mid-il">
                <el-date-picker
                  v-model="item.dates"
                  type="date"
                  :placeholder="$t('m.m134')"
                  value-format="yyyy-MM-dd"
                  :picker-options="pickerOptions"
                >
                </el-date-picker>
              </div>
              <div class="m-mid-im">
                <el-input
                  v-model="item.remarks"
                  :placeholder="$t('m.m132')"
                ></el-input>
              </div>
              <div class="m-mid-ir">
                <i
                  class="el-icon-error cursor"
                  @click="handleDelInclude(item, index)"
                ></i>
              </div>
            </div>
          </div>
          <div class="m-bot">
            <el-button size="small" type="primary" @click="handleAddInclude">
              {{ $t("m.sideBar.d1") }}
            </el-button>
          </div>
        </div>
        <div class="h-bot">
          <el-button @click="handleClose">{{ $t("m.m129") }}</el-button>
          <el-button size="small" type="primary" @click="handleSaveInclude">{{
            $t("m.m50")
          }}</el-button>
        </div>
      </div>
    </template>
  </div>
</template>
<script>
import {
  ObjectTrans,
  findNode,
  compareTimes,
  debounce,
  sleep,
  findPathById,
} from "@/utils";
import Treeselect from '@riophae/vue-treeselect'
// import the styles
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
export default {
  name: "planAE",
  props: ["planAEProp"],
  components: { Treeselect },
  data() {
    return {
      tabListType: [
        {
          value: "0",
          // label: '任务计划'
          label: this.$t("m.m135"),
        },
        {
          value: "1",
          // label: '节假日'
          label: this.$t("m.m136"),
        },
        {
          value: "2",
          // label: '追加'
          label: this.$t("m.m137"),
        },
      ],
      tabActive: 0,
      designFormRules: {
        taskName: [
          {
            required: true,
            // message: '请输入任务名称'
            message: this.$t("m.m113"),
          },
        ],
        sopId: [
          {
            required: true,
            // message: '请选择关联流程'
            message: this.$t("m.m138"),
          },
        ],
        executers: [
          {
            required: true,
            message: this.$t("m.m116"),
            trigger: "blur",
          },
        ],
        rangeDate: [
          {
            required: true,
            // message: '请选择计划日期'
            message: this.$t("m.m139"),
          },
        ],
      },
      cycleUnitList: [
        {
          // label: '日',
          label: this.$t("m.m140"),
          value: "0",
        },
        {
          // label: '周',
          label: this.$t("m.m141"),
          value: "1",
        },
        {
          // label: '月',
          label: this.$t("m.m142"),
          value: "2",
        },
      ],
      cycleValueList: 365,
      weekList: [
        {
          // label: '周一',
          label: this.$t("m.m143"),
          value: "1",
        },
        {
          // label: '周二',
          label: this.$t("m.m144"),
          value: "2",
        },
        {
          // label: '周三',
          label: this.$t("m.m145"),
          value: "3",
        },
        {
          // label: '周四',
          label: this.$t("m.m146"),
          value: "4",
        },
        {
          // label: '周五',
          label: this.$t("m.m146_1"),
          value: "5",
        },
        {
          // label: '周六',
          label: this.$t("m.m147"),
          value: "6",
        },
        {
          // label: '周日',
          label: this.$t("m.m148"),
          value: "7",
        },
      ],
      sopTypeList: [],
      executorData: [],
      executorProps: {
        multiple: true,
        checkStrictly: true,
        label: "name",
        value: "id",
      },
      designForm: {
        taskName: "",
        sopId: "",
        rangeDate: [],
        startDate: "",
        endDate: "",
        executers: [],
        taskPermissions: [],
        activeStatus: 0,
        executeTimes: [
          {
            time: "",
          },
        ],
        taskTimes: [
          {
            startTime: "",
            endTime: "",
          },
        ],
        position: "",
        cycleUnit: "0",
        cycleValue: "1",
        executeType: 0,
        cycleConditionArr: [],
        cycleCondition: "",
      },
      // 节假日
      rowGutter: 20,
      holidaysData: [],
      // 追加
      includeData: [],
      // 日期限制
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7;
        },
      },
    };
  },
  mounted() {
    this.handleInit();
  },
  methods: {
    // 初始化
    handleInit: async function () {
      this.tabActive = 0;
      await this.handleGetPublishSopList(true);
      await this.handleGetOrgTreeData();
      if (this.planAEProp && this.planAEProp.planId) {
        this.handleTaskPlanDetail();
      }
    },
    // Tab切换
    handleTabActive: function (record) {
      if (!this.designForm.planId) {
        this.$message.error(this.$t("m.m149"));
        return false;
      }
      this.tabActive = record.value;
      if (record.value == 1) {
        this.handleGetExcludeList();
      } else if (record.value == 2) {
        this.handleGetIncludeList();
      } else {
        this.handleTaskPlanDetail();
      }
    },
    // 获取详情
    handleTaskPlanDetail: async function () {
      const res = await this.$store.dispatch("task/getTaskPlanDetail", {
        planId: this.planAEProp.planId,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.designForm = res.data;
      const rangeDate = [res.data.startDate, res.data.endDate];
      this.$set(this.designForm, "rangeDate", rangeDate);
      if (!res.data.cycleCondition) {
        this.$set(this.designForm, "cycleConditionArr", []);
      } else {
        this.$set(
          this.designForm,
          "cycleConditionArr",
          this.handleFormateCycleCondition(res.data.cycleCondition.split(","))
        );
      }
      if (res.data.taskPermissions && res.data.taskPermissions.length > 0) {
        // const executers = await this.handleFindNodePath(
        //   res.data.taskPermissions,
        //   this.executorData
        // );
        const executers = res.data && res.data?.taskPermissions && res.data?.taskPermissions.map((v) => v.id)
        this.$set(this.designForm, "executers", executers);
      }
      this.$set(this.designForm, "cycleUnit", res.data.cycleUnit.toString());
      this.$set(this.designForm, "sopId", res.data.sopId.toString());
      this.$set(this.designForm, "taskTimes", res.data.taskTimes);
      // if (res.data.taskTimes && res.data.taskTimes.length > 0) {
      //   const taskTimes = this.handleFormateTimes(res.data.taskTimes)
      //   this.$set(this.designForm, 'executeTimes', taskTimes)
      // }
    },
    handleFormateCycleCondition: function (cycleCondition) {
      const nowCycleCondition = [];
      cycleCondition.forEach((item) => {
        nowCycleCondition.push(Number(item));
      });
      return nowCycleCondition;
    },
    handleFormateTimes: function (taskTimes) {
      const times = [];
      taskTimes.forEach((item) => {
        const startTime = item.startTime;
        const endTime = item.endTime;
        const nowTime = [];
        nowTime.push(startTime);
        nowTime.push(endTime);
        times.push({
          time: nowTime,
        });
      });
      return times;
    },
    // 获取SOP流程
    handleGetPublishSopList: async function (type) {
      if (!type) {
        return false;
      }
      const res = await this.$store.dispatch("sop/getPublishSopList");
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.sopTypeList = res.data;
    },
    // 获取节点路径
    handleFindNodePath: async function (taskPermissions, treeData) {
      const paths = [];
      for (const permission of taskPermissions) {
        const path = findPathById(treeData, permission.id);
        if (path) {
          paths.push(path);
        }
      }
      console.log(paths);
      return paths;
    },
    // 获取节点Id
    handleFormateExecutor: function (executors) {
      const newArr = [];
      for (let i = 0; i < executors.length; i++) {
        const executor = executors[i];
        const newItem = this.handleCheckNode(executor[executor.length - 1]);
        newArr.push(newItem);
      }
      return newArr;
    },
    handleCheckNode: function (id) {
      const data = findNode(this.executorData, (node) => {
        return node.id === id;
      });
      return data;
    },
    // 组织结构
    handleGetOrgTreeData: async function () {
      const res = await this.$store.dispatch("user/getOrgAllTreeData");
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      const data = res.data || [];
      function addLabelToTree(treeData, childrenKey = 'children') {
        return treeData.map(node => {
          // 创建新节点对象，添加 label 字段
          const newNode = {
            ...node,
            label: node.name
          };

          // 递归处理子节点
          if (node[childrenKey] && Array.isArray(node[childrenKey])) {
            newNode[childrenKey] = addLabelToTree(node[childrenKey], childrenKey);
          }
          return newNode;
        });
      }

      const resData = addLabelToTree(data) || [];
      this.executorData = resData;
    },
    handleCycleUnitChange: function () {
      this.$set(this.designForm, "cycleConditionArr", []);
      this.$set(this.designForm, "cycleCondition", "");
    },
    // 选择周
    handleSelectWeek: function (record) {
      const weekArr = ObjectTrans(this.designForm.cycleConditionArr);
      let hasIndex = 0;
      weekArr.forEach((item, index) => {
        if (item == record.value) {
          hasIndex = index + 1;
        }
      });
      if (hasIndex > 0) {
        weekArr.splice(hasIndex - 1, 1);
      } else {
        weekArr.push(record.value);
      }
      this.$set(this.designForm, "cycleConditionArr", weekArr);
      this.$set(this.designForm, "cycleCondition", weekArr.join(","));
    },
    // 选择月
    handleSelectMonth: function (record) {
      const monthArr = ObjectTrans(this.designForm.cycleConditionArr);
      let hasIndex = 0;
      monthArr.forEach((item, index) => {
        if (item == record) {
          hasIndex = index + 1;
        }
      });
      if (hasIndex > 0) {
        monthArr.splice(hasIndex - 1, 1);
      } else {
        monthArr.push(record);
      }
      this.$set(this.designForm, "cycleConditionArr", monthArr);
      this.$set(this.designForm, "cycleCondition", monthArr.join(","));
    },
    // 增加时间段
    handleAddTime: function () {
      const oldTime = ObjectTrans(this.designForm.taskTimes);
      oldTime.push({
        startTime: "",
        endTime: "",
      });
      this.$set(this.designForm, "taskTimes", oldTime);
    },
    // 删除时间段
    handleDelExecuteTimes: function (index) {
      const oldTime = ObjectTrans(this.designForm.taskTimes);
      if (oldTime.length == 1) {
        this.$message.error(this.$t("m.m150"));
        return false;
      }
      oldTime.splice(index, 1);
      this.$set(this.designForm, "taskTimes", oldTime);
    },
    // 时间段格式优化
    handleFormateTime: function (executersTimes) {
      const taskTimes = [];
      executersTimes.forEach((item) => {
        if (item.time && item.time.length > 0) {
          taskTimes.push({
            startTime: item.time[0],
            endTime: item.time[1],
          });
        }
      });
      return taskTimes;
    },
    // 保存
    handleSave: debounce(
      async function () {
        function findNodesAndFlatten(treeData, keys) {
          const result = [];

          // 递归查找函数
          function traverse(nodes) {
            if (!nodes || !nodes.length) return;

            for (const node of nodes) {
              // 如果当前节点的id在keys中，加入结果
              if (keys.includes(node.id)) {
                result.push({ ...node });
              }

              // 如果有子节点，继续递归查找
              if (node.children && node.children.length) {
                traverse(node.children);
              }
            }
          }

          traverse(treeData);
          return result;
        }
        // const taskPermissions = this.handleFormateExecutor(
        //   this.designForm.executers
        // );
        const taskPermissions = findNodesAndFlatten(this.executorData, this.designForm.executers);

        // const taskTimes = this.handleFormateTime(this.designForm.executeTimes)
        let res;

        if (!this.designForm.planId) {
          res = await this.$store.dispatch("task/addTaskPlan", {
            activeStatus: this.designForm.activeStatus,
            taskName: this.designForm.taskName,
            startDate: this.designForm.rangeDate[0],
            endDate: this.designForm.rangeDate[1],
            taskPermissions,
            cycleUnit: this.designForm.cycleUnit,
            cycleValue: this.designForm.cycleValue,
            cycleCondition: this.designForm.cycleCondition,
            sopId: this.designForm.sopId,
            taskTimes: this.designForm.taskTimes,
            position: this.designForm.position,
            remarks: this.designForm.remarks,
          });
        } else {
          res = await this.$store.dispatch("task/updateTaskPlan", {
            planId: this.designForm.planId,
            activeStatus: this.designForm.activeStatus,
            taskName: this.designForm.taskName,
            startDate: this.designForm.rangeDate[0],
            endDate: this.designForm.rangeDate[1],
            taskPermissions,
            cycleUnit: this.designForm.cycleUnit,
            cycleValue: this.designForm.cycleValue,
            cycleCondition: this.designForm.cycleCondition,
            sopId: this.designForm.sopId,
            taskTimes: this.designForm.taskTimes,
            position: this.designForm.position,
            remarks: this.designForm.remarks,
          });
        }

        if (res.code != 200) {
          this.$message.error(res.msg);
          return false;
        }
        this.$message.success(this.$t("m.m55"));
        if (!this.designForm.planId) {
          this.$set(this.designForm, "planId", res.data.planId);
          this.$set(this.planAEProp, "planId", res.data.planId);
        }
      },
      1000 * 2,
      true
    ),
    // 节假日列表
    handleGetExcludeList: async function () {
      this.holidaysData = [];
      const res = await this.$store.dispatch("task/getExcludeList", {
        planId: this.designForm.planId,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      if (res.data && res.data.length > 0) {
        this.holidaysData = this.handleFormateHoliday(res.data);
      } else {
        this.holidaysData = [];
      }
    },
    handleFormateHoliday: function (data) {
      const newArr = [];
      data.forEach((item) => {
        newArr.push({
          ...item,
          datesArr: item.dates.split(","),
        });
      });
      return newArr;
    },
    handleAddHoliday: function () {
      const oldDays = ObjectTrans(this.holidaysData);
      const newItem = {
        dates: "",
        datesArr: "",
        remarks: "",
      };
      oldDays.push(newItem);
      this.holidaysData = oldDays;
    },
    handleSaveHoliday: debounce(
      async function () {
        const res = await this.$store.dispatch("task/saveExclude", {
          planId: this.designForm.planId,
          excludes: this.handleFormateExcludes(this.holidaysData),
        });
        if (res.code != 200) {
          this.$message.error(res.msg);
          return false;
        }
        this.$message.success(this.$t("m.m55"));
        this.handleGetExcludeList();
      },
      1000 * 2,
      true
    ),
    handleFormateExcludes: function (holidays) {
      const newArr = [];
      if (holidays && holidays.length > 0) {
        holidays.forEach((item) => {
          const newItem = {
            dates:
              !item.datesArr || item.datesArr.length == 0
                ? ""
                : item.datesArr.join(","),
            remarks: item.remarks,
          };
          newArr.push(newItem);
        });
      }
      return newArr;
    },
    handleDelHoliday: async function (record, index) {
      const oldHolidays = ObjectTrans(this.holidaysData);
      oldHolidays.splice(index, 1);
      this.holidaysData = oldHolidays;
    },
    // 追加
    handleGetIncludeList: async function () {
      this.holidaysData = [];
      const res = await this.$store.dispatch("task/getIncludeList", {
        planId: this.designForm.planId,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      if (res.data && res.data.length > 0) {
        this.includeData = res.data;
      } else {
        this.includeData = [];
      }
    },
    handleAddInclude: function () {
      const oldDays = ObjectTrans(this.includeData);
      const newItem = {
        dates: "",
        remarks: "",
      };
      oldDays.push(newItem);
      this.includeData = oldDays;
    },
    handleSaveInclude: debounce(
      async function () {
        const res = await this.$store.dispatch("task/saveInclude", {
          planId: this.designForm.planId,
          includes: this.includeData,
        });
        if (res.code != 200) {
          this.$message.error(res.msg);
          return false;
        }
        this.$message.success(this.$t("m.m55"));
        this.handleGetIncludeList();
      },
      1000 * 2,
      true
    ),
    handleDelInclude: async function (record, index) {
      const oldInclude = ObjectTrans(this.includeData);
      oldInclude.splice(index, 1);
      this.includeData = oldInclude;
    },
    handleExecuteTimeChange: function (value, item) {
      if (compareTimes(value[0], value[1]) > 0) {
        this.$message.error(this.$t("m.m434"));
        this.$set(item, "time", null);
      }
    },
    handleClose: function () {
      this.activeStatus = 0;
      this.designForm = {
        taskName: "",
        sopId: "",
        rangeDate: [],
        startDate: "",
        endDate: "",
        executers: [],
        taskPermissions: [],
        activeStatus: 0,
        executeTimes: [
          {
            time: "",
          },
        ],
        taskTimes: [],
        cycleUnit: "0",
        cycleValue: "1",
        executeType: 0,
        cycleConditionArr: [],
        cycleCondition: "",
        position: "",
      };
      this.$emit("handleMonitorDrawerClose");
    },
  },
};
</script>
<style lang="scss" scoped>
.plan-ae-content::v-deep {
  .el-form-item--small .el-form-item__content {
    line-height: 1 !important;
  }
}

.plan-ae-content {
  width: 100%;
  height: 100%;
  .top {
    width: calc(100% - 3rem);
    padding: 0.625rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 0.0625rem solid #e8e8e8;

    .top-l {
      width: 100%;
    }

    .top-r {
      flex-shrink: 0;
      width: 1.25rem;
      height: 1.25rem;
      color: #8c8c8c;
    }
  }

  .formMain {
    width: calc(100% - 3rem);
    height: calc(100% - 1.5rem - 3.125rem);
    padding: 1.5rem 1.5rem 0;

    .form-m {
      width: 100%;
      height: calc(100% - 3.75rem);
      overflow: hidden;
      overflow-y: scroll;

      .executeTime {
        width: 100%;
        margin-bottom: 0.625rem;

        .executeTime-i {
          margin-top: 0.625rem;
          width: 100%;
          display: flex;

          .executeTime-i-l {
            .executeTime-i-lt {
              display: flex;
              align-items: center;

              .executeTime-i-li {
                margin-right: 5px;
              }

              &.error {
                border-color: #f56c6c;
              }
            }

            .executeTime-i-lb {
              span {
                color: #f56c6c;
                font-size: 12px;
              }
            }
          }

          .executeTime-i-m {
            margin-left: 0.625rem;
            flex-shrink: 0;
            height: 32px;
            display: flex;
            align-items: center;

            i {
              cursor: pointer;
              font-size: 1.25rem;
              color: red;
            }
          }

          .executeTime-i-r {
            flex-shrink: 0;
            margin-left: 1.875rem;
            width: 6.25rem;
          }
        }
      }
    }

    .form-b {
      width: 100%;
      height: calc(3.75rem - 1.25rem);
      padding: 0.625rem 0;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
      background: #ffffff;
    }
  }

  .holidaysMain {
    width: calc(100% - 3rem);
    height: calc(100% - 1.5rem - 3.125rem);
    padding: 1.5rem 1.5rem 0;

    .h-mid {
      width: 100%;
      height: calc(100% - 3.75rem);
      overflow: hidden;
      overflow-y: scroll;

      .m-top {
        display: flex;
        align-items: center;
        justify-content: flex-start;

        span {
          font-size: 14px;
          color: #606266;
        }
      }

      .m-mid {
        width: 100%;

        .m-mid-i {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          margin: 10px 0;

          .m-mid-il {
          }

          .m-mid-im {
          }

          .m-mid-ir {
            flex-shrink: 0;
            width: 50px;
            display: flex;
            align-items: center;
            justify-content: center;

            .el-icon-finished {
              flex-shrink: 0;
              font-size: 20px;
              color: #409eff;
              margin-right: 10px;
            }

            .el-icon-error {
              flex-shrink: 0;
              font-size: 20px;
              color: red;
            }
          }
        }
      }

      .m-bot {
        width: 100%;
        padding: 0.625rem 0;
        display: flex;
        justify-content: center;
      }
    }

    .h-bot {
      width: 100%;
      height: calc(3.75rem - 1.25rem);
      padding: 0.625rem 0;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-end;
      background: #ffffff;
    }
  }
}
</style>
