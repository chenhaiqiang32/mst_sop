<!-- Dropdown.vue -->
<template>
  <el-dropdown class="star-i-r dialog-menu-i" @command="handleSopCommand">
    <span class="el-dropdown-link">
      <i class="el-icon-more"></i>
    </span>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item
        v-if="
          listPermission.includes('design') &&
          (option.sopStatus === 0 || option.sopStatus === 3) &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('design', option)"
        >{{ $t("m.m353") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="
          listPermission.includes('edit') &&
          (option.sopStatus === 0 || option.sopStatus === 3) &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('edit', option)"
        >{{ $t("m.m10") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('look')"
        :command="handleInitSopCommand('look', option)"
        >{{ $t("m.m11") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('stars') && option.isCollect == 0"
        :command="handleInitSopCommand('stars', option)"
        >{{ $t("m.m12") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('cancelStars') && option.isCollect == 1"
        :command="handleInitSopCommand('cancelStars', option)"
        >{{ $t("m.m13") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="
          listPermission.includes('permission') &&
          option.permissionType != 1 &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('permission', option)"
        >{{ $t("m.m375") }}</el-dropdown-item
      >
      <!-- <el-dropdown-item
        v-if="listPermission.includes('ar_pic') && option.permissionType != 2"
        :command="handleInitSopCommand('ar_pic', option)"
      >
        {{ $t("m.m330") }}
      </el-dropdown-item> -->
      <el-dropdown-item
        v-if="
          listPermission.includes('test_publish') &&
          (option.sopStatus == 0 || option.sopStatus == 3) &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('test_publish', option)"
      >
        {{ $t("m.m14") }}
      </el-dropdown-item>
      <!-- <el-dropdown-item
        v-if="
          listPermission.includes('publish') &&
          option.sopStatus === 0 &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('publish', option)"
        >{{ $t("m.m15") }}</el-dropdown-item
      > -->
      <el-dropdown-item
        v-if="listPermission.includes('copy') && option.permissionType != 2"
        :command="handleInitSopCommand('copy', option)"
        >{{ $t("m.m16") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('up')"
        :command="handleInitSopCommand('up', option)"
        >{{ $t("m.m347") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('down')"
        :command="handleInitSopCommand('down', option)"
        >{{ $t("m.m348") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('top')"
        :command="handleInitSopCommand('top', option)"
        >{{ $t("m.m349") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="listPermission.includes('bottom')"
        :command="handleInitSopCommand('bottom', option)"
        >{{ $t("m.m350") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="
          listPermission.includes('destroy') &&
          option.sopStatus == 1 &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('destroy', option)"
        >{{ $t("m.m263") }}</el-dropdown-item
      >
      <el-dropdown-item
        v-if="
          listPermission.includes('del') &&
          (option.sopStatus == 0 || option.sopStatus == 3) &&
          option.permissionType != 2
        "
        :command="handleInitSopCommand('del', option)"
        >{{ $t("m.m17") }}</el-dropdown-item
      >
    </el-dropdown-menu>
  </el-dropdown>
</template>

<script>
export default {
  name: 'flowMenuDropdown',
  props: {
    fetchData: Function,
    option: {
      type: Object,
      required: true
    },
    commandEvent: {
      type: String,
      required: false
    },
    listPermission: {
      type: Array,
      required: false
    }
  },
  data() {
    return {};
  },
  methods: {
    // 流程下拉功能
    handleInitSopCommand: function (command, data) {
      return {
        command,
        data
      };
    },
    handleSopCommand: function ({ command, data }) {
      if (command == 'look') {
        this.handleLookSop(data);
      } else if (command == 'stars') {
        this.handleSetStars(command, data);
      } else if (command == 'cancelStars') {
        this.$confirm(this.$t('m.m352'), this.$t('m.m180'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            this.handleCancelStar(command, data);
          })
          .catch(() => {});
      } else if (command == 'edit') {
        this.$emit(this.commandEvent, command, data);
      } else if (command == 'permission') {
        this.$emit(this.commandEvent, command, data);
      } else if (command == 'design') {
        this.handleProcessDesign(data);
      } else if (command == 'ar_pic') {
        this.$emit(this.commandEvent, command, data);
      } else if (command == 'test_publish') {
        this.$emit(this.commandEvent, command, data);
      } else if (command == 'publish') {
        this.$emit(this.commandEvent, command, data);
      } else if (command == 'copy') {
        this.$confirm(this.$t('m.m29'), this.$t('m.m30'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            this.handleCopyFlow(data);
          })
          .catch(() => {});
      } else if (
        command == 'up' ||
        command == 'down' ||
        command == 'top' ||
        command == 'bottom'
      ) {
        let sortType;
        if (command == 'up') {
          sortType = 0;
        } else if (command == 'down') {
          sortType = 1;
        } else if (command == 'top') {
          sortType = 2;
        } else if (command == 'bottom') {
          sortType = 3;
        }
        this.handleMoveFolder(command, data, sortType);
      } else if (command == 'destroy') {
        this.$confirm(this.$t('m.m32'), this.$t('m.m30'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            this.handleDestroyFlow(command, data);
          })
          .catch(() => {});
      } else if (command == 'del') {
        this.$confirm(this.$t('m.m63'), this.$t('m.m30'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            this.handleDelFlow(command, data);
          })
          .catch(() => {});
      }
    },
    // 查看流程
    handleLookSop: async function (content) {
      if (!content.sopId) {
        return false;
      }
      const routeUrl = this.$router.resolve({
        path: '/FlowLook',
        query: {
          type: 'sop_look',
          id: content.sopId
        }
      });
      window.open(routeUrl.href, '_blank');
      // const res = await this.$store.dispatch('flow/getFlowDetail', {
      //   id: content.sopId
      // })
      // if (res.code != 200) {
      //   this.$message.error(res.msg)
      //   return false
      // }
      // this.$store.commit('flow/SET_FLOWDATA', res.data)
      // window.open('#/FlowLook', '_blank')
    },
    handleSetStars: async function (command, content) {
      const res = await this.$store.dispatch('flow/updateCollect', {
        sopId: content.sopId
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t('m.m36'));
      this.$emit(this.commandEvent, command, content);
    },
    // 取消星标
    handleCancelStar: async function (command, content) {
      const res = await this.$store.dispatch('flow/cancelCollect', {
        sopId: content.sopId
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message(this.$t('m.m37'));
      this.$emit(this.commandEvent, command);
    },
    // 流程设计
    handleProcessDesign: async function (content) {
      if (!content.sopId) {
        return false;
      }
      const res = await this.$store.dispatch('flow/getFlowDetail', {
        id: content.sopId
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data);
      window.open('#/FlowAdd', '_self');
    },
    // 复制流程
    handleCopyFlow: async function (content) {
      const res = await this.$store.dispatch('flow/copyFlow', {
        id: content.sopId
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m33'));
        this.fetchData();
      } else {
        this.$message.error(res.msg);
      }
    },
    // 撤销发布
    handleDestroyFlow: async function (command, content) {
      const res = await this.$store.dispatch('flow/destroyFlow', {
        id: content.sopId
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m34'));
        this.$emit(this.commandEvent, command, content);
      } else {
        this.$message.error(res.msg);
      }
    },
    // 删除流程
    handleDelFlow: async function (command, content) {
      const res = await this.$store.dispatch('flow/delFlow', {
        id: content.sopId
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m35'));
        this.$emit(this.commandEvent, command, content);
      } else {
        this.$message.error(res.msg);
      }
    },
    handleMoveFolder: async function (command, data, sortType) {
      console.log(data);
      let id;
      if (!data.id) {
        id = data.dirId;
      } else {
        id = data.id;
      }
      const res = await this.$store.dispatch('files/folderBtnMove', {
        dirId: id,
        location: this.originType == 'tree' ? 0 : 1,
        sortType
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$emit(this.commandEvent, command, data);
    }
  }
};
</script>

<style scoped>
/* Add styles as needed */
</style>
