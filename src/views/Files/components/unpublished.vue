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
      <div class="flow-mm" ref="mainContent" :key="JSON.stringify(flowListData.data)">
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
                <!-- <div
                  class="table-n-r"
                  v-if="
                    tableCellMouseRow &&
                    tableCellMouseRow.sopCode == scope.row.sopCode
                  "
                >
                  <el-tooltip
                    class="tree-node-mr"
                    effect="dark"
                    :content="$t('m.m13')"
                    placement="right"
                    v-if="scope.row.isCollect"
                    @click.native.stop="handleCancelSetCollect(scope.row)"
                  >
                    <img :src="require('@/assets/home/star_s.png')" alt="" />
                  </el-tooltip>
                  <el-tooltip
                    class="tree-node-mr"
                    effect="dark"
                    :content="$t('m.m12')"
                    placement="right"
                    v-else
                    @click.native.stop="handleSetCollect(scope.row)"
                  >
                    <img :src="require('@/assets/home/star_n.png')" alt="" />
                  </el-tooltip>
                </div> -->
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
          <el-table-column :label="$t('m.m502')" width="100">
            <template slot-scope="scope">
              <span :class="getStatusClass(scope.row.sopStatus)">
                {{ getStatusText(scope.row.sopStatus) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('m.m503')" width="200" v-if="hasApprovalRemark">
            <template slot-scope="scope">
              <span v-if="scope.row.sopStatus === 3 && scope.row.approvalRemark">
                {{ scope.row.approvalRemark }}
              </span>
              <span v-else>-</span>
            </template>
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
                <flow-menu-dropdown
                  :fetchData="handleInitLoadData"
                  :commandEvent="`handleDropdownSelect`"
                  @handleDropdownSelect="handleDropdownSelect"
                  :option="scope.row" :listPermission="[
                    'edit',
                    'ar_pic',
                    'test_publish',
                    'publish',
                    'copy',
                    'destroy',
                    'del',
                  ]"></flow-menu-dropdown>

                <el-button class="table-menu-btn" type="primary" size="small" v-if="
                  tableCellMouseRow &&
                  tableCellMouseRow.sopCode == scope.row.sopCode &&
                  (scope.row.permissionType === -1 ||
                    scope.row.permissionType === 0)
                " @click.native.stop="handleSharePermission(scope.row)" plain>{{ $t("m.m462") }}</el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
        <div class="t-pagination column" ref="paginationContent">
          <div class="menu-footer" v-if="
            shareBtnVisible ||
            sopEditBtnVisible ||
            sopArMarkerBtnVisible ||
            sopTestPublishBtnVisible ||
            sopPublishBtnVisible ||
            sopCopyBtnVisible ||
            permissionMoveVisible ||
            batchDelVisible ||
            unpublishSopVisible ||
            delVisible
          ">
            <div class="bot_menu_list">
              <div class="b_m_l_s_all">
                <img v-if="multipleSelection.length == flowListData.data.length"
                  :src="require('@/assets/files/ic_check.png')" alt="" @click="handleSelectAllRow('clear')" />
                <img :src="require('@/assets/files/ic_dept_check.png')" alt="" v-else
                  @click="handleSelectAllRow('all')" />
              </div>
              <!-- 分享权限 -->
              <div class="b_m_li btn_blue" v-if="shareBtnVisible" @click="handleBMSharePermission">
                <span>{{ $t("m.m375") }}</span>
              </div>
              <!-- 属性设置 -->
              <div class="b_m_li btn_blue" v-if="sopEditBtnVisible" @click="handleBMSopEdit">
                <span>{{ $t("m.m10") }}</span>
              </div>
              <!-- Ar识别图 -->
              <!-- <div class="b_m_li btn_blue" v-if="sopArMarkerBtnVisible" @click="handleBMSopArMarker">
                <span>{{ $t("m.m330") }}</span>
              </div> -->
              <!-- 测试发布 -->
              <div
                class="b_m_li btn_blue"
                v-if="sopTestPublishBtnVisible"
                @click="handleBMTestPublish"
              >
                <span>{{ $t('m.m14') }}</span>
              </div>
              <!-- 正式发布
              <div class="b_m_li btn_blue" v-if="sopPublishBtnVisible" @click="handleBMPublish">
                <span>{{ $t("m.m15") }}</span>
              </div> -->
              <!-- 复制流程 -->
              <div class="b_m_li btn_blue" v-if="sopCopyBtnVisible" @click="handleBMSopCopy">
                <span>{{ $t("m.m16") }}</span>
              </div>
              <!-- 转移所有权 -->
              <div class="b_m_li btn_blue" v-if="permissionMoveVisible" @click="handlePermissionMove">
                <span>{{ $t("m.m366") }}</span>
              </div>
              <!-- 批量删除 -->
              <div class="b_m_li btn_red" v-if="batchDelVisible" @click="handleConfirmBatchDelSop">
                <span>{{ $t("m.m18") }}</span>
              </div>
              <!-- 撤销发布 -->
              <div class="b_m_li btn_red" v-if="unpublishSopVisible" @click="handleConfirmUnpublishSop">
                <span>{{ $t("m.m263") }}</span>
              </div>
              <!-- 删除 -->
              <div class="b_m_li btn_red" v-if="delVisible" @click="handleConfirmDelSop">
                <span>{{ $t("m.m17") }}</span>
              </div>
            </div>
          </div>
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
import flowMenuDropdown from '@/components/flowMenuDropdown/dropdown.vue';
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
      flowStatusActive: '0',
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
      multipleSelection: []
    };
  },
  components: {
    flowEdit,
    flowOperator,
    flowArPic,
    flowPermission,
    flowMenuDropdown,
    flowPermissionMoveVue
  },
  computed: {
    flowStatusList() {
      return [
        {
          label: this.$t('m.m7'),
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
          (this.multipleSelection[0].sopStatus === 0 || this.multipleSelection[0].sopStatus === 3)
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
          (this.multipleSelection[0].sopStatus === 0 || this.multipleSelection[0].sopStatus === 3) &&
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
          (this.multipleSelection[0].sopStatus === 0 || this.multipleSelection[0].sopStatus === 3) &&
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
          return item.permissionType == 2 || (item.sopStatus !== 0 && item.sopStatus !== 3);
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
          (this.multipleSelection[0].sopStatus === 0 || this.multipleSelection[0].sopStatus === 3)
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
            return item.permissionType == 2 || (item.sopStatus === 0 || item.sopStatus === 3);
          }
        );
        if (noPermission && noPermission.length > 0) {
          return false;
        } else {
          return true;
        }
      }
      return false;
    },
    hasApprovalRemark: function () {
      return this.flowListData.data && this.flowListData.data.some(item => item.sopStatus === 3 && item.approvalRemark);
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
    getStatusText: function (sopStatus) {
      if (sopStatus === 0) {
        return '草稿';
      } else if (sopStatus === 3) {
        return '审核失败';
      }
      return '-';
    },
    getStatusClass: function (sopStatus) {
      // 返回空字符串，使用默认颜色
      return '';
    },
    handleOpenSopDetail: async function (row) {
      if (row.sopStatus === 0 || row.sopStatus === 3) {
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
    }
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

      .status-draft {
        color: #df720e;
        font-weight: 500;
      }

      .status-failed {
        color: #f56c6c;
        font-weight: 500;
      }

      .approval-remark {
        color: #f56c6c;
        font-size: 0.75rem;
        line-height: 1.2;
        word-break: break-all;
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
        padding-left: 0.375rem;
        display: flex;
        align-items: center;

        .table-menu-btn {
          margin-left: 1.25rem;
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
</style>
