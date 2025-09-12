<template>
  <div class="files-content">
    <div class="files-main">
      <div class="files-m-l wsl-hide-scroll">
        <el-tree
          ref="filesTree"
          class="files-tree-list"
          node-key="dirId"
          default-expand-all
          highlight-current
          :expand-on-click-node="false"
          :data="filesTreeData"
          :props="defaultProps"
          @node-click="handleNodeClick"
          draggable
          :allow-drag="handleIsAllowDrag"
          :allow-drop="handleCanDropIn"
          @node-drop="handleNodeDrop"
        >
          <div class="el-tree-node__label" slot-scope="{ node, data }">
            <div class="tree-node-m">
              <div class="tree-node-ml">
                <i
                  class="tree-icon el-icon-folder-remove"
                  v-if="data.dirId === 'unpublished'"
                ></i>
                <i
                  class="tree-icon el-icon-folder-checked"
                  v-else-if="data.dirId === 'published'"
                ></i>
                <i class="tree-icon el-icon-folder" v-else></i>
              </div>
            </div>
            <el-tooltip
              class="tree-node-mm"
              effect="dark"
              :content="node.data.dirName"
              placement="right"
            >
              <span>{{ showTreeLabel(node.data.dirName, node) }}</span>
            </el-tooltip>
            <el-tooltip
              class="tree-node-mr"
              effect="dark"
              :content="$t('m.m342')"
              placement="right"
              v-if="data.dirId === 'published'"
              @click.native.stop="handleAddFolder"
            >
              <i class="el-icon-plus"></i>
            </el-tooltip>
            <template
              v-if="data.dirId !== 'published' && data.dirId !== 'unpublished'"
            >
              <folder-menu-dropdown
                :folderMenuOptions="node.data"
                :commandEvent="`handleTreeFolderMenuSelect`"
                :originType="`tree`"
                @handleTreeFolderMenuSelect="handleTreeFolderMenuSelect"
              ></folder-menu-dropdown>
            </template>
          </div>
        </el-tree>
      </div>
      <div class="files-m-r">
        <!-- content -->
        <template v-if="currentNode && currentNode.dirId == 'unpublished'">
          <unpublished-vue></unpublished-vue>
        </template>
        <template v-if="currentNode && currentNode.dirId != 'unpublished'">
          <published-vue
            ref="publishedRef"
            :publishedOptions="currentNode"
            :publishedPaths="publishedPaths"
          ></published-vue>
        </template>
      </div>
    </div>
    <!-- 新增文件夹 -->
    <el-dialog
      :title="folderFormTitle"
      :visible.sync="folderVisible"
      v-if="folderVisible"
      width="37.5rem"
      :close-on-click-modal="false"
    >
      <ae-folder-form-vue
        :aeFolderOptions="propsParams"
        @handleAEFolderFormClose="handleAEFolderFormClose"
      ></ae-folder-form-vue>
    </el-dialog>
  </div>
