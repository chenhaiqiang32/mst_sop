<template>
  <div class="permission-main">
    <div class="top">
      <div class="search-main">
        <el-input
          v-model="searchOptions.condition"
          :placeholder="$t('m.m363')"
          @input="handleSearch"
          clearable
        ></el-input>
      </div>
      <div class="t-menu">
        <div class="t-menu-i" @click="handleOpenPermissionTree">
          <span>+</span>
        </div>
      </div>
    </div>
    <div class="main">
      <div class="m-list">
        <div
          class="m-l-i"
          v-for="(item, index) in permissionList"
          :key="`permission_${index}`"
        >
          <div class="m-l-il">
            <img :src="showIcon(item)" alt="" />
          </div>
          <div class="m-l-im">
            <span
              >{{ item.relationName }}
              {{ item.relationType == 3 ? `(${$t('m.m382')})` : '' }}</span
            >
          </div>
          <div class="m-l-ir">
            <div class="m-l-irl">
              <template v-if="item.permissionType != -1">
                <el-select
                  class="permissionSelect"
                  v-model="item.permissionType"
                  :placeholder="`${$t('m.m226')}`"
                  :disabled="item.relationType == 3"
                  @change="handleSurePermissionType(item)"
                >
                  <el-option
                    v-for="(p_item, p_index) in permissionType"
                    :key="`pt_${p_index}`"
                    :label="p_item.label"
                    :value="p_item.value"
                  >
                  </el-option>
                </el-select>
              </template>
              <template v-else>
                <div class="m-l-irli">
                  <span>{{ $t('m.m22') }}</span>
                </div>
              </template>
            </div>
            <div
              class="m-l-irr"
              @click="handleConfirmDelPermission(item)"
              v-if="item.permissionType != -1"
            >
              <i class="iconfont sop-guanbi"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-dialog
      class="permissionTreeDialog"
      :title="$t('m.m358')"
      width="40rem"
      :visible.sync="permissionTreeVisible"
      v-if="permissionTreeVisible"
      :close-on-click-modal="false"
      append-to-body
    >
      <flow-permission-tree-vue
        :PermissionTreeProps="PermissionTreeProps"
        @handleSharePermissionTreeClose="handleSharePermissionTreeClose"
      ></flow-permission-tree-vue>
    </el-dialog>
  </div>
</template>

<script>
import { ObjectTrans } from '@/utils'
import { COSUpload } from '@/utils/upload'
import flowPermissionTreeVue from './flowPermissionTree.vue'
export default {
  props: ['propsParams'],
  data() {
    return {
      PermissionTreeProps: null,
      permissionTreeVisible: false,
      searchOptions: {
        condition: ''
      },
      permissionList: [],
      permissionType: [
        {
          label: this.$t('m.m359'),
          value: 0
        },
        {
          label: this.$t('m.m360'),
          value: 1
        },
        {
          label: this.$t('m.m361'),
          value: 2
        }
      ]
    }
  },
  components: {
    flowPermissionTreeVue
  },
  created() {
    this.handleGetSopPermissionList()
  },
  methods: {
    showIcon: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require('@/assets/permission/dept.png')
      } else {
        return !row.iconUrl
          ? require('@/assets/image/layout/psn_default_icon.png')
          : row.iconUrl
      }
    },
    showPermissionLabel: function (row) {
      if (row.permission == 1) {
        // 可管理
        return this.$t('m.m359')
      }
      if (row.permission == 2) {
        // 可编辑
        return this.$t('m.m359')
      }
      if (row.permission == 3) {
        // 可执行
        return this.$t('m.m359')
      }
      return '-'
    },
    // 搜索
    handleSearch: function () {
      this.handleGetSopPermissionList()
    },
    handleGetSopPermissionList: async function () {
      const res = await this.$store.dispatch('files/getSopPermissionList', {
        code: this.propsParams.sopCode,
        queryName: this.searchOptions.condition.trim()
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.permissionList = res.data
    },
    handleSelectPermission: function () {},
    handleOpenPermissionTree: function () {
      this.permissionTreeVisible = true
      this.PermissionTreeProps = this.propsParams
    },
    handleSharePermissionTreeClose: function () {
      this.permissionTreeVisible = false
      this.PermissionTreeProps = null
      this.handleGetSopPermissionList()
    },
    handleSurePermissionType: async function (item) {
      const res = await this.$store.dispatch('files/editSopPermission', {
        permissionId: item.permissionId,
        permissionType: item.permissionType
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        this.handleGetSopPermissionList()
        return false
      }
      this.$message.success(this.$t('m.m36'))
    },
    handleConfirmDelPermission: function (row) {
      this.$confirm(this.$t('m.m367'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          this.handleDelPermission(row)
        })
        .catch(() => {})
    },
    handleDelPermission: async function (row) {
      const res = await this.$store.dispatch('files/removeSopPermission', {
        id: row.permissionId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message(this.$t('m.m35'))
      this.handleGetSopPermissionList()
    }
  }
}
</script>

<style lang="scss" scoped>
.permission-main {
  width: 100%;
  min-height: 18.75rem;
  .top {
    width: 100%;
    height: 3.75rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .search-main {
      width: 100%;
    }
    .t-menu {
      flex-shrink: 0;
      width: 3.75rem;
      display: flex;
      align-items: center;
      justify-content: center;
      .t-menu-i {
        flex-shrink: 0;
        width: 1.875rem;
        height: 1.875rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.25rem;
        border: 0.0625rem solid #dcdfe6;
        cursor: pointer;
        span {
          font-size: 1rem;
          color: #1f2329;
        }
      }
    }
  }
  .main {
    width: 100%;

    .m-list {
      width: 100%;
      max-height: 16.25rem;
      overflow: hidden;
      overflow-y: scroll;
      .m-l-i {
        width: 100%;
        height: 3.75rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .m-l-il {
          flex-shrink: 0;
          width: 1.875rem;
          height: 1.875rem;
          margin-right: 1.25rem;
          img {
            width: 100%;
            height: 100%;
            border-radius: 0.5rem;
          }
        }
        .m-l-im {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          span {
            font-size: 0.875rem;
          }
        }
        .m-l-ir {
          display: flex;
          align-items: center;

          .m-l-irl {
            display: flex;
            justify-content: flex-end;
            width: 7.5rem;

            .m-l-irli {
              font-size: 0.875rem;
              color: #d0d3d6;
              margin-right: 2.75rem;
            }
          }
        }
        .m-l-irr {
          margin-right: 1.25rem;
          flex-shrink: 0;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 0.375rem;
          font-size: 0.75rem;
          color: #686a6d;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          &:hover {
            background: rgba(31, 35, 41, 0.1);
          }
        }
      }
    }
  }
}
</style>
