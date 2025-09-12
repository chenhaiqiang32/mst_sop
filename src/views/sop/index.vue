<template>
  <div class="sop-content">
    <div class="main">
      <div class="main-r-top">
        <div class="main-r-topl"></div>
        <div class="main-r-tm">
          <el-input
            class="team-name-input"
            ref="teamNameInput"
            v-if="editVisible"
            size="small"
            v-model="groupDetail.teamName"
            @blur="handleTeamNameBlur"
            maxlength="20"
          ></el-input>
          <template v-else>
            <span
              :class="!groupDetail.teamName ? 'noValue' : ''"
              @click="handleTeamNameEdit"
              >{{
                !groupDetail.teamName ? $t('m.m56') : groupDetail.teamName
              }}</span
            >
          </template>
        </div>
        <div class="main-r-tr">
          <el-button size="small" @click="handleCloseGroup">{{
            $t('m.m57')
          }}</el-button>
        </div>
      </div>
      <!-- 执行人 -->
      <div class="main-r-e">
        <div class="main-r-et">
          <span>{{ $t('m.m88') }}</span>
        </div>
        <div class="main-r-em">
          <div
            class="main-r-emi"
            v-for="(item, index) in executors"
            :key="`executor_${index}`"
          >
            <div class="main-r-emil">
              <i class="el-icon-folder" v-if="item.relationType == 1"></i>
              <i
                class="el-icon-coordinate"
                v-else-if="item.relationType == 2"
              ></i>
              <i class="el-icon-place" v-else-if="item.relationType == 3"></i>
              <i class="el-icon-school" v-else></i>
            </div>
            <div class="main-r-emim">
              <span>{{ item.relationName }}</span>
            </div>
            <div class="main-r-emir" @click="handleSureDelExecutor(item)">
              <i class="el-icon-error"></i>
            </div>
          </div>
          <div
            class="main-r-emi add"
            @click="handleOpenExecutor"
            v-if="this.groupDetail.teamId"
          >
            <i class="el-icon-plus"></i>
          </div>
        </div>
      </div>
      <div class="main-r-m">
        <div class="main-r-mt">
          <div class="main-r-mtl">
            <span>{{ $t('m.m58') }}</span>
          </div>
          <div class="main-r-mtr">
            <el-button
              size="mini"
              type="primary"
              round
              @click="handleAddGroupSop"
              :disabled="!this.groupDetail.teamId"
              >{{ $t('m.m59') }}</el-button
            >
          </div>
        </div>
        <el-table :data="sopListData.data" style="width: 99%" height="400">
          <el-table-column :label="$t('m.m42')" prop="sopName">
          </el-table-column>
          <el-table-column :label="$t('m.m22')" prop="masterName">
          </el-table-column>
          <el-table-column :label="$t('m.m290')" prop="createdTime">
          </el-table-column>
          <el-table-column :label="$t('m.m24')" width="120">
            <template slot-scope="scope">
              <el-button
                class="button-del"
                type="text"
                @click="handleSureDelGroupSop(scope.row)"
                >{{ $t('m.m17') }}</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <div class="t-pagination row">
          <el-pagination
            @current-change="handleGroupSopPageNumChange"
            :current-page.sync="searchSopParams.pageNum"
            :page-size="searchSopParams.pageSize"
            layout="prev, pager, next"
            :total="sopListData.total"
          >
          </el-pagination>
        </div>
      </div>
    </div>
    <el-dialog
      :title="executorDialogTitle"
      :visible.sync="executorVisible"
      v-if="executorVisible"
      :close-on-click-modal="false"
    >
      <group-executors
        :propsParams="executorPropsParams"
        @handleExecutorDialogClose="handleExecutorDialogClose"
      ></group-executors>
    </el-dialog>
    <el-dialog
      :title="$t('m.m72')"
      :visible.sync="selectSopVisible"
      v-if="selectSopVisible"
      :append-to-body="true"
    >
      <div class="search-main">
        <div class="search-m-i">
          <el-input
            v-model="searchOptions.condition"
            :placeholder="$t('m.m42')"
            @input="handleGroupSelectSop"
            clearable
          ></el-input>
        </div>
      </div>
      <el-table
        style="width: 100%"
        height="300"
        :data="selectSopList"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column property="icon" :label="$t('m.m60')" width="100">
          <template slot-scope="scope">
            <img
              class="tableIcon"
              :src="
                !scope.row.iconUrl
                  ? require('@/assets/flow/flow_default_icon.png')
                  : scope.row.iconUrl
              "
              alt=""
            />
          </template>
        </el-table-column>
        <el-table-column
          property="dataName"
          :label="$t('m.m42')"
        ></el-table-column>
      </el-table>
      <div class="scheme-table-menu">
        <el-button type="primary" size="small" @click="handleSelectSopSave">{{
          $t('m.m50')
        }}</el-button>
        <el-button size="small" @click="handleSelectSopCancel">{{
          $t('m.m129')
        }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import groupExecutors from './components/group_executor.vue'
import { ObjectTrans, objToArrForKey } from '@/utils'
export default {
  name: 'SOPMain',
  components: {
    groupExecutors
  },
  props: ['groupAePropParams'],
  data() {
    return {
      searchParams: {
        teamName: ''
      },
      editVisible: false,
      groupDetail: {
        activeStatus: 0,
        teamName: '',
        teamId: ''
      },
      executors: [],
      searchSopParams: {
        pageNum: 1,
        pageSize: 10
      },
      sopListData: {
        data: [],
        total: 0
      },
      executorDialogTitle: this.$t('m.m88'),
      executorVisible: false,
      executorPropsParams: {},
      // sop选择
      searchOptions: {
        condition: ''
      },
      selectSopList: [],
      currentSelectSop: [],
      selectSopVisible: false
    }
  },
  created() {
    this.handleInit()
  },
  mounted() {},
  methods: {
    handleInit: async function () {
      this.groupDetail = ObjectTrans(this.groupAePropParams)
      if (!this.groupDetail.teamId) {
        // 新增
        this.handleTeamNameEdit()
      } else {
        this.editVisible = false
        this.handleGroupExecutor()
        this.handleGroupSop()
      }
    },
    handleTeamNameEdit: function () {
      const that = this
      this.editVisible = true
      this.$nextTick(() => {
        that.$refs.teamNameInput.focus({
          cursor: 'end' // 聚焦在文本的开始位置
        })
      })
    },
    handleTeamNameBlur: function () {
      if (!this.groupDetail.teamName) {
        this.editVisible = false
        return false
      }
      this.handleTeamNameEnter()
    },
    handleTeamNameEnter: async function () {
      let res
      if (!this.groupDetail.teamId) {
        res = await this.$store.dispatch('sop/addGroup', {
          activeStatus: this.groupDetail.activeStatus,
          teamName: this.groupDetail.teamName
        })
      } else {
        res = await this.$store.dispatch('sop/updateGroup', {
          id: this.groupDetail.teamId,
          data: {
            activeStatus: this.groupDetail.activeStatus,
            teamName: this.groupDetail.teamName
          }
        })
      }
      if (res.code != 200) {
        this.$message.error(res.msg)
        this.handleTeamNameEdit()
        return false
      }
      this.$message.success(this.$t('m.m55'))
      this.groupDetail = res.data
      this.editVisible = false
    },
    showExecutorIcon: function (record) {
      let icon
      switch (record.type) {
        case 0:
          icon = 'el-icon-school'
          break
        case 1:
          icon = 'el-icon-folder'
          break
        case 2:
          icon = 'el-icon-coordinate'
          break
      }
      return icon
    },
    // 获取执行人
    handleGroupExecutor: async function () {
      if (!this.groupDetail.teamId) {
        return false
      }
      const res = await this.$store.dispatch('sop/getGroupExecutorList', {
        teamId: this.groupDetail.teamId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.executors = res.data
    },
    handleSearchGroupSop: function () {
      this.$set(this.searchSopParams, 'pageNum', 1)
      this.handleGroupSop()
    },
    // 获取sop
    handleGroupSop: async function () {
      if (!this.groupDetail.teamId) {
        return false
      }
      const res = await this.$store.dispatch('sop/getGroupSopList', {
        pageNum: this.searchSopParams.pageNum,
        pageSize: this.searchSopParams.pageSize,
        teamId: this.groupDetail.teamId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.sopListData = res.data
    },
    handleGroupSopPageNumChange: function (pageNum) {
      this.$set(this.searchSopParams, 'pageNum', pageNum)
      this.handleGroupSop()
    },
    // 显示执行人Dialog
    handleOpenExecutor: function () {
      if (!this.groupDetail.teamId) {
        this.$message.error(this.$t('m.m61'))
        return false
      }
      console.log(this.groupDetail)
      this.executorPropsParams = ObjectTrans(this.groupDetail)
      if (this.executors && this.executors.length > 0) {
        this.$set(this.executorPropsParams, 'permissions', this.executors)
      }
      this.executorVisible = true
    },
    // 关闭执行人Dialog
    handleExecutorDialogClose: function () {
      this.executorVisible = false
      this.executorPropsParams = {}
      this.handleGroupExecutor()
    },
    // 删除执行人
    handleSureDelExecutor: function (content) {
      const that = this
      console.log(content)
      this.$confirm(this.$t('m.m62'), this.$t('m.m180'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleDelExecutor(content)
        })
        .catch(() => {})
    },
    handleDelExecutor: async function (content) {
      const res = await this.$store.dispatch('sop/delGroupExecutor', {
        permissionId: content.permissionId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m35'))
      this.handleGroupExecutor()
    },
    handleMenuParams: function (row, command) {
      return {
        row,
        command
      }
    },
    handleAddGroupSop: function () {
      if (!this.groupDetail.teamId) {
        this.$message.error(this.$t('m.m61'))
        return false
      }
      this.selectSopVisible = true
      this.handleGroupSelectSop()
    },
    handleGroupSelectSop: async function () {
      const res = await this.$store.dispatch('sop/getSelectSopList', {
        ids: '',
        dataName: this.searchOptions.condition
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.selectSopList = res.data
    },

    handleSelectionChange: function (val) {
      this.currentSelectSop = objToArrForKey(val, 'dataId')
    },
    handleSelectSopSave: async function () {
      const res = await this.$store.dispatch('sop/addGroupSop', {
        teamId: this.groupDetail.teamId,
        data: {
          sopIds: this.currentSelectSop
        }
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.handleSelectSopCancel()
    },
    handleSelectSopCancel: function () {
      this.selectSopVisible = false
      this.handleSearchGroupSop()
    },
    // 查看记录
    handleCheckDetail: function (record) {},
    handleSureDelGroupSop: function (record) {
      const that = this
      this.$confirm(this.$t('m.m63'), this.$t('m.m180'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleDelGroupSop(record)
        })
        .catch(() => {})
    },
    handleDelGroupSop: async function (record) {
      const res = await this.$store.dispatch('sop/delGroupSop', {
        relationId: record.relationId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m35'))
      this.handleGroupSop()
    },
    handleCloseGroup: function () {
      this.groupDetail = {
        activeStatus: 0,
        teamName: '',
        teamId: ''
      }
      this.executors = []
      this.searchSopParams = {
        pageNum: 1,
        pageSize: 10
      }
      this.sopListData = {
        data: [],
        total: 0
      }
      this.$emit('handleDrawerClose')
    }
  }
}
</script>
<style lang="scss" scoped>
.sop-content {
  width: 100%;
  height: 100%;
  .main {
    height: calc(100% - 4.0625rem - 0.625rem);
    width: calc(100% - 5rem);
    overflow: hidden;
    overflow-y: scroll;
    padding: 0 2.5rem;
    .main-r-top {
      width: 100%;
      height: 3.125rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .main-r-tm {
        span {
          &.noValue {
            color: rgb(102, 99, 99);
          }
        }
      }
    }
    .main-r-e {
      width: 100%;
      .main-r-et {
        font-size: 15px;
        color: rgb(50, 49, 49);
      }
      .main-r-em {
        width: 100%;
        margin-top: 0.625rem;
        display: flex;
        flex-wrap: wrap;
        .main-r-emi {
          flex-shrink: 0;
          min-width: 80px;
          height: 40px;
          margin: 0.3125rem;
          background-color: rgb(255, 255, 255);
          box-shadow: rgb(0 0 0 / 8%) 0px 0.125rem 0.25rem 0px;
          border-radius: 0.25rem;
          padding: 0 0.625rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          &.add {
            cursor: pointer;
            justify-content: center;
          }
          .main-r-emil {
            flex-shrink: 0;
          }
          .main-r-emim {
            margin: 0 4px;
            span {
              font-size: 14px;
              color: rgb(84, 83, 83);
            }
          }
          .main-r-emir {
            position: absolute;
            top: -5px;
            right: -5px;
            cursor: pointer;
            color: red;
          }
        }
      }
    }
    .main-r-m {
      width: 100%;
      margin-top: 20px;
      .main-r-mt {
        font-size: 15px;
        color: rgb(50, 49, 49);
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .main-r-mtl {
          display: flex;
          justify-content: flex-start;
        }
        .main-r-mtr {
          display: flex;
          justify-content: flex-end;
        }
      }
    }
  }
}
</style>
