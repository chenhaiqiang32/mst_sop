<template>
  <div class="flow-main">
    <div class="flow-main-m wsl-hide-scroll">
      <div class="flow-mt">
        <div class="flow-mtl">
          <div class="flow-mtli" :class="flowStatusActive == item.value ? 'active' : ''"
            v-for="(item, index) in flowStatusList" :key="index" @click="handleSelectFlowStatus(item)">
            <span>{{ item.label }}</span>
          </div>
        </div>
        <div class="flow-mtr">
          <el-input v-model="flowSearchParams.condition" :placeholder="$t('m.m2')"
            @input="handleSearchUnpublishFlowData" clearable></el-input>
        </div>
      </div>
      <div class="flow-mm" ref="mainContent">
        <el-table
          v-loading="tableSpin"
          row-key="sopId"
          ref="multipleTable" tooltip-effect="dark" :height="tableHeight"
          @selection-change="handleSelectionChange" :data="flowListData.data"
          @cell-mouse-enter="handleTableCellMouseEnter" @cell-mouse-leave="handleTableCellMouseLeave"
          @row-click="handleRowClick">
          <el-table-column type="selection" width="55">
            <template slot="header">
              <span>{{ $t("m.m69") }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="iconUrl" :label="$t('m.m20')" width="80">
            <template slot-scope="scope">
              <div class="table-m">
                <img class="table-icon" :src="scope.row.iconUrl
                  ? scope.row.iconUrl
                  : require('@/assets/flow/flow_default_icon.png')
                  " alt="" />
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="sopName" :label="$t('m.m21')" min-width="200">
            <template slot-scope="scope">
              <div class="table-name">
                <span @click.stop="handleOpenSopDetail(scope.row)">{{
                  scope.row.sopName
                }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="keyWords" :label="$t('m.m264')" min-width="100">
            <template slot-scope="scope">
              <el-tooltip effect="dark" :content="item" placement="bottom" v-for="(item, index) in scope.row.keyWords"
                :key="`keyword_${index}`">
                <el-tag size="small" class="table-tag">
                  {{ item }}
                </el-tag>
              </el-tooltip>
            </template>
          </el-table-column>
          <!-- <el-table-column prop="voidArImageUrl" :label="$t('m.m330')" width="150">
            <template slot-scope="scope" v-if="scope.row.voidArImageUrl">
              <div class="table-m" @click.stop="handleOpenCheckARImage(scope.row.voidArImageUrl)">
                <img class="table-icon" :src="scope.row.voidArImageUrl" alt="" />
              </div>
            </template>
          </el-table-column> -->
          <el-table-column prop="masterName" :label="$t('m.m22')" width="120">
          </el-table-column>
          <el-table-column :label="$t('m.m373')" width="120">
            <template slot-scope="scope">
              <span>{{ showUserPermission(scope.row.permissionType) }}</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('m.m374')" width="280">
            <template slot-scope="scope">
              <div class="ef-tooltar-rl" v-if="scope.row.permissionUserInfoList">
                <template v-for="(item, index) in scope.row.permissionUserInfoList">
                  <div class="ef-tooltar-rli" :key="`permission_item_${index}`" v-if="
                    index <=
                    (scope.row.permissionUserInfoList.length > 1
                      ? 0
                      : scope.row.permissionUserInfoList.length)
                  ">
                    <el-tooltip class="tree-node-mr" effect="dark" :content="showPermissionUserLabel(item)"
                      placement="top">
                      <div class="ef-tooltar-rli-b">
                        <div class="ef-tooltar-rli-bt">
                          <img :src="showIcon(item)" alt="" />
                          <div class="ef-tooltar-rl-fix" :class="`bg-color-${(index % 6) + 1}`"></div>
                        </div>
                        <div class="ef-tooltar-rli-bb">
                          <span>{{ item.relationName }}</span>
                        </div>
                      </div>
                    </el-tooltip>
                  </div>
                </template>
                <el-popover placement="bottom" width="200" trigger="hover"
                  v-if="scope.row.permissionUserInfoList.length > 1">
                  <div class="permission-main">
                    <div class="permission-m-i" v-for="(item, index) in scope.row.permissionUserInfoList"
                      :key="`permission_m_i_${index}`">
                      <div class="permission-m-il">
                        <img :src="showIcon(item)" alt="" />
                        <div class="permission-m-il-fix" :class="`bg-color-${(index % 6) + 1}`"></div>
                      </div>
                      <div class="permission-m-im">
                        <div class="permission-m-imt">
                          <span>{{ item.relationName }} </span>
                        </div>
                        <div class="permission-m-imb">
                          <span>{{
                            showUserPermission(item.permissionType)
                          }}</span>
                        </div>
                      </div>
                      <div class="permission-m-ir">
                        <span></span>
                      </div>
                    </div>
                  </div>
                  <div class="ef-tooltar-rlm more" slot="reference">
                    <i class="el-icon-arrow-right"></i>
                  </div>
                </el-popover>
              </div>
            </template>
          </el-table-column>
          <el-table-column fixed="right" :label="$t('m.m91')" width="120">
            <template slot-scope="scope">
              <div class="table-menu">
                <el-button
                  class="table-menu-btn"
                  type="primary"
                  size="mini"
                  @click.native.stop="handleAudit(scope.row)"
                >
                  {{ $t("m.m497") }}
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
        <div class="t-pagination column" ref="paginationContent">
          <div class="t-pagination-main">
            <el-pagination @size-change="handleSizeSopChange" @current-change="handleCurrentSopChange"
              :current-page.sync="flowSearchParams.pageNum" :page-size="flowSearchParams.pageSize"
              layout="prev, pager, next" :total="flowListData.total">
            </el-pagination>
          </div>
        </div>
      </div>
    </div>

    <el-dialog :title="$t('m.m10')" :visible.sync="editVisible" v-if="editVisible" :close-on-click-modal="false">
      <flow-edit :propsParams="propsParams" @handleCloseEdit="handleCloseEdit"></flow-edit>
    </el-dialog>
    <el-dialog :title="$t('m.m28')" :visible.sync="operatorVisible" v-if="operatorVisible"
      :close-on-click-modal="false">
      <flow-operator :propsParams="propsParams" @handleOperatorClose="handleOperatorClose"></flow-operator>
    </el-dialog>
    <!-- Ar识别图 -->
    <!-- <el-dialog :title="$t('m.m330')" :visible.sync="arPicVisible" v-if="arPicVisible" :close-on-click-modal="false">
      <flow-ar-pic :propsParams="propsParams" @handleARPictureClose="handleARPictureClose"></flow-ar-pic>
    </el-dialog> -->
    <!-- 转移权限 -->
    <el-dialog :title="`${$t('m.m366')}`" width="25rem" :visible.sync="permissionMoveDialogVisible"
      v-if="permissionMoveDialogVisible" :close-on-click-modal="false">
      <flow-permission-move-vue :flowCreatePermissionParams="propsParams" :commandEvent="`handlePermissionMoveClose`"
        @handlePermissionMoveClose="handlePermissionMoveClose"></flow-permission-move-vue>
    </el-dialog>
    <el-dialog class="permissionDialog" :title="$t('m.m358')" :visible.sync="permissionVisible" width="31.25rem"
      v-if="permissionVisible" :close-on-click-modal="false" @close="handleSharePermissionClose">
      <flow-permission :propsParams="propsParams"
        @handleSharePermissionClose="handleSharePermissionClose"></flow-permission>
    </el-dialog>

    <!-- 审核弹窗 -->
    <el-dialog
      :title="$t('m.m497')"
      :visible.sync="auditDialogVisible"
      width="520px"
      v-if="auditDialogVisible"
      :close-on-click-modal="false"
      @close="handleAuditDialogClose"
      class="audit-dialog"
      :show-close="false"
    >
      <div class="audit-dialog-content">
        <!-- 审核信息卡片 -->
        <div class="audit-info-card" v-if="currentAuditRow">
          <div class="audit-info-header">
            <div class="audit-icon">
              <i class="el-icon-document"></i>
            </div>
            <div class="audit-info-text">
              <h4 class="audit-title">{{ currentAuditRow.sopName }}</h4>
              <p class="audit-subtitle">{{ $t('m.m22') }}: {{ currentAuditRow.masterName }}</p>
            </div>
          </div>
        </div>

        <!-- 审核表单 -->
        <div class="audit-form-section">
          <div class="audit-form-item">
            <label class="audit-label">
              <i class="el-icon-edit-outline"></i>
              {{ $t('m.m498') }}
            </label>
            <el-input
              v-model="auditForm.approvalRemark"
              type="textarea"
              :rows="4"
              :placeholder="$t('m.m499')"
              maxlength="500"
              show-word-limit
              class="audit-textarea"
            ></el-input>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="audit-actions">
          <div class="audit-buttons">
            <el-button
              @click="handleAuditDialogClose"
              size="medium"
              class="cancel-btn"
            >
              <i class="el-icon-close"></i>
              {{ $t('m.m129') }}
            </el-button>
            <el-button
              type="danger"
              @click="handleAuditReject"
              size="medium"
              :loading="auditLoading"
              class="reject-btn"
            >
              <i class="el-icon-circle-close" v-if="!auditLoading"></i>
              {{ $t('m.m500') }}
            </el-button>
            <el-button
              type="primary"
              @click="handleAuditApprove"
              size="medium"
              :loading="auditLoading"
              class="approve-btn"
            >
              <i class="el-icon-circle-check" v-if="!auditLoading"></i>
              {{ $t('m.m501') }}
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  ObjectTrans,
  objToArrForKey,
  sleep,
  formatTYBTimestamp
} from '@/utils';
import flowEdit from '@/views/flow/components/flowEdit.vue';
import flowOperator from '@/views/flow/components/flowOperator.vue';
import flowArPic from '@/views/flow/components/flowAr.vue';
import flowPermission from '@/views/flow/components/flowPermission.vue';
import flowPermissionMoveVue from '@/views/flow/components/flowPermissionMove.vue';
import { setToken, setTokenHead, getToken, getUserInfo } from '@/utils/auth';
import { getWujieWindow, isWujie, openWujieWindow } from '@/utils/wujie';
export default {
  name: 'unPublished',
  data() {
    return {
      tableSpin: false,
      flowSearchParams: {
        pageNum: 1,
        pageSize: 20,
        condition: ''
      },
      flowStatusActive: '2', // 0: 未发布 1: 审核中 2: 审核通过 3: 审核拒绝
      flowListData: {},
      propsParams: null,
      editVisible: false,
      operatorVisible: false,
      permissionVisible: false,
      arPicVisible: false,
      menuDropdownVisible: false,
      permissionMoveDialogVisible: false,
      mouseActive: false,
      tableHeight: 0,
      tableCellMouseRow: null,
      multipleSelection: [],
      // 审核相关数据
      auditDialogVisible: false,
      auditLoading: false,
      auditForm: {
        approvalRemark: '',
        approvalResult: null
      },
      currentAuditRow: null
    };
  },
  components: {
    flowEdit,
    flowOperator,
    flowArPic,
    flowPermission,
    flowPermissionMoveVue
  },
  computed: {
    flowStatusList() {
      return [
        {
          label: this.$t('m.m491'),
          value: '0'
        }
        // 如果以后需要添加更多状态：
        // {
        //   label: this.$t("m.m8"),
        //   value: "1",
        // },
      ];
    },
    shareBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].permissionType == -1 ||
          this.multipleSelection[0].permissionType === 0
        ) {
          return true;
        }
      }
      return false;
    },
    sopEditBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].permissionType != 2 &&
          this.multipleSelection[0].sopStatus === 0
        ) {
          return true;
        }
      }
      return false;
    },
    sopArMarkerBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (this.multipleSelection[0].permissionType != 2) {
          return true;
        }
      }
      return false;
    },
    sopTestPublishBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].sopStatus === 0 &&
          this.multipleSelection[0].permissionType != 2
        ) {
          return true;
        }
      }
      return false;
    },
    sopPublishBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].sopStatus === 0 &&
          this.multipleSelection[0].permissionType != 2
        ) {
          return true;
        }
      }
      return false;
    },
    sopCopyBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (this.multipleSelection[0].permissionType != 2) {
          return true;
        }
      }
      return false;
    },
    permissionMoveVisible: function () {
      const userInfoStr = getUserInfo();
      let userInfo
      if (typeof userInfoStr === 'string') {
        userInfo = JSON.parse(userInfoStr)
      } else {
        userInfo = userInfoStr
      }
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].masterId ==
          userInfo?.userId
        ) {
          return true;
        }
      }
      return false;
    },
    batchDelVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length > 1) {
        const noEditPermission = this.multipleSelection.filter((item) => {
          return item.permissionType == 2 || item.sopStatus !== 0;
        });
        if (noEditPermission && noEditPermission.length > 0) {
          return false;
        } else {
          return true;
        }
      }
      return false;
    },
    delVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].permissionType != 2 &&
          this.multipleSelection[0].sopStatus === 0
        ) {
          return true;
        }
      }
      return false;
    },
    unpublishSopVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length > 0) {
        const noPermission = ObjectTrans(this.multipleSelection).filter(
          (item) => {
            return item.permissionType == 2 || item.sopStatus === 0;
          }
        );
        if (noPermission && noPermission.length > 0) {
          return false;
        } else {
          return true;
        }
      }
      return false;
    }
  },
  watch: {
    multipleSelection: {
      handler() {
        this.$nextTick(() => {
          this.setTableHeight();
        });
      },
      immediate: true
    }
  },
  created() { },
  async mounted() {
    // 监听窗口大小变化，动态调整 el-table 的高度
    window.addEventListener('resize', this.setTableHeight);
    // 监听来自子窗口的审核完成消息
    console.log('设置审核完成消息监听器')
    window.addEventListener('message', this.handleAuditCompletedMessage);
    await sleep(1000 * 1);
    const token = getToken();
    console.log('unpublished', token);
    if (!token) {
      return;
    }
    this.handleSearchUnpublishFlowData();
    this.setTableHeight();
  },
  methods: {
    showIcon: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require('@/assets/permission/dept.png');
      } else {
        return !row.iconUrl
          ? require('@/assets/image/layout/psn_default_icon.png')
          : row.iconUrl;
      }
    },
    showPermissionUserLabel: function (row) {
      if (row.permissionType == -1) {
        return `${row.relationName} ${this.$t('m.m22')}`;
      } else if (row.permissionType === 0) {
        return `${row.relationName} ${this.$t('m.m359')}`;
      } else if (row.permissionType === 1) {
        return `${row.relationName} ${this.$t('m.m360')}`;
      } else if (row.permissionType === 2) {
        return `${row.relationName} ${this.$t('m.m361')}`;
      } else {
        return '';
      }
    },
    setTableHeight() {
      if (this.$refs.paginationContent) {
        // 获取容器 A 的高度
        const containerAHeight = this.$refs.paginationContent.offsetHeight;
        if (this.$refs.mainContent) {
          // 获取屏幕可视区域的高度
          const screenHeight = this.$refs.mainContent.offsetHeight;

          // 设置 el-table 的高度为屏幕高度减去容器 A 的高度
          this.$nextTick(() => {
            this.tableHeight = screenHeight - containerAHeight;
          });
        }
      }
    },
    handleShowDateTime: function (date) {
      if (!date) {
        return '-';
      }
      return formatTYBTimestamp(
        Date.parse(date),
        this.$t('m.m355'),
        this.$t('m.m356'),
        this.$t('m.m357')
      );
    },
    handleSearchUnpublishFlowData: function () {
      this.$set(this.flowSearchParams, 'pageNum', 1);
      this.handleCheckFlowList();
    },
    handleInitLoadData: function () {
      this.handleCheckFlowList();
    },
    // 未发布-获取流程数据集
    handleCheckFlowList: async function () {
      this.tableSpin = true;
      const that = this;
      const res = await this.$store.dispatch('flow/getFlowList', {
        pageNum: this.flowSearchParams.pageNum,
        pageSize: this.flowSearchParams.pageSize,
        menuType: '0',
        sopStatus: this.flowStatusActive,
        sopName: this.flowSearchParams.condition,
        masterId: ''
      });
      if (res.code == 200) {
        this.$set(this.flowListData, 'data', res.data.data);
        this.$set(this.flowListData, 'total', res.data.total);
      } else {
        this.$message.error(res.msg);
      }
      this.tableSpin = false;
    },
    handleSizeSopChange: function (pageSize) {
      this.$set(this.flowSearchParams, 'pageNum', 1);
      this.$set(this.flowSearchParams, 'pageSize', pageSize);
      this.handleCheckFlowList();
    },
    handleCurrentSopChange: function (pageNum) {
      this.$set(this.flowSearchParams, 'pageNum', pageNum);
      this.handleCheckFlowList();
    },
    // 未发布-选择流程状态
    handleSelectFlowStatus: function (row) {
      this.flowStatusActive = row.value;
      this.handleCheckFlowList();
    },
    // 流程下拉进行
    handleDropdownSelect: function (command, data) {
      if (command == 'stars') {
        this.handleCheckFlowList();
      } else if (command == 'cancelStars') {
        this.handleCheckFlowList();
      } else if (command == 'edit') {
        this.handleSopEdit(data);
      } else if (command == 'permission') {
        this.handleSharePermission(data);
      } else if (command == 'ar_pic') {
        this.handleArPic(command, data);
      } else if (command == 'test_publish') {
        this.handleTestPublish(data);
      } else if (command == 'publish') {
        this.handlePublish(data);
      } else if (command == 'del' || command == 'destroy') {
        this.handleCheckFlowList(data);
      }
    },
    handleSetCollect: async function (content) {
      const res = await this.$store.dispatch('flow/updateCollect', {
        sopId: content.sopId
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t('m.m36'));
      this.handleInitLoadData();
    },
    // 取消星标
    handleCancelSetCollect: async function (content) {
      const res = await this.$store.dispatch('flow/cancelCollect', {
        sopId: content.sopId
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t('m.m37'));
      this.handleInitLoadData();
    },
    handleSopEdit: function (data) {
      this.editVisible = true;
      this.propsParams = data;
    },
    handleCloseSopEdit: function () {
      this.editVisible = false;
      this.propsParams = null;
      this.handleInitLoadData();
    },
    handleSharePermission: function (content) {
      this.permissionVisible = true;
      this.propsParams = content;
    },
    handleARPictureClose: function () {
      this.arPicVisible = false;
      this.propsParams = null;
      this.handleInitLoadData();
    },
    handleSelectAllRow: function (eType) {
      if (eType == 'clear') {
        this.$refs.multipleTable.clearSelection();
      } else if (eType == 'all') {
        this.$refs.multipleTable.toggleAllSelection();
      }
    },
    handleBMSharePermission: function () {
      this.handleSharePermission(this.multipleSelection[0]);
    },
    handleBMSopEdit: function () {
      this.handleSopEdit(this.multipleSelection[0]);
    },
    handleBMSopArMarker: function () {
      this.handleArPic('ar_pic', this.multipleSelection[0]);
    },
    handleBMTestPublish: function () {
      this.handleTestPublish(this.multipleSelection[0]);
    },
    handleBMPublish: function () {
      this.handlePublish(this.multipleSelection[0]);
    },
    handleBMSopCopy: function () {
      this.$confirm(this.$t('m.m29'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          this.handleCopyFlow(this.multipleSelection[0]);
        })
        .catch(() => { });
    },
    // 复制流程
    handleCopyFlow: async function (content) {
      const res = await this.$store.dispatch('flow/copyFlow', {
        id: content.sopId
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m33'));
        this.handleInitLoadData();
      } else {
        this.$message.error(res.msg);
      }
    },
    // 流程AR
    handleArPic: function (command, content) {
      this.arPicVisible = true;
      this.propsParams = {
        command,
        params: content
      };
    },
    // 测试发布
    handleTestPublish: function (content) {
      this.operatorVisible = true;
      this.propsParams = {
        type: 'test',
        params: content
      };
    },
    // 正式发布
    handlePublish: function (content) {
      this.operatorVisible = true;
      this.propsParams = {
        type: 'publish',
        params: content
      };
    },
    handleCloseEdit: function () {
      this.editVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      this.handleInitLoadData();
    },
    handleOperatorClose: function () {
      this.operatorVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      this.handleInitLoadData();
    },
    handleSharePermissionClose: function () {
      this.permissionVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      this.handleInitLoadData();
    },
    handlePermissionMove: function () {
      this.permissionMoveDialogVisible = true;
      this.propsParams = this.multipleSelection[0];
    },
    handlePermissionMoveClose: function () {
      this.permissionMoveDialogVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      this.handleInitLoadData();
    },
    handleConfirmBatchDelSop: function () {
      this.$confirm(this.$t('m.m63'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          this.handleBatchDelSop();
        })
        .catch(() => { });
    },
    handleBatchDelSop: async function () {
      const ids = objToArrForKey(this.multipleSelection, 'sopId');
      const res = await this.$store.dispatch('flow/batchDelSop', {
        ids
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t('m.m81'));
      this.handleInitLoadData();
    },
    handleConfirmDelSop: function () {
      this.$confirm(this.$t('m.m63'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          this.handleDelSop();
        })
        .catch(() => { });
    },
    handleConfirmUnpublishSop: async function () {
      this.$confirm(this.$t('m.m380'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          this.handleUnpublishSop();
        })
        .catch(() => { });
    },
    handleUnpublishSop: async function () {
      const ids = objToArrForKey(this.multipleSelection, 'sopId');
      const res = await this.$store.dispatch('flow/sopBatchDestroyFolder', {
        ids
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m34'));
        this.handleInitLoadData();
      } else {
        this.$message.error(res.msg);
      }
    },
    handleDelSop: async function () {
      const res = await this.$store.dispatch('flow/delFlow', {
        id: this.multipleSelection[0].sopId
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m35'));
        this.handleInitLoadData();
      } else {
        this.$message.error(res.msg);
      }
    },
    // 流程多选
    handleSelectionChange: function (val) {
      console.log(val);
      this.multipleSelection = val;
    },
    handleTableCellMouseEnter: function (val) {
      this.tableCellMouseRow = val;
    },
    handleTableCellMouseLeave: function () {
      this.tableCellMouseRow = null;
    },
    showUserPermission: function (permissionType) {
      if (permissionType == -1) {
        return this.$t('m.m22');
      } else if (permissionType === 0) {
        return this.$t('m.m359');
      } else if (permissionType === 1) {
        return this.$t('m.m360');
      } else if (permissionType === 2) {
        return this.$t('m.m361');
      }
    },
    handleOpenSopDetail: async function (row) {
      if (row.sopStatus === 0) {
        if (row.permissionType == 2) {
          this.handleLookSop(row);
        } else {
          const res = await this.$store.dispatch('sop/checkSopIsCanEdit', {
            sopCode: row.sopCode,
            type: 0
          });
          if (res.code != 200) {
            this.$message.error(res.msg);
            return false;
          }
          this.handleProcessDesign(row);
        }
      } else {
        this.handleLookSop(row);
      }
    },
    handleRowClick: function (row) {
      const muliList = ObjectTrans(this.multipleSelection);
      const sopIndex = muliList.findIndex((item) => item.sopId == row.sopId);
      if (sopIndex != -1) {
        muliList.splice(sopIndex, 1);
      } else {
        muliList.push(row);
      }
      this.$refs.multipleTable.toggleRowSelection(row);
      this.$nextTick(() => {
        this.multipleSelection = muliList;
      });
    },
    // 查看流程
    handleLookSop: async function (content) {
      if (!content.sopId) {
        return false;
      }
      // const res = await this.$store.dispatch('flow/getFlowDetail', {
      //   id: content.sopId
      // })
      // if (res.code != 200) {
      //   this.$message.error(res.msg)
      //   return false
      // }
      // this.$store.commit('flow/SET_FLOWDATA', res.data)
      const routeUrl = this.$router.resolve({
        path: '/FlowLook',
        query: {
          type: 'sop_look',
          id: content.sopId,
          sopStatus: content.sopStatus
        }
      });
      if (isWujie()) {
        openWujieWindow({
          routeUrl: routeUrl.href,
          appId: 'sop',
          target: '_blank'
        })
      } else {
        window.open(routeUrl.href, '_blank');
      }
    },
    // 流程设计
    handleProcessDesign: async function (content) {
      if (!content.sopId) {
        return false;
      }
      // const res = await this.$store.dispatch('flow/getFlowDetail', {
      //   id: content.sopId
      // })
      // if (res.code != 200) {
      //   this.$message.error(res.msg)
      //   return false
      // }
      // this.$store.commit('flow/SET_FLOWDATA', res.data)
      if (isWujie()) {
        this.$router.push({
          path: '/FlowAdd',
          query: {
            type: 'sop_edit',
            id: content.sopId
          }
        })
      } else {
        const routeUrl = this.$router.resolve({
          path: '/FlowAdd',
          query: {
            type: 'sop_edit',
            id: content.sopId
          }
        });
        window.open(routeUrl.href, '_self');
      }
    },
    handleOpenCheckARImage: function (url) {
      if (!url) {
        return false;
      }
      const globalWindows = getWujieWindow();
      globalWindows.open(url, '_blank');
    },
    // 审核相关方法
    handleAudit: function (row) {
      this.currentAuditRow = row;
      this.auditForm.approvalRemark = '';
      this.auditForm.approvalResult = null;
      this.auditDialogVisible = true;
    },
    handleAuditDialogClose: function () {
      this.auditDialogVisible = false;
      this.currentAuditRow = null;
      this.auditForm.approvalRemark = '';
      this.auditForm.approvalResult = null;
    },
    handleAuditApprove: function () {
      this.auditForm.approvalResult = 1;
      this.submitAudit();
    },
    handleAuditReject: function () {
      this.auditForm.approvalResult = 0;
      this.submitAudit();
    },
    submitAudit: async function () {
      if (!this.currentAuditRow) {
        this.$message.error('审核数据异常');
        return;
      }

      this.auditLoading = true;
      try {
        const res = await this.$store.dispatch('flow/approvalFlow', {
          sopId: this.currentAuditRow.sopId,
          approvalRemark: this.auditForm.approvalRemark,
          approvalResult: this.auditForm.approvalResult
        });

        if (res.code === 200) {
          this.$message.success(this.auditForm.approvalResult === 1 ? '审核通过' : '审核拒绝');
          this.handleAuditDialogClose();
          this.handleInitLoadData();
        } else {
          this.$message.error(res.msg || '审核失败');
        }
      } catch (error) {
        this.$message.error('审核失败');
        console.error('审核失败:', error);
      } finally {
        this.auditLoading = false;
      }
    },
    // 处理来自子窗口的审核完成消息
    handleAuditCompletedMessage: function (event) {
      console.log('收到来自子窗口的消息:', event.data);
      if (event.data && event.data.type === 'audit-completed') {
        console.log('收到审核完成消息，开始刷新数据');
        this.handleInitLoadData();
      }
    }
  },
  beforeDestroy() {
    // 移除消息监听器
    window.removeEventListener('message', this.handleAuditCompletedMessage);
    // 移除窗口大小变化监听器
    window.removeEventListener('resize', this.setTableHeight);
  }
};
</script>

<style lang="scss" scoped>
.flow-main {
  height: calc(100% - 1.75rem);
  width: 100%;
  padding: 1.75rem 0 0;

  .flow-main-t {
    width: 100%;
    height: 2.25rem;
    display: flex;
    align-items: center;
    justify-content: flex-start;

    span {
      font-size: 0.875rem;
      color: rgb(31, 41, 46);
    }
  }

  .flow-main-m {
    width: calc(100% - 1.5rem);
    height: calc(100% - 2.25rem);
    background: #ffffff;
    box-shadow: 0 0.25rem 0.8125rem 0 rgba(174, 174, 174, 0.25);
    border-radius: 0.3125rem;
    padding: 0 0.75rem;

    .flow-mt {
      width: 100%;
      height: 3.75rem;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;

      .flow-mtl {
        flex-shrink: 0;
        display: flex;
        flex-direction: row;
        align-items: center;

        .flow-mtli {
          margin-right: 0.9375rem;
          cursor: pointer;

          span {
            font-size: 0.875rem;
            color: rgb(65, 80, 88);
          }

          &.active {
            border-bottom: 0.125rem solid rgb(31, 41, 46);
            transition: all 0.15s ease-out 0s;

            span {
              font-weight: 500;
              color: rgb(31, 41, 46);
            }
          }
        }
      }
    }

    .flow-mm {
      width: 100%;
      height: calc(100% - 3.75rem);

      .table-m {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 0.3125rem;
        display: flex;
        align-items: center;
        justify-content: center;

        .table-icon {
          flex-shrink: 0;
          width: 1.625rem;
          height: 1.625rem;
          border-radius: 0.5rem;
          object-fit: contain;
        }
      }

      .table-tag {
        margin: 0 0.3125rem;
        max-width: 80px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        cursor: pointer;
      }

      .unpublished {
        color: #df720e;
      }

      .published {
        color: #19c12a;
      }

      .table-name {
        display: flex;
        align-items: center;
        cursor: pointer;

        span {
          &:hover {
            color: #2883fb;
          }
        }

        .table-n-r {
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-left: 0.3125rem;
          width: 1.5rem;
          height: 1.5rem;

          border-radius: 0.25rem;

          img {
            width: 0.875rem;
            height: 0.875rem;
          }

          &:hover {
            background: #dbedff;
          }
        }
      }

      .table-menu {
        cursor: pointer;
        // padding-left: 0.375rem;
        display: flex;
        align-items:start;

        .table-menu-btn {
          // margin-left: 1.25rem;
        }
      }

      .flow-mmi {
        flex-shrink: 0;

        .flow-mmim {
          width: 8.75rem;
          cursor: pointer;

          .flow-mmim-i {
            flex-shrink: 0;
            width: 100%;
            height: 6.25rem;
            background-color: rgb(255, 255, 255);
            box-shadow: rgb(0 0 0 / 8%) 0px 2px 4px 0px;
            margin-bottom: 0.3125rem;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 0.5rem;
            position: relative;

            img {
              flex-shrink: 0;
              width: 2.5rem;
              height: 2.5rem;
            }

            .dialog-menu {
              width: 100%;
              height: 100%;
              position: absolute;
              top: 0;
              left: 0;
              background: rgb(226, 229, 231);
              display: flex;
              border-radius: 0.5rem;
              justify-content: space-between;

              .dialog-menu-i {
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;

                i {
                  font-size: 1.25rem;
                }

                &:hover {
                  background: rgb(215, 216, 217);
                }

                &:first-child {
                  border-radius: 0.5rem 0 0 0.5rem;
                }

                &:last-child {
                  border-radius: 0 0.5rem 0.5rem 0;
                }

                &.one {
                  &:first-child {
                    border-radius: 0.5rem;
                  }

                  &:last-child {
                    border-radius: 0.5rem;
                  }
                }

                .el-dropdown-link {
                  width: 100%;
                  height: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
              }
            }
          }

          .flow-mmim-l {
            flex-shrink: 0;
            width: 100%;
            overflow: hidden;
            text-align: center;
            white-space: nowrap;
            text-overflow: ellipsis;
            -o-text-overflow: ellipsis;
            color: rgb(31, 41, 46);
            font-size: 0.8125rem;
          }
        }
      }
    }
  }
}

.no-data {
  @extend .flow-main;
}

.menu-footer {
  width: 100%;
  height: 3.75rem;
  background: rgba($color: #fff, $alpha: 0.5);

  .bot_menu_list {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;

    .b_m_l_s_all {
      flex-shrink: 0;
      width: 0.875rem;
      height: 0.875rem;
      cursor: pointer;

      img {
        width: 100%;
        height: 100%;
      }
    }

    .b_m_li {
      cursor: pointer;
      padding: 5px;
      border-radius: 0.375rem;
      margin: 0 0.625rem;

      span {
        font-size: 12px;
      }

      &.btn_blue {
        border: 0.0625rem solid #409eff;

        span {
          color: #409eff;
        }
      }

      &.btn_red {
        border: 0.0625rem solid rgb(230, 18, 18);

        span {
          color: rgb(230, 18, 18);
        }
      }
    }
  }
}

.ef-tooltar-rl {
  display: flex;
  align-items: center;

  .ef-tooltar-rli {
    width: 7.5rem;
    flex-shrink: 0;
    margin: 0 0.25rem;
    cursor: pointer;

    .ef-tooltar-rli-b {
      display: flex;
      align-items: center;

      .ef-tooltar-rli-bt {
        flex-shrink: 0;
        width: 1.875rem;
        height: 1.875rem;
        position: relative;

        img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
        }

        .ef-tooltar-rl-fix {
          position: absolute;
          width: 0.5rem;
          height: 0.5rem;
          border-radius: 50%;
          border: 0.125rem solid #ffffff;
          bottom: 0;
          right: 0;
        }
      }

      .ef-tooltar-rli-bb {
        margin-left: 0.3125rem;

        span {
          font-size: 0.75rem;
        }
      }
    }
  }

  .ef-tooltar-rlm {
    flex-shrink: 0;
    width: 1.875rem;
    height: 1.875rem;
    cursor: pointer;

    &.more {
      background-color: #f2f8ff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;

      i {
        font-size: 0.75rem;
        color: #2883fb;
      }

      &:hover {
        background: #e0eaf6;

        i {
          transform: rotate(90deg);
        }
      }
    }
  }
}

$colors: #2883fb, #fb8128, #fb2828, #31d109, #a909d1, #e8a700;

@for $i from 1 through length($colors) {
  $color: nth($colors, $i);

  .bg-color-#{$i} {
    background-color: $color;
  }
}

// 审核弹窗样式
::v-deep .audit-dialog {
  .el-dialog {
    border-radius: 12px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }

  .el-dialog__header {
    background: #409eff;
    color: white;
    padding: 20px 24px;
    margin: 0;
    border-bottom: none;

    .el-dialog__title {
      font-size: 18px;
      font-weight: 600;
      color: white;
    }
  }

  .el-dialog__body {
    padding: 0;
  }
}

.audit-dialog-content {
  padding: 0;

  // 审核信息卡片
  .audit-info-card {
    background: #f8f9fa;
    padding: 20px 24px;
    border-bottom: 1px solid #e4e7ed;

    .audit-info-header {
      display: flex;
      align-items: center;
      gap: 16px;

      .audit-icon {
        width: 48px;
        height: 48px;
        background: #409eff;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);

        i {
          font-size: 24px;
          color: white;
        }
      }

      .audit-info-text {
        flex: 1;

        .audit-title {
          margin: 0 0 4px 0;
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          line-height: 1.4;
        }

        .audit-subtitle {
          margin: 0;
          font-size: 14px;
          color: #909399;
          line-height: 1.4;
        }
      }
    }
  }

  // 审核表单区域
  .audit-form-section {
    padding: 24px;
    background: white;

    .audit-form-item {
      margin-bottom: 0;

      .audit-label {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        font-size: 14px;
        font-weight: 600;
        color: #303133;

        i {
          color: #409eff;
          font-size: 16px;
        }
      }

      .audit-textarea {
        width: 100%;

        ::v-deep .el-textarea__inner {
          border-radius: 8px;
          border: 1px solid #dcdfe6;
          transition: all 0.3s ease;
          font-size: 14px;
          line-height: 1.6;
          padding: 12px 16px;
          background: white;

          &:focus {
            border-color: #409eff;
            outline: none;
            box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.1);
          }

          &::placeholder {
            color: #c0c4cc;
          }
        }

        ::v-deep .el-input__count {
          background: transparent;
          color: #c0c4cc;
          font-size: 12px;
        }
      }
    }
  }

  // 操作按钮区域
  .audit-actions {
    background: #f8f9fa;
    padding: 20px 24px;
    border-top: 1px solid #e4e7ed;

    .audit-buttons {
      display: flex;
      justify-content: flex-end;
      gap: 12px;

      .el-button {
        min-width: 100px;
        height: 40px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 6px;

        i {
          font-size: 16px;
        }

        &.cancel-btn {
          background: #f5f7fa;
          border: 1px solid #dcdfe6;
          color: #606266;

          &:hover {
            background: #ecf5ff;
            border-color: #b3d8ff;
            color: #409eff;
          }
        }

        &.reject-btn {
          background: #f56c6c;
          border: 1px solid #f56c6c;
          color: white;

          &:hover {
            background: #f78989;
            border-color: #f78989;
          }
        }

        &.approve-btn {
          background: #67c23a;
          border: 1px solid #67c23a;
          color: white;

          &:hover {
            background: #85ce61;
            border-color: #85ce61;
          }
        }

        &.is-loading {
          opacity: 0.8;
          cursor: not-allowed;
        }
      }
    }
  }
}
</style>
