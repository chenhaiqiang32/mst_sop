<template>
  <div class="published-main">
    <div class="files-m-rt" ref="folderMain">
      <div class="files-m-rtl">
        <el-input v-model="searchSopOptions.condition" :placeholder="`${$t('m.m376')} '${!publishedOptions.dirName
          ? $t('m.sideBar.d2')
          : publishedOptions.dirName
          }' ${$t('m.m377')}`" @input="handleInitLoadSopAndFolderList" clearable>
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
      </div>
      <div class="t-menu">
        <el-button size="small" type="primary" @click="handleAddFolder">
          {{ $t("m.m342") }}
        </el-button>
      </div>
    </div>
    <div class="files-m-ri">
      <div class="files-m-rit" ref="sopTitle">
        <div class="files-m-ritl">
          <template v-if="publishedPaths && publishedPaths.length > 0">
            <div class="files-m-ritli" v-for="(item, index) in publishedPaths" :key="`tags_${index}`">
              <template v-if="publishedPaths.length > pathsShowNum">
                <el-tooltip class="tree-node-mr" effect="dark" :content="item.dirName" placement="bottom" v-if="
                  (index < 2 && index >= 0) ||
                  index >= publishedPaths.length - 2
                ">
                  <div class="files-m-ritlim" @click="handleSelectFolder(item)">
                    {{ item.dirName }}
                  </div>
                </el-tooltip>
                <el-tooltip class="tree-node-mr" effect="dark" :content="tooltipPathsNames" placement="bottom"
                  v-if="index == 3">
                  <div class="files-m-ritlim">...</div>
                </el-tooltip>
                <div class="files-m-ritlir" v-if="
                  (index < 2 && index >= 0) ||
                  index == 3 ||
                  index == publishedPaths.length - 2
                ">
                  >
                </div>
              </template>
              <template v-else>
                <el-tooltip class="tree-node-mr" effect="dark" :content="item.dirName" placement="bottom">
                  <div class="files-m-ritlim" @click="handleSelectFolder(item)">
                    {{ item.dirName }}
                  </div>
                </el-tooltip>
                <div class="files-m-ritlir" v-if="index < publishedPaths.length - 1">
                  >
                </div>
              </template>
            </div>
          </template>
          <template v-else>
            <div class="files-m-ritli">
              <span>{{ $t("m.m72") }}</span>
            </div>
          </template>
        </div>
        <div class="files-m-ritr">
          <div class="files-m-ritrl">
            <span>{{ $t("m.m378") }}</span>
          </div>
          <div class="files-m-ritrr">
            <img v-if="$store.getters.files.listWay == 'grid'" :src="require('@/assets/files/ic_list.png')" alt=""
              @click="handleChangeListWay('list')" />
            <img v-else :src="require('@/assets/files/ic_grid.png')" alt="" @click="handleChangeListWay('grid')" />
          </div>
        </div>
      </div>
      <template v-if="$store.getters.files.listWay == 'list'">
        <div class="files-m-ri-table sopTableDraggable">
          <el-table ref="multipleTable" row-key="id" tooltip-effect="dark" :height="tableHeight"
            @selection-change="handleSelectionChange" :data="listData.data"
            @cell-mouse-enter="handleTableCellMouseEnter" @cell-mouse-leave="handleTableCellMouseLeave"
            @row-click="handleRowClick">
            <el-table-column type="selection" width="55"> </el-table-column>
            <el-table-column prop="iconUrl" :label="$t('m.m20')" width="80">
              <template slot-scope="scope">
                <div class="table-m">
                  <img class="table-icon" :src="showListRowIcon(scope.row)" alt="" />
                </div>
              </template>
            </el-table-column>
            <el-table-column :label="$t('m.m315')" min-width="200">
              <template slot-scope="scope">
                <div class="table-name">
                  <span @click.stop="handleOpenSopDetail(scope.row)">{{
                    scope.row.name
                  }}</span>
                  <!-- <div
                    class="table-n-r"
                    v-if="
                      (scope.row.type == 1 &&
                        tableCellMouseRow &&
                        tableCellMouseRow.sopCode == scope.row.sopCode) ||
                      scope.row.isCollect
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
            <el-table-column prop="voidArImageUrl" :label="$t('m.m330')" width="150">
              <template slot-scope="scope" v-if="scope.row.voidArImageUrl">
                <div class="table-m" @click.stop="handleOpenCheckARImage(scope.row.voidArImageUrl)">
                  <img class="table-icon" :src="scope.row.voidArImageUrl" alt="" />
                </div>
              </template>
            </el-table-column>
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
                            {{ item.relationName }}
                          </div>
                        </div>
                      </el-tooltip>
                    </div>
                  </template>
                  <el-popover placement="bottom" width="200" trigger="hover"
                    v-if="scope.row.permissionUserInfoList.length > 1">
                    <div class="permission-main">
                      <div class="permission-m-i" v-for="(item, index) in scope.row
                        .permissionUserInfoList" :key="`permission_m_i_${index}`">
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
                  <template v-if="scope.row.type == 1">
                    <flow-menu-dropdown :commandEvent="`handleListDropdownSelect`"
                      @handleListDropdownSelect="handleDropdownSelect" :option="scope.row" :listPermission="[
                        'design',
                        'look',
                        'edit',
                        'permission',
                        'ar_pic',
                        'test_publish',
                        'publish',
                        'copy',
                        'up',
                        'down',
                        'top',
                        'bottom',
                        'destroy',
                        'del',
                      ]"></flow-menu-dropdown>
                    <el-button class="table-menu-btn" type="primary" size="small" v-if="
                      tableCellMouseRow &&
                      tableCellMouseRow.sopCode == scope.row.sopCode &&
                      (scope.row.permissionType === -1 ||
                        scope.row.permissionType === 0)
                    " @click.native.stop="handleSharePermission(scope.row)" plain>{{ $t("m.m462") }}</el-button>
                  </template>
                  <template v-if="scope.row.type === 0">
                    <folder-menu-dropdown :folderMenuOptions="{
                      dirId: scope.row.id,
                      dirName: scope.row.name,
                      parentId: scope.row.parentId,
                    }" :commandEvent="`handleTreeFolderMenuSelect`"
                      @handleTreeFolderMenuSelect="handleTreeFolderMenuSelect"></folder-menu-dropdown>
                  </template>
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
              sopMoveToBtnVisible ||
              moveBtnVisible ||
              permissionMoveVisible ||
              batchDelFolderVisible ||
              delFolderVisible ||
              unpublishSopVisible
            ">
              <div class="bot_menu_list">
                <div class="b_m_l_s_all">
                  <img v-if="multipleSelection.length == listData.data.length"
                    :src="require('@/assets/files/ic_check.png')" alt="" @click="handleSelectAllRow('list', 'clear')" />
                  <img :src="require('@/assets/files/ic_dept_check.png')" alt="" v-else
                    @click="handleSelectAllRow('list', 'all')" />
                </div>
                <!-- 分享权限 -->
                <div class="b_m_li btn_blue" v-if="shareBtnVisible" @click="handleBMSharePermission">
                  <span>{{ $t("m.m375") }}</span>
                </div>
                <!-- 流程编辑 -->
                <!-- <div
                class="b_m_li btn_blue"
                v-if="sopEditBtnVisible"
                @click="handleBMSopEdit"
              >
                <span>{{ $t('m.m353') }}</span>
              </div> -->
                <!-- Ar识别图 -->
                <div class="b_m_li btn_blue" v-if="sopArMarkerBtnVisible" @click="handleBMSopArMarker">
                  <span>{{ $t("m.m330") }}</span>
                </div>
                <!-- 测试发布 -->
                <!-- <div class="b_m_li btn_blue" v-if="sopTestPublishBtnVisible" @click="handleBMTestPublish">
                  <span>{{ $t('m.m14') }}</span>
                </div> -->
                <!-- 正式发布 -->
                <div class="b_m_li btn_blue" v-if="sopPublishBtnVisible" @click="handleBMPublish">
                  <span>{{ $t("m.m15") }}</span>
                </div>
                <!-- 复制流程 -->
                <div class="b_m_li btn_blue" v-if="sopCopyBtnVisible" @click="handleBMSopCopy">
                  <span>{{ $t("m.m16") }}</span>
                </div>
                <!--  -->
                <div class="b_m_li btn_blue" v-if="sopMoveToBtnVisible" @click="handleOpenSopMove">
                  <span>{{ $t("m.m351") }}</span>
                </div>
                <!-- 转移所有权 -->
                <div class="b_m_li btn_blue" v-if="permissionMoveVisible" @click="handlePermissionMove">
                  <span>{{ $t("m.m366") }}</span>
                </div>
                <template v-if="moveBtnVisible">
                  <div class="b_m_li btn_blue" @click="handleBMMove(0)">
                    <span>{{ $t("m.m347") }}</span>
                  </div>
                  <div class="b_m_li btn_blue" @click="handleBMMove(1)">
                    <span>{{ $t("m.m348") }}</span>
                  </div>
                  <div class="b_m_li btn_blue" @click="handleBMMove(2)">
                    <span>{{ $t("m.m349") }}</span>
                  </div>
                  <div class="b_m_li btn_blue" @click="handleBMMove(3)">
                    <span>{{ $t("m.m350") }}</span>
                  </div>
                </template>
                <!-- 批量删除 -->
                <div class="b_m_li btn_red" v-if="batchDelFolderVisible" @click="handleConfirmBatchDelFolder">
                  <span>{{ $t("m.m18") }}</span>
                </div>
                <!-- 删除 -->
                <div class="b_m_li btn_red" v-if="delFolderVisible" @click="handleConfirmDelFolder">
                  <span>{{ $t("m.m17") }}</span>
                </div>
                <!-- 撤销发布 -->
                <div class="b_m_li btn_red" v-if="unpublishSopVisible" @click="handleConfirmUnpublishSop">
                  <span>{{ $t("m.m263") }}</span>
                </div>
              </div>
            </div>
            <div class="t-pagination-main">
              <el-pagination @current-change="handlePageNumChange" :current-page.sync="searchSopOptions.pageNum"
                :page-size.sync="searchSopOptions.pageSize" layout="prev, pager, next" :total="listData.total">
              </el-pagination>
            </div>
          </div>
        </div>
      </template>
      <template v-if="$store.getters.files.listWay == 'grid'">
        <no-data v-if="!listData.data || listData.data.length == 0"></no-data>
        <div class="files-m-ri-grid wsl-hide-scroll" v-else v-infinite-scroll="handleLoadMoreFolderAndSopData"
          infinite-scroll-distance="20">
          <div class="list-cards sopCardDraggable" :style="{ height: tableHeight }">
            <draggable v-model="listData.data" class="list-cards-draggable"
              :options="{ handle: '.list-card', animation: 150 }" @end="handleGridDragEnd">
              <div class="list-card" v-for="(item, index) in listData.data" :key="`list_card_${index}`"
                @mouseenter="handleTableCellMouseEnter(item)" @mouseleave="handleTableCellMouseLeave()"
                @click="handleRowClick(item)">
                <div class="card-top">
                  <img :src="showListRowIcon(item)" alt="" />
                </div>
                <div class="card-bot">
                  <div class="card-b-l">
                    <img :src="showListRowIcon(item)" alt="" />
                  </div>
                  <div class="card-b-m">
                    <div class="card-b-mt">
                      <el-tooltip effect="dark" :content="item.name" placement="top">
                        <div class="card-b-mtl" @click.stop="handleOpenSopDetail(item)">
                          {{ item.name }}
                        </div>
                      </el-tooltip>
                      <!-- <div
                        class="card-b-mtr"
                        v-if="
                          (item.type == 1 &&
                            tableCellMouseRow &&
                            tableCellMouseRow.sopCode == item.sopCode) ||
                          item.isCollect
                        "
                      >
                        <el-tooltip
                          class="tree-node-mr"
                          effect="dark"
                          :content="$t('m.m13')"
                          placement="right"
                          v-if="item.isCollect"
                          @click.native.stop="handleCancelSetCollect(item)"
                        >
                          <img
                            :src="require('@/assets/home/star_s.png')"
                            alt=""
                          />
                        </el-tooltip>
                        <el-tooltip
                          class="tree-node-mr"
                          effect="dark"
                          :content="$t('m.m12')"
                          placement="right"
                          v-else
                          @click.native.stop="handleSetCollect(item)"
                        >
                          <img
                            :src="require('@/assets/home/star_n.png')"
                            alt=""
                          />
                        </el-tooltip>
                      </div> -->
                    </div>
                    <div class="card-b-mb">
                      <span>{{ item.masterName }}</span>
                    </div>
                  </div>
                  <div class="card-b-r">
                    <template v-if="item.type == 1">
                      <flow-menu-dropdown :commandEvent="`handleGridDropdownSelect`"
                        @handleGridDropdownSelect="handleDropdownSelect" :option="item" :listPermission="[
                          'design',
                          'look',
                          'edit',
                          'permission',
                          'ar_pic',
                          'test_publish',
                          'publish',
                          'copy',
                          'up',
                          'down',
                          'top',
                          'bottom',
                          'destroy',
                          'del',
                        ]"></flow-menu-dropdown>
                    </template>
                    <template v-if="item.type === 0">
                      <folder-menu-dropdown :folderMenuOptions="{
                        dirId: item.id,
                        dirName: item.name,
                        parentId: item.parentId,
                      }" :commandEvent="`handleTreeFolderMenuSelect`"
                        @handleTreeFolderMenuSelect="handleTreeFolderMenuSelect"></folder-menu-dropdown>
                    </template>
                  </div>
                </div>
                <div class="card-select" v-if="
                  (multipleSelection && multipleSelection.length > 0) ||
                  (tableCellMouseRow && tableCellMouseRow.id == item.id)
                " @click.stop="handleSelectCard(item)">
                  <img v-if="showCardSelectStatus(item)" :src="require('@/assets/files/ic_check.png')" alt="" />
                  <img v-else :src="require('@/assets/files/ic_not_check.png')" alt="" />
                </div>
              </div>
            </draggable>
          </div>

          <div class="files-m-b-m" v-if="
            shareBtnVisible ||
            sopEditBtnVisible ||
            sopArMarkerBtnVisible ||
            sopTestPublishBtnVisible ||
            sopPublishBtnVisible ||
            sopCopyBtnVisible ||
            sopMoveToBtnVisible ||
            moveBtnVisible ||
            permissionMoveVisible ||
            batchDelFolderVisible ||
            delFolderVisible ||
            unpublishSopVisible
          ">
            <div class="menu-footer">
              <div class="bot_menu_list">
                <div class="b_m_l_s_all">
                  <img v-if="multipleSelection.length == listData.data.length"
                    :src="require('@/assets/files/ic_check.png')" alt="" @click="handleSelectAllRow('grid', 'clear')" />
                  <img :src="require('@/assets/files/ic_dept_check.png')" alt="" v-else
                    @click="handleSelectAllRow('grid', 'all')" />
                </div>
                <!-- 分享权限 -->
                <div class="b_m_li btn_blue" v-if="shareBtnVisible" @click="handleBMSharePermission">
                  <span>{{ $t("m.m375") }}</span>
                </div>
                <!-- Ar识别图 -->
                <div class="b_m_li btn_blue" v-if="sopArMarkerBtnVisible" @click="handleBMSopArMarker">
                  <span>{{ $t("m.m330") }}</span>
                </div>
                <!-- 测试发布 -->
                <!-- <div class="b_m_li btn_blue" v-if="sopTestPublishBtnVisible" @click="handleBMTestPublish">
                  <span>{{ $t('m.m14') }}</span>
                </div> -->
                <!-- 正式发布 -->
                <div class="b_m_li btn_blue" v-if="sopPublishBtnVisible" @click="handleBMPublish">
                  <span>{{ $t("m.m15") }}</span>
                </div>
                <!-- 复制流程 -->
                <div class="b_m_li btn_blue" v-if="sopCopyBtnVisible" @click="handleBMSopCopy">
                  <span>{{ $t("m.m16") }}</span>
                </div>
                <div class="b_m_li btn_blue" v-if="sopMoveToBtnVisible" @click="handleOpenSopMove">
                  <span>{{ $t("m.m351") }}</span>
                </div>
                <!-- 转移所有权 -->
                <div class="b_m_li btn_blue" v-if="permissionMoveVisible" @click="handlePermissionMove">
                  <span>{{ $t("m.m366") }}</span>
                </div>
                <template v-if="moveBtnVisible">
                  <div class="b_m_li btn_blue" @click="handleBMMove(0)">
                    <span>{{ $t("m.m347") }}</span>
                  </div>
                  <div class="b_m_li btn_blue" @click="handleBMMove(1)">
                    <span>{{ $t("m.m348") }}</span>
                  </div>
                  <div class="b_m_li btn_blue" @click="handleBMMove(2)">
                    <span>{{ $t("m.m349") }}</span>
                  </div>
                  <div class="b_m_li btn_blue" @click="handleBMMove(3)">
                    <span>{{ $t("m.m350") }}</span>
                  </div>
                </template>
                <!-- 批量删除 -->
                <div class="b_m_li btn_red" v-if="batchDelFolderVisible" @click="handleConfirmBatchDelFolder">
                  <span>{{ $t("m.m18") }}</span>
                </div>
                <!-- 删除 -->
                <div class="b_m_li btn_red folderDel" v-if="delFolderVisible" @click="handleConfirmDelFolder">
                  <span>{{ $t("m.m17") }}</span>
                </div>
                <!-- 撤销发布 -->
                <div class="b_m_li btn_red" v-if="unpublishSopVisible" @click="handleConfirmUnpublishSop">
                  <span>{{ $t("m.m263") }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </div>
    <!-- 新增文件夹 -->
    <el-dialog :title="folderFormTitle" :visible.sync="folderVisible" width="37.5rem" v-if="folderVisible"
      :close-on-click-modal="false">
      <ae-folder-form-vue :aeFolderOptions="aeFolderOptions"
        @handleAEFolderFormClose="handleAEFolderFormClose"></ae-folder-form-vue>
    </el-dialog>
    <el-dialog class="permissionDialog" :title="$t('m.m358')" :visible.sync="permissionVisible" width="37.5rem"
      v-if="permissionVisible" :close-on-click-modal="false" @close="permissionDialogClose()">
      <flow-permission :propsParams="propsParams"
        @handleSharePermissionClose="handleSharePermissionClose"></flow-permission>
    </el-dialog>
    <!-- 转移权限 -->
    <el-dialog :title="`${$t('m.m366')}`" width="25rem" :visible.sync="permissionMoveDialogVisible"
      v-if="permissionMoveDialogVisible" :close-on-click-modal="false">
      <flow-permission-move-vue :flowCreatePermissionParams="propsParams" :commandEvent="`handlePermissionMoveClose`"
        @handlePermissionMoveClose="handlePermissionMoveClose"></flow-permission-move-vue>
    </el-dialog>
    <!-- 移动到 -->
    <el-dialog :title="`${$t('m.m351')}`" width="37.5rem" :visible.sync="sopMoveToDialogVisible"
      v-if="sopMoveToDialogVisible" :close-on-click-modal="false">
      <flow-folder-move-vue :flowFolderParams="propsParams"
        @handleSopMoveClose="handleSopMoveClose"></flow-folder-move-vue>
    </el-dialog>
    <el-dialog :title="$t('m.m330')" :visible.sync="arPicVisible" v-if="arPicVisible" :close-on-click-modal="false">
      <flow-ar-pic :propsParams="propsParams" @handleARPictureClose="handleARPictureClose"></flow-ar-pic>
    </el-dialog>
  </div>
</template>

<script>
import {
  objToArrForKey,
  sleep,
  formatTYBTimestamp,
  ObjectTrans,
} from "@/utils";
import noData from "@/components/noData";
import AeFolderFormVue from "@/views/Files/components/AeFolder.vue";
import folderMenuDropdown from "@/components/folderDropdown/dropdown.vue";
import flowMenuDropdown from "@/components/flowMenuDropdown/dropdown.vue";
import flowArPic from "@/views/flow/components/flowAr.vue";
import flowPermission from "@/views/flow/components/flowPermission.vue";
import flowPermissionMoveVue from "@/views/flow/components/flowPermissionMove.vue";
import flowFolderMoveVue from "@/views/flow/components/flowFolderMove.vue";
import Sortable from "sortablejs";
import draggable from "vuedraggable";
import { setToken, setTokenHead, getToken, getUserInfo } from "@/utils/auth";
export default {
  name: "PublishedView",
  data() {
    return {
      tableHeight: 0,
      searchSopOptions: {
        condition: "",
        pageNum: 1,
        pageSize: 25,
      },
      aeFolderOptions: {},
      listData: {
        data: [],
        total: 0,
      },
      foldersData: [],
      sopsListData: {},
      folderFormTitle: "",
      folderVisible: false,
      permissionVisible: false,
      permissionMoveDialogVisible: false,
      arPicVisible: false,
      sopMoveToDialogVisible: false,
      propsParams: null,
      tabsStatusActive: "0",
      tableCellMouseRow: null,
      multipleSelection: [],
      tooltipPathsNames: null,
      pathsShowNum: 5,
    };
  },
  components: {
    noData,
    AeFolderFormVue,
    folderMenuDropdown,
    flowMenuDropdown,
    flowArPic,
    flowPermission,
    flowPermissionMoveVue,
    flowFolderMoveVue,
    draggable,
  },
  props: {
    publishedOptions: {
      type: Object,
      required: true,
    },
    publishedPaths: {
      type: Array,
      required: false,
    },
  },
  watch: {
    publishedOptions: function () {
      this.handleInitLoadSopAndFolderList();
    },
    "publishedPaths.length": function () {
      let path = "";
      if (this.publishedPaths.length > this.pathsShowNum) {
        this.publishedPaths.forEach((item, index) => {
          if (index >= 2 && index < this.publishedPaths.length - 2) {
            path = !path ? item.dirName : path + "、" + item.dirName;
          }
        });
      }
      this.tooltipPathsNames = path;
    },
    multipleSelection: {
      handler() {
        this.$nextTick(() => {
          this.setTableHeight();
        });
      },
      immediate: true,
    },
  },
  computed: {
    shareBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].type == 1 &&
          (this.multipleSelection[0].permissionType == -1 ||
            this.multipleSelection[0].permissionType === 0)
        ) {
          return true;
        }
      }
      return false;
    },
    sopEditBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].type == 1 &&
          this.multipleSelection[0].permissionType != 2
        ) {
          return true;
        }
      }
      return false;
    },
    sopArMarkerBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].type == 1 &&
          this.multipleSelection[0].permissionType != 2
        ) {
          return true;
        }
      }
      return false;
    },
    sopTestPublishBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (
          this.multipleSelection[0].type == 1 &&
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
          this.multipleSelection[0].type == 1 &&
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
        if (
          this.multipleSelection[0].type == 1 &&
          this.multipleSelection[0].permissionType != 2
        ) {
          return true;
        }
      }
      return false;
    },
    sopMoveToBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length > 0) {
        return true;
      }
      return false;
    },
    moveBtnVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        return true;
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
          this.multipleSelection[0].type == 1 &&
          this.multipleSelection[0].masterId ==
          userInfo.userId
        ) {
          return true;
        }
      }
      return false;
    },
    batchDelFolderVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length > 1) {
        const noFolder = this.multipleSelection.filter((item) => {
          return item.type == 1;
        });
        if (noFolder && noFolder.length > 0) {
          return false;
        } else {
          return true;
        }
      }
      return false;
    },
    delFolderVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length == 1) {
        if (this.multipleSelection[0].type != 1) {
          return true;
        }
      }
      return false;
    },
    unpublishSopVisible: function () {
      if (this.multipleSelection && this.multipleSelection.length > 0) {
        const noSop = ObjectTrans(this.multipleSelection).filter((item) => {
          return item.type != 1;
        });
        const noPermission = ObjectTrans(this.multipleSelection).filter(
          (item) => {
            return item.permissionType == 2;
          }
        );
        if (
          (noSop && noSop.length > 0) ||
          (noPermission && noPermission.length > 0)
        ) {
          return false;
        } else {
          return true;
        }
      }
      return false;
    },
  },
  created() { },
  async mounted() {
    // 监听窗口大小变化，动态调整 el-table 的高度
    window.addEventListener("resize", this.setTableHeight);
    this.handleInitLoadSopAndFolderList();
    this.listRowDrop();
  },
  methods: {
    showListRowIcon: function (row) {
      if (row.iconUrl) {
        return row.iconUrl;
      } else {
        if (row.type == 1) {
          return require("@/assets/flow/flow_default_icon.png");
        } else {
          return require("@/assets/files/ic_folder.png");
        }
      }
    },
    showCardSelectStatus: function (value) {
      if (this.multipleSelection && this.multipleSelection.length > 0) {
        for (let i = 0; i < this.multipleSelection.length; i++) {
          const item = this.multipleSelection[i];
          if (item.id == value.id) {
            return true;
          }
        }
      }
      return false;
    },
    showIcon: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require("@/assets/permission/dept.png");
      } else {
        return !row.iconUrl
          ? require("@/assets/image/layout/psn_default_icon.png")
          : row.iconUrl;
      }
    },
    permissionDialogClose() {
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
    },
    setTableHeight() {
      // 获取容器 A 的高度
      if (
        this.$refs.folderMain &&
        this.$refs.sopTitle &&
        this.$refs.paginationContent
      ) {
        const containerAHeight =
          this.$refs.folderMain.offsetHeight +
          this.$refs.sopTitle.offsetHeight +
          this.$refs.paginationContent.offsetHeight +
          120;

        // 获取屏幕可视区域的高度
        const screenHeight = window.innerHeight;

        // 设置 el-table 的高度为屏幕高度减去容器 A 的高度
        this.$nextTick(() => {
          this.tableHeight = screenHeight - containerAHeight;
        });
      }
    },
    handleShowDateTime: function (date) {
      if (!date) {
        return "-";
      }
      return formatTYBTimestamp(
        Date.parse(date),
        this.$t("m.m355"),
        this.$t("m.m356"),
        this.$t("m.m357")
      );
    },
    showPermissionUserLabel: function (row) {
      if (row.permissionType == -1) {
        return `${row.relationName} ${this.$t("m.m22")}`;
      } else if (row.permissionType === 0) {
        return `${row.relationName} ${this.$t("m.m359")}`;
      } else if (row.permissionType === 1) {
        return `${row.relationName} ${this.$t("m.m360")}`;
      } else if (row.permissionType === 2) {
        return `${row.relationName} ${this.$t("m.m361")}`;
      } else {
        return "";
      }
    },
    handleInitLoadSopAndFolderList: function () {
      this.$set(this.searchSopOptions, "pageNum", 1);
      this.$nextTick(() => {
        this.listData = {
          data: [],
          total: 0,
        };
        console.log(this.listData);
        this.handleGetSopAndFolderListData();
      });
    },
    // 获取当前列表
    handleGetSopAndFolderListData: async function () {
      const dirId =
        this.publishedOptions.dirId == "published"
          ? null
          : this.publishedOptions.dirId;
      const res = await this.$store.dispatch("files/getSopAndFolderListData", {
        parentId: dirId,
        condition: this.searchSopOptions.condition,
        pageNum: this.searchSopOptions.pageNum,
        pageSize: this.searchSopOptions.pageSize,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      if (this.$store.getters.files.listWay == "grid") {
        if (res.data.data && res.data.data.length > 0) {
          let oldList = ObjectTrans(this.listData.data);
          oldList = oldList.concat(res.data.data);
          const listData = res.data;
          this.$set(listData, "data", oldList);
          this.$nextTick(() => {
            this.listData = listData;
          });
        }
      } else {
        this.$nextTick(() => {
          this.listData = res.data;
        });
      }
      this.multipleSelection = [];
      this.setTableHeight();
    },
    handleLoadMoreFolderAndSopData: async function () {
      if (
        this.searchSopOptions.pageNum * this.searchSopOptions.pageSize >=
        this.listData.total
      ) {
        return false;
      }
      let pageNum = this.searchSopOptions.pageNum;
      pageNum = pageNum + 1;
      this.$set(this.searchSopOptions, "pageNum", pageNum);
      this.handleGetSopAndFolderListData();
    },
    handlePageNumChange: function (pageNum) {
      this.$set(this.searchSopOptions, "pageNum", pageNum);
      this.handleGetSopAndFolderListData();
    },
    handlePublishedFolderMenuSelect: function (command, data) {
      if (command == "edit") {
        this.handleEditFolder(data);
      } else if (command == "delete") {
        // this.handleLoadNodeFolderData()
      } else if (
        command == "up" ||
        command == "down" ||
        command == "top" ||
        command == "bottom"
      ) {
        // this.handleLoadNodeFolderData()
      }
    },
    handleEditFolder: function (row) {
      console.log("handleTreeFolderMenuSelect-handleEditFolder", row);
      this.folderFormTitle = this.$t("m.m343");
      const item = {
        dirName: row.dirName,
        dirId: row.dirId,
        parentId: row.parentId,
      };
      this.aeFolderOptions = item;
      this.folderVisible = true;
    },
    // 新增文件夹
    handleAddFolder: function () {
      this.folderFormTitle = this.$t("m.m342");
      this.folderVisible = true;
      this.aeFolderOptions = {
        type: "node",
        parentId: this.publishedOptions.dirId,
      };
    },
    // 关闭文件夹
    handleAEFolderFormClose: async function () {
      this.folderFormTitle = null;
      this.folderVisible = false;
      this.aeFolderOptions = null;
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
      await this.$parent.handleLoadTreeData();
      this.$parent.$refs.filesTree.setCurrentKey(this.publishedOptions.dirId);
    },
    // 文件夹菜单操作事项
    handleTreeFolderMenuSelect: function (command, data) {
      console.log(command, data, this.currentNode);
      if (command == "edit") {
        this.handleEditFolder(data);
      } else if (command == "delete") {
        this.handleUpdateTreeNodeData();
      } else if (
        command == "up" ||
        command == "down" ||
        command == "top" ||
        command == "bottom"
      ) {
        this.handleUpdateTreeNodeData();
      }
    },
    // 更新目录树
    handleUpdateTreeNodeData: async function () {
      this.$nextTick(() => {
        this.$parent.handleUpdateTreeNodeData();
      });
    },

    // 流程下拉进行
    handleDropdownSelect: function (command, data) {
      console.log(command, data);
      if (command == "stars") {
        if (this.$store.getters.files.listWay == "list") {
          this.handleGetSopAndFolderListData();
        } else {
          this.handleInitLoadSopAndFolderList();
        }
      } else if (command == "cancelStars") {
        if (this.$store.getters.files.listWay == "list") {
          this.handleGetSopAndFolderListData();
        } else {
          this.handleInitLoadSopAndFolderList();
        }
      } else if (command == "edit") {
        this.handleSopEdit(data);
      } else if (command == "permission") {
        this.handleSharePermission(data);
      } else if (command == "ar_pic") {
        this.handleArPic(command, data);
      } else if (command == "test_publish") {
        this.handleTestPublish(data);
      } else if (command == "publish") {
        this.handlePublish(data);
      } else if (command == "up") {
        this.handleMove(command, data);
      } else if (command == "down") {
        this.handleMove(command, data);
      } else if (command == "top") {
        this.handleMove(command, data);
      } else if (command == "bottom") {
        this.handleMove(command, data);
      } else if (command == "del" || command == "destroy") {
        if (this.$store.getters.files.listWay == "list") {
          this.handleGetSopAndFolderListData();
        } else {
          this.handleInitLoadSopAndFolderList();
        }
      }
    },
    // 选择文件夹
    handleSelectFolder: async function (row) {
      const item = {
        dirId: row.dirId,
        dirName: row.dirName,
        parentId: row.parentId,
      };
      console.log(row);
      this.$parent.$refs.filesTree.setCurrentKey(item.dirId);
      this.$parent.handleNodeClick(item);
    },
    handleSetCollect: async function (content) {
      const res = await this.$store.dispatch("flow/updateCollect", {
        sopId: content.sopId,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t("m.m36"));
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        content.isCollect = 1;
      }
    },
    // 取消星标
    handleCancelSetCollect: async function (content) {
      const res = await this.$store.dispatch("flow/cancelCollect", {
        sopId: content.sopId,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t("m.m37"));
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        content.isCollect = null;
      }
    },
    handleSopEdit: function (data) {
      this.editVisible = true;
      this.propsParams = data;
    },
    handleCloseSopEdit: function () {
      this.editVisible = false;
      this.propsParams = null;
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
    },
    handleSharePermission: function (content) {
      this.permissionVisible = true;
      this.propsParams = content;
    },
    handleARPictureClose: function () {
      this.arPicVisible = false;
      this.propsParams = null;
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
    },
    handleBMSharePermission: function () {
      this.handleSharePermission(this.multipleSelection[0]);
    },
    handleBMSopEdit: function () {
      this.handleSopEdit(this.multipleSelection[0]);
    },
    handleBMSopArMarker: function () {
      this.handleArPic("ar_pic", this.multipleSelection[0]);
    },
    handleBMTestPublish: function () {
      this.handleTestPublish(this.multipleSelection[0]);
    },
    handleBMPublish: function () {
      this.handlePublish(this.multipleSelection[0]);
    },
    handleBMSopCopy: function () {
      this.$confirm(this.$t("m.m29"), this.$t("m.m30"), {
        confirmButtonText: this.$t("m.m260"),
        cancelButtonText: this.$t("m.m129"),
        type: "warning",
      })
        .then(() => {
          this.handleCopyFlow(this.multipleSelection[0]);
        })
        .catch(() => { });
    },
    // 复制流程
    handleCopyFlow: async function (content) {
      const res = await this.$store.dispatch("flow/copyFlow", {
        id: content.sopId,
      });
      if (res.code == 200) {
        this.$message(this.$t("m.m33"));
      } else {
        this.$message.error(res.msg);
      }
    },
    // 流程 / 文件夹排序
    handleBMMove: async function (sortType) {
      let id;

      const data = this.multipleSelection[0];
      console.log(sortType, data);
      if (!data.id) {
        id = data.dirId;
      } else {
        id = data.id;
      }
      const res = await this.$store.dispatch("files/folderBtnMove", {
        dirId: id,
        location: this.originType == "tree" ? 0 : 1,
        sortType,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.handleInitLoadSopAndFolderList();
    },
    // 流程AR
    handleArPic: function (command, content) {
      this.arPicVisible = true;
      this.propsParams = {
        command,
        params: content,
      };
    },
    // 测试发布
    handleTestPublish: function (content) {
      this.operatorVisible = true;
      this.propsParams = {
        type: "test",
        params: content,
      };
    },
    // 正式发布
    handlePublish: function (content) {
      this.operatorVisible = true;
      this.propsParams = {
        type: "publish",
        params: content,
      };
    },
    handleOperatorClose: function () {
      this.operatorVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
    },
    handleSharePermissionClose: function () {
      this.permissionVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
    },
    handlePermissionMove: function () {
      this.permissionMoveDialogVisible = true;
      this.propsParams = this.multipleSelection[0];
    },
    handlePermissionMoveClose: function () {
      this.permissionMoveDialogVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
    },
    // 批量删除文件夹
    handleConfirmBatchDelFolder: function () {
      this.$confirm(this.$t("m.m379"), this.$t("m.m30"), {
        confirmButtonText: this.$t("m.m260"),
        cancelButtonText: this.$t("m.m129"),
        type: "warning",
      })
        .then(() => {
          this.handleBatchDelFolders();
        })
        .catch(() => { });
    },
    handleBatchDelFolders: async function () {
      const ids = objToArrForKey(this.multipleSelection, "id");
      const res = await this.$store.dispatch("files/batchDelFolder", {
        dirIds: ids,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t("m.m81"));
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
      this.handleUpdateTreeNodeData();
    },
    handleConfirmDelFolder: function () {
      this.$confirm(this.$t("m.m379"), this.$t("m.m30"), {
        confirmButtonText: this.$t("m.m260"),
        cancelButtonText: this.$t("m.m129"),
        type: "warning",
      })
        .then(() => {
          this.handleBatchDelFolders();
        })
        .catch(() => { });
    },
    handleDelFolder: async function () {
      const res = await this.$store.dispatch("files/batchDelFolder", {
        dirIds: this.multipleSelection[0].id,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t("m.m81"));
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
      this.handleUpdateTreeNodeData();
    },
    handleConfirmDelSop: function () {
      this.$confirm(this.$t("m.m63"), this.$t("m.m30"), {
        confirmButtonText: this.$t("m.m260"),
        cancelButtonText: this.$t("m.m129"),
        type: "warning",
      })
        .then(() => {
          this.handleDelSop();
        })
        .catch(() => { });
    },
    handleDelSop: async function () {
      const res = await this.$store.dispatch("flow/delFlow", {
        id: this.multipleSelection[0].sopId,
      });
      if (res.code == 200) {
        this.$message(this.$t("m.m35"));
        if (this.$store.getters.files.listWay == "list") {
          this.handleGetSopAndFolderListData();
        } else {
          this.handleInitLoadSopAndFolderList();
        }
      } else {
        this.$message.error(res.msg);
      }
    },
    handleConfirmUnpublishSop: async function () {
      this.$confirm(this.$t("m.m380"), this.$t("m.m30"), {
        confirmButtonText: this.$t("m.m260"),
        cancelButtonText: this.$t("m.m129"),
        type: "warning",
      })
        .then(() => {
          this.handleUnpublishSop();
        })
        .catch(() => { });
    },
    handleUnpublishSop: async function () {
      const ids = objToArrForKey(this.multipleSelection, "sopId");
      const res = await this.$store.dispatch("flow/sopBatchDestroyFolder", {
        ids,
      });
      if (res.code == 200) {
        this.$message(this.$t("m.m34"));
        if (this.$store.getters.files.listWay == "list") {
          this.handleGetSopAndFolderListData();
        } else {
          this.handleInitLoadSopAndFolderList();
        }
      } else {
        this.$message.error(res.msg);
      }
    },

    handleOpenSopMove: function (data) {
      this.sopMoveToDialogVisible = true;
      const ids = objToArrForKey(this.multipleSelection, "id");
      this.propsParams = {
        ids,
      };
    },
    handleSopMoveClose: function () {
      this.sopMoveToDialogVisible = false;
      this.propsParams = null;
      this.multipleSelection = [];
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
      this.handleUpdateTreeNodeData();
    },
    handleOpenSopDetail: function (row) {
      if (row.type != 1) {
        const item = {
          dirId: row.id,
          dirName: row.name,
          parentId: row.parentId
        };
        this.handleSelectFolder(item);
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
      if (this.$store.getters.files.listWay == "list") {
        this.$refs.multipleTable.toggleRowSelection(row);
      }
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
        path: "/FlowLook",
        query: {
          type: "sop_look",
          id: content.sopId,
        },
      });
      window.open(routeUrl.href, "_blank");
    },
    // 流程多选
    handleSelectionChange: function (val) {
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
        return this.$t("m.m22");
      } else if (permissionType === 0) {
        return this.$t("m.m359");
      } else if (permissionType === 1) {
        return this.$t("m.m360");
      } else if (permissionType === 2) {
        return this.$t("m.m361");
      }
    },
    handleOpenCheckARImage: function (url) {
      if (!url) {
        return false;
      }
      window.open(url, "_blank");
    },
    handleChangeListWay: async function (type) {
      this.multipleSelection = [];
      this.$store.commit("files/SET_LISTWAY", type);
      this.handleInitLoadSopAndFolderList();
      if (type == "list") {
        await sleep(1000 * 0.3);
        this.listRowDrop();
      }
    },
    handleSelectCard: function (row) {
      const list = ObjectTrans(this.multipleSelection);
      const hasIndex = list.findIndex((item) => {
        return item.id == row.id;
      });
      if (hasIndex > -1) {
        list.splice(hasIndex, 1);
      } else {
        list.push(row);
      }
      this.multipleSelection = list;
    },
    handleSelectAllRow: function (menuType, eType) {
      if (menuType == "list") {
        if (eType == "clear") {
          this.$refs.multipleTable.clearSelection();
        } else if (eType == "all") {
          this.$refs.multipleTable.toggleAllSelection();
        }
      } else if (menuType == "grid") {
        if (eType == "clear") {
          this.multipleSelection = [];
        } else if (eType == "all") {
          this.multipleSelection = this.listData.data;
        }
      }
    },
    // 流程/文件夹 移动排序
    handleMove: async function (command, data) {
      console.log(command, data);
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      } else {
        this.handleInitLoadSopAndFolderList();
      }
      await this.$parent.handleLoadTreeData();
    },
    // 行拖拽
    listRowDrop() {
      // 此时找到的元素是要拖拽元素的父容器
      const tbody = document.querySelector(
        ".sopTableDraggable .el-table__body-wrapper tbody"
      );
      const that = this;
      Sortable.create(tbody, {
        //  指定父元素下可被拖拽的子元素
        draggable: ".sopTableDraggable .el-table__row",
        animation: 150,
        delay: 0,
        onEnd({ newIndex, oldIndex }) {
          const currRow = that.listData.data.splice(oldIndex, 1)[0];
          const isCanMove = that.handleListIsCanMove(newIndex, currRow);
          if (!that.searchSopOptions.condition) {
            if (isCanMove) {
              that.listData.data.splice(newIndex, 0, currRow);
              that.handleListOrGridDrop(newIndex, oldIndex);
            } else {
              that.$message.error(that.$t("m.m381"));
              that.$nextTick(() => {
                that.listData.data.splice(oldIndex, 0, currRow);
              });
            }
          } else {
            that.$message.error(that.$t("m.m383"));
            that.$nextTick(() => {
              that.listData.data.splice(oldIndex, 0, currRow);
            });
          }
        },
      });
    },
    handleListIsCanMove: function (newIndex, currRow) {
      let isCanMove;
      const list = ObjectTrans(this.listData.data);
      console.log('handleListIsCanMove=list', list, newIndex)
      if (list && list.length > 0) {
        console.log('handleListIsCanMove', list, newIndex)
        if (list[newIndex]) {
          if (currRow.type == 1) {
            if (newIndex === list.length) {
              if (list[newIndex - 1].type == 1) {
                isCanMove = true;
              } else {
                isCanMove = false;
              }
            } else {
              if (list[newIndex].type == 1) {
                isCanMove = true;
              } else {
                isCanMove = false;
              }
            }
          } else {
            if (newIndex > 0) {
              if (list[newIndex - 1].type === 0) {
                isCanMove = true;
              } else {
                isCanMove = false;
              }
            } else {
              if (list[newIndex].type === 0) {
                isCanMove = true;
              } else {
                isCanMove = false;
              }
            }
          }
        } else {
          isCanMove = false;
        }
      } else {
        isCanMove = false;
      }
      console.log(isCanMove);
      return isCanMove;
    },
    handleGridDragEnd: function (event) {
      console.log("Drag ended!", event);
      const that = this;
      const newIndex = event.newIndex;
      const oldIndex = event.oldIndex;
      const list = ObjectTrans(this.listData.data);
      const currRow = list[newIndex];
      const isCanMove = that.handleGridIsCanMove(newIndex, currRow);
      if (!that.searchSopOptions.condition) {
        if (isCanMove) {
          that.handleListOrGridDrop(newIndex, oldIndex);
        } else {
          that.$message.error(that.$t("m.m381"));
          that.listData.data.splice(newIndex, 1);
          that.listData.data.splice(oldIndex, 0, currRow);
        }
      } else {
        that.$message.error(that.$t("m.m383"));
        that.listData.data.splice(newIndex, 1);
        that.listData.data.splice(oldIndex, 0, currRow);
      }
    },
    handleGridIsCanMove: function (newIndex, currRow) {
      let isCanMove;
      const list = ObjectTrans(this.listData.data);
      console.log(newIndex, currRow, list);
      if (list && list.length > 0) {
        if (currRow.type == 1) {
          if (list[newIndex + 1] && list[newIndex + 1].type == 1) {
            isCanMove = true;
          } else {
            isCanMove = false;
          }
        } else {
          if (newIndex > 0) {
            if (list[newIndex - 1].type === 0) {
              isCanMove = true;
            } else {
              isCanMove = false;
            }
          } else {
            if (list[newIndex] && list[newIndex].type === 0) {
              isCanMove = true;
            } else {
              isCanMove = false;
            }
          }
        }
      } else {
        isCanMove = false;
      }
      return isCanMove;
    },
    handleListOrGridDrop: function (newIndex, oldIndex) {
      const list = ObjectTrans(this.listData.data);
      let srcDirId = null;
      let targetDirId = null;
      let sortType = 1;
      srcDirId = list[newIndex].id;
      if (newIndex == 0) {
        sortType = 0;
        targetDirId = list[newIndex + 1].id;
      } else {
        sortType = 1;
        targetDirId = list[newIndex - 1].id;
      }
      this.handleFilesMoveSort(
        srcDirId,
        targetDirId,
        sortType,
        list[newIndex].type
      );
    },
    // 流程移动
    handleFilesMoveSort: async function (
      srcDirId,
      targetDirId,
      sortType,
      type
    ) {
      const res = await this.$store.dispatch("files/fileDorp", {
        srcDirId,
        targetDirId,
        sortType,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        if (this.$store.getters.files.listWay == "grid") {
          this.handleInitLoadSopAndFolderList();
        }
      }
      if (this.$store.getters.files.listWay == "list") {
        this.handleGetSopAndFolderListData();
      }
      if (type !== 1) {
        this.handleUpdateTreeNodeData();
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.published-main {
  width: 100%;
  height: 100%;

  .files-m-rt {
    width: 100%;
    height: 2.5rem;
    display: flex;
    align-items: center;
    justify-content: flex-end;

    .files-m-rtl {
      flex-shrink: 0;
      width: 25rem;
      margin-right: 1.25rem;
    }
  }

  .files-m-ri {
    width: 100%;
    height: calc(100% - 2.5rem);

    .files-m-rit {
      width: 100%;
      padding: 10px 0;

      &.between {
        justify-content: space-between;
      }

      .files-m-ritl {
        width: 100%;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: flex-start;

        .files-m-ritli {
          flex-shrink: 0;
          display: flex;
          align-items: center;

          .files-m-ritlim {
            max-width: 7.5rem;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            cursor: pointer;
            color: rgb(100, 106, 115);
            font-size: 1rem;
          }

          .files-m-ritlir {
            color: rgb(100, 106, 115);
            font-size: 1rem;
            padding: 0 0.625rem;
          }

          span {}

          &:last-child {
            color: rgb(31, 35, 41);
          }
        }
      }

      .files-m-ritr {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;

        .files-m-ritrl {
          margin-right: 0.625rem;

          span {
            font-size: 0.875rem;
            color: #fb2828;
          }
        }

        .files-m-ritrr {
          width: 1.125rem;
          height: 1.125rem;
          display: flex;
          align-items: center;
          justify-content: center;

          img {
            width: 100%;
            height: 100%;
            cursor: pointer;
          }
        }
      }

      .t-menu {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }

    .files-m-ri-table {
      width: 100%;
      height: calc(100% - 3.75rem);
      background: #ffffff;
      box-shadow: 0 0.25rem 0.8125rem 0 rgba(174, 174, 174, 0.25);
      border-radius: 0.3125rem;
      margin-bottom: 3.75rem;

      .files-m-ri-tt {
        width: 100%;
        height: 3.75rem;
        display: flex;
        align-items: center;
        padding: 0 0.75rem;

        .files-m-ri-tti {
          flex-shrink: 0;
          width: 15.625rem;
        }
      }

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
        padding-left: 0.375rem;
        display: flex;
        align-items: center;

        .table-menu-btn {
          margin-left: 1.25rem;
        }
      }
    }

    .files-m-ri-grid {
      width: 100%;
      height: calc(100% - 60px);
      position: relative;
      overflow: hidden;
      overflow-y: auto;

      .list-cards {
        width: 100%;
        height: calc(100% - 60px);

        .list-cards-draggable {
          width: 100%;
          height: auto;
          display: flex;
          align-content: flex-start;
          flex-wrap: wrap;
          padding: 0 0 3.75rem;
        }

        .list-card {
          width: calc(100% / 5 - 1.25rem);
          min-width: 16rem;
          height: auto;
          border-radius: 0.375rem;
          border: 0.0625rem solid rgba(31, 35, 41, 0.15);
          margin: 0.375rem;
          overflow: hidden;
          cursor: pointer;
          position: relative;

          .card-top {
            width: 100%;
            height: 8.9375rem;
            display: flex;
            align-items: center;
            justify-content: center;
            border-bottom: 0.0625rem solid rgba(31, 35, 41, 0.15);

            img {
              flex-shrink: 0;
              width: 3.875rem;
              height: 3.875rem;
              border-radius: 6px;
            }
          }

          .card-bot {
            width: calc(100% - 1.5rem);
            height: 3.4375rem;
            padding: 0.75rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgb(255, 255, 255);

            .card-b-l {
              flex-shrink: 0;
              width: 1.5rem;
              height: 1.5rem;
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
              border-radius: 0.375rem;

              img {
                width: 100%;
                height: 100%;
              }
            }

            .card-b-m {
              width: calc(100% - 1.25rem);
              margin: 0 0.625rem;

              .card-b-mt {
                height: 1.4375rem;
                display: flex;
                align-items: center;

                .card-b-mtl {
                  overflow: hidden;
                  white-space: nowrap;
                  -o-text-overflow: ellipsis;
                  text-overflow: ellipsis;
                  font-size: 0.875rem;
                  color: rgb(31, 35, 41);
                  margin-right: 0.625rem;

                  &:hover {
                    color: #2883fb;
                  }
                }

                .card-b-mtr {
                  flex-shrink: 0;
                  width: 1.375rem;
                  height: 1.375rem;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  border-radius: 0.375rem;
                  cursor: pointer;

                  img {
                    flex-shrink: 0;
                    width: 0.875rem;
                    height: 0.875rem;
                  }

                  &:hover {
                    background: rgba(20, 86, 240, 0.1);
                  }
                }
              }

              .card-b-mb {
                font-size: 0.75rem;
                color: rgb(100, 106, 115);
              }
            }

            .card-b-r {
              flex-shrink: 0;
              width: 1.875rem;
            }
          }

          .card-select {
            display: flex;
            width: 1.25rem;
            height: 1.25rem;
            align-items: center;
            justify-content: center;

            img {
              flex-shrink: 0;
              width: 1.125rem;
              height: 1.125rem;
            }

            position: absolute;
            top: 0.625rem;
            right: 0.625rem;
          }

          &:hover {
            border-color: rgb(41, 141, 248);
          }
        }
      }

      .files-m-b-m {
        width: 100%;
        background: rgba($color: #fff, $alpha: 1);
        position: fixed;
        bottom: 10px;
        padding: 10px 0;

        .menu-footer {
          width: calc(100% - 24px);
          padding: 0 0 0 14px;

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
      }
    }

    .published-footer {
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
  }

  .t-pagination {
    .menu-footer {
      width: calc(100% - 24px);
      padding: 10px 0 0 14px;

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

    .t-pagination-main {
      width: 100%;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
    }
  }

  .ef-tooltar-rl {
    display: flex;
    align-items: center;

    .ef-tooltar-rli {
      width: 130px;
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
          width: 90px;
          margin-left: 0.3125rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;

          span {
            font-size: 0.75rem;
          }
        }

        .ef-tooltar-rli-bbr {
          flex-shrink: 0;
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
}
</style>