</template>
<script>
import {
  ObjectTrans,
  objToArrForKey,
  findChildrenById,
  findNodeById,
  findByKeyNodePath,
} from "@/utils";
import { NavBar, SideBar, RightPanel } from "@/views/Layout/components";
import unpublishedVue from "@/views/Files/components/unpublished.vue";
import publishedVue from "@/views/Files/components/published.vue";
import folderMenuDropdown from "@/components/folderDropdown/dropdown.vue";
import aeFolderFormVue from "@/views/Files/components/AeFolder.vue";
export default {
  name: "FilesMain",
  components: {
    NavBar,
    unpublishedVue,
    publishedVue,
    folderMenuDropdown,
    aeFolderFormVue,
  },
  props: [],
  data() {
    return {
      defaultProps: {},
      filesTreeData: [
        {
          dirName: this.$t("m.sideBar.d2"),
          dirId: "published",
          icon: "",
          disDrag: true,
          children: [],
        },
      ],
      propsParams: null,
      currentNode: null,
      publishedPaths: null,
      // new folder
      folderVisible: false,
      folderFormTitle: null,
    };
  },
  created() {},
  mounted() {
    this.handleInitLoadTreeData();
  },
  methods: {
    handleInitLoadTreeData: async function () {
      await this.handleLoadTreeData();
      this.handleDefaultNode();
    },
    showTreeLabel: function (treeLabel, node) {
      const allLength = 12;
      const levelLength = 1.2;
      if (node.level > 1) {
        return treeLabel.length > allLength - levelLength * node.level
          ? treeLabel.substring(0, allLength - levelLength * node.level) + "..."
          : treeLabel;
      }
      return treeLabel;
    },
    handleDefaultNode: function () {
      this.$nextTick(() => {
        this.$refs.filesTree.setCurrentKey(this.filesTreeData[0].dirId);
        this.currentNode = ObjectTrans(this.filesTreeData[0]);
      });
    },
    handleLoadTreeData: async function () {
      const res = await this.$store.dispatch("files/getDirTreeData");
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      const filesTreeData = ObjectTrans(this.filesTreeData);
      this.$set(filesTreeData[0], "children", res.data);
      this.filesTreeData = filesTreeData;
    },
    handleIsAllowDrag: function (node) {
      if (node.level != 1) {
        return true;
      } else {
        return false;
      }
    },
    handleCanDropIn: function (draggingNode, dropNode, dropType) {
      if (
        dropNode.data.dirId != "unpublished" &&
        dropNode.data.dirId != "published"
      ) {
        return true;
      }
      return false;
    },
    handleNodeDrop: async function (draggingNode, dropNode, dropType) {
      if (dropNode.level == 1) {
        return false;
      }
      let sortType;
      if (dropType == "inner") {
        sortType = 2;
      } else if (dropType == "before") {
        sortType = 0;
      } else if (dropType == "after") {
        sortType = 1;
      }
      const res = await this.$store.dispatch("files/dropDirSort", {
        srcDirId: draggingNode.data.dirId,
        targetDirId:
          dropNode.data.dirId === "published" ? null : dropNode.data.dirId,
        sortType,
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
      }
      this.handleUpdateTreeNodeData();
    },
    handleNodeClick: function (node) {
      const path = findNodeById(node.dirId, this.filesTreeData, "dirId", []);
      this.$nextTick(() => {
        this.currentNode = ObjectTrans(node);
        this.publishedPaths = path;
      });
    },
    // 文件夹菜单操作事项
    handleTreeFolderMenuSelect: function (command, data) {
      if (command == "edit") {
        this.handleEditFolder(data);
      } else if (command == "delete") {
        if (data.dirId == this.currentNode.dirId) {
          this.handleNodeClick(this.filesTreeData[0]);
        }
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
    handleEditFolder: function (row) {
      console.log(row);
      this.folderFormTitle = this.$t("m.m343");
      this.propsParams = row;
      this.folderVisible = true;
    },
    // 新增文件夹
    handleAddFolder: function () {
      this.folderFormTitle = this.$t("m.m342");
      this.folderVisible = true;
    },
    // 关闭文件夹
    handleAEFolderFormClose: async function () {
      this.folderFormTitle = null;
      this.folderVisible = false;
      this.propsParams = null;
      this.handleUpdateTreeNodeData();
    },
    // 更新目录树及下级数据显示
    handleUpdateTreeNodeData: async function () {
      await this.handleLoadTreeData();
      this.$nextTick(() => {
        this.$refs.filesTree.setCurrentKey(this.currentNode.dirId);
        if (this.currentNode.dirId != "unpublished") {
          this.$refs.publishedRef.handleInitLoadSopAndFolderList();
        }
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.files-content {
  width: 100%;
  height: 100%;
  position: relative;
  .n-top {
    width: calc(100% - 1.75rem);
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0 0 1.75rem;
    background: #fff;
    .n-t-l {
      flex-shrink: 0;
      width: 16.875rem;
      span {
        font-size: 1.25rem;
        color: #1f2329;
      }
    }
    .n-t-m {
      width: 100%;
      span {
        font-size: 1.125rem;
        color: #1f2329;
      }
    }
  }

  .files-main {
    display: flex;
    justify-content: space-between;
    width: calc(100% - 28px - 42px);
    height: calc(100% - 4.0625rem);
    padding: 0 42px 0 28px;
    .files-m-l {
      flex-shrink: 0;
      width: 260px;
      height: calc(100% - 1.75rem - 1.75rem);
      overflow: hidden;
      overflow-y: scroll;
      padding: 1.75rem 0;
    }
    .files-m-r {
      width: calc(100% - 260px - 28px);
      height: calc(100% - 3.5rem);
      margin-left: 28px;
      padding: 1.75rem 0;
    }
  }
}
</style>
