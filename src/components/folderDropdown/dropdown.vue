<!-- Dropdown.vue -->
<template>
  <el-dropdown @command="handleFolderCommand">
    <span class="el-dropdown-link tree-node-mr">
      <i class="el-icon-more"></i>
    </span>
    <el-dropdown-menu slot="dropdown">
      <el-dropdown-item
        :command="{
          command: 'edit',
          data: folderMenuOptions
        }"
        >{{ $t('m.m372') }}</el-dropdown-item
      >
      <el-dropdown-item
        :command="{
          command: 'up',
          data: folderMenuOptions
        }"
        >{{ $t('m.m347') }}</el-dropdown-item
      >
      <el-dropdown-item
        :command="{
          command: 'down',
          data: folderMenuOptions
        }"
        >{{ $t('m.m348') }}</el-dropdown-item
      >
      <el-dropdown-item
        :command="{
          command: 'top',
          data: folderMenuOptions
        }"
        >{{ $t('m.m349') }}</el-dropdown-item
      >
      <el-dropdown-item
        :command="{
          command: 'bottom',
          data: folderMenuOptions
        }"
        >{{ $t('m.m350') }}</el-dropdown-item
      >
      <!-- <el-dropdown-item
        :command="{
          command: 'moveTo',
          data: folderMenuOptions
        }"
        >{{ $t('m.m351') }}</el-dropdown-item
      > -->
      <el-dropdown-item
        :command="{
          command: 'delete',
          data: folderMenuOptions
        }"
        >{{ $t('m.m17') }}</el-dropdown-item
      >
    </el-dropdown-menu>
  </el-dropdown>
</template>

<script>
export default {
  name: 'folderDropdown',
  props: {
    folderMenuOptions: {
      type: Object,
      required: true
    },
    commandEvent: {
      type: String,
      required: false
    },
    originType: {
      type: String,
      required: false
    }
  },
  data() {
    return {}
  },
  methods: {
    // 文件夹菜单功能项
    handleFolderCommand: async function ({ command, data }) {
      if (command == 'edit') {
        this.$emit(this.commandEvent, command, data)
      }
      if (command == 'up') {
        this.handleMoveFolder(command, data, 0)
      }
      if (command == 'down') {
        this.handleMoveFolder(command, data, 1)
      }
      if (command == 'top') {
        this.handleMoveFolder(command, data, 2)
      }
      if (command == 'bottom') {
        this.handleMoveFolder(command, data, 3)
      }
      if (command == 'delete') {
        this.handleConfirmDelFolder(command, data)
      }
    },
    handleConfirmDelFolder: function (command, data) {
      this.$confirm(this.$t('m.m379'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          this.handleDelFolder(command, data)
        })
        .catch(() => {})
    },
    handleDelFolder: async function (command, data) {
      const res = await this.$store.dispatch('files/batchDelFolder', {
        dirIds: [data.dirId]
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message(this.$t('m.m35'))
      this.$emit(this.commandEvent, command, data)
    },
    handleMoveFolder: async function (command, data, sortType) {
      console.log(data)
      let id
      if (!data.id) {
        id = data.dirId
      } else {
        id = data.id
      }
      const res = await this.$store.dispatch('files/folderBtnMove', {
        dirId: id,
        location: this.originType == 'tree' ? 0 : 1,
        sortType
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$emit(this.commandEvent, command, data)
    }
  }
}
</script>

<style scoped>
/* Add styles as needed */
</style>
