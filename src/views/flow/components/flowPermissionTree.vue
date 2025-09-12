<template>
  <div class="permission-tree-main">
    <div class="mid">
      <div class="p-t-m-l">
        <div class="search">
          <el-input
            class="reset_search"
            :placeholder="$t('m.m363')"
            v-model="searchOptions.condition"
            prefix-icon="el-icon-search"
            @input="handleSearch"
            clearable
          >
          </el-input>
        </div>
        <div class="p-t-m-l-t">
          <el-breadcrumb
            class="permissionTreeBreadcrumb"
            separator-class="el-icon-arrow-right"
          >
            <el-tooltip
              effect="dark"
              v-for="(item, index) in breadcrumbItems"
              :key="`dept_${item.id}_${index}`"
              :content="item.name"
              placement="bottom"
            >
              <el-breadcrumb-item
                ><span @click="handleBreadcrumbSkipDept(item)">{{
                  item.name
                }}</span></el-breadcrumb-item
              >
            </el-tooltip>
          </el-breadcrumb>
        </div>
        <div class="p-t-m-l-m">
          <div
            class="p-list-i"
            v-for="(item, index) in permissionList"
            :key="`pl_${index}_${item.id}`"
            @click="handleSelectPermission(item, index)"
          >
            <div class="p-list-il">
              <i
                class="iconfont sop-fuxuankuang"
                v-if="item.activeStatus == 1"
              ></i>
              <i
                class="iconfont sop-fuxuankuangxuanzhong IconBlue"
                v-if="item.activeStatus == 2"
              ></i>
              <i
                class="iconfont sop-fuxuankuangxuanzhong IconGray"
                v-if="item.activeStatus == 3"
              ></i>
            </div>
            <div class="p-list-im">
              <img class="p-list-icon" :src="showIconUrl(item)" alt="" />
              <div class="p-list-iml">
                {{ item.name }} {{ item.businessType == 3 ? `(${$t('m.m382')})` : '' }}
              </div>
            </div>
            <div class="p-list-ir">
              <template v-if="item.activeStatus != 3">
                <div
                  class="p-list-irb"
                  v-if="item.businessType == 1"
                  :class="item.activeStatus != 1 ? 'Gray' : ''"
                  @click.stop="handleSkipNextDept(item)"
                >
                  <span>{{ $t('m.m362') }} > </span>
                </div>
              </template>
              <div class="p-list-irp" v-else>
                <template v-if="item.permissionType == -1">
                  <span>{{ $t('m.m22') }}</span>
                </template>
                <template v-else>
                  <span v-if="item.permissionType == 1">{{
                    $t('m.m360')
                  }}</span>
                  <span v-else-if="item.permissionType == 2">{{
                    $t('m.m361')
                  }}</span>
                  <span
                    v-else-if="
                      item.permissionType === 0 || item.permissionType === '0'
                    "
                    >{{ $t('m.m359') }}</span
                  >
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="p-t-m-r">
        <div
          class="p-t-m-r-i"
          v-for="(item, index) in selectPermissionList"
          :key="`sp_${index}`"
        >
          <div class="p-t-m-r-im">
            <img class="p-t-m-r-imIcon" :src="showIconUrl(item)" alt="" />
            <div class="p-t-m-r-imL">
              {{ item.name }}
            </div>
          </div>
          <div class="p-t-m-r-irr" @click="handleDelSelect(item, index)">
            <i class="iconfont sop-guanbi"></i>
          </div>
        </div>
      </div>
    </div>
    <div class="bot">
      <div class="b-menu">
        <el-button @click="handleClose">{{ $t('m.m129') }}</el-button>
        <el-button size="small" type="primary" @click="handleSavePermission">{{
          $t('m.m50')
        }}</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import {
  ObjectTrans,
  objToArrForKey,
  findChildrenById,
  findNodeById
} from '@/utils'
import { COSUpload } from '@/utils/upload'
export default {
  props: ['PermissionTreeProps'],
  data() {
    return {
      searchOptions: {
        condition: ''
      },
      defaultProps: {
        children: 'children',
        label: 'name'
      },
      permissionTree: [],
      permissionList: [],
      selectPermissionList: [],
      deptList: [],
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
  watch: {},
  computed: {
    breadcrumbItems() {
      // Assuming a maximum width for the breadcrumb container
      const maxWidth = 200 // Set your desired maximum width here
      let totalWidth = 0
      const displayBreadcrumbs = []

      for (let i = 0; i < this.deptList.length; i++) {
        const breadcrumb = this.deptList[i]
        totalWidth += this.getTextWidth(breadcrumb.text)

        if (totalWidth <= maxWidth || i >= this.deptList.length - 2) {
          // Either the total width is within the limit, or it's the last two items
          displayBreadcrumbs.push(breadcrumb)
        } else if (i === 2) {
          // If it's the second item, add a placeholder for the omitted items
          displayBreadcrumbs.push({ text: '...', to: '#' })
        }
      }

      return displayBreadcrumbs
    }
  },
  created() {},
  mounted() {
    this.handleLoadDataList()
  },
  methods: {
    getTextWidth(text) {
      const span = document.createElement('span')
      span.style.visibility = 'hidden'
      span.style.position = 'absolute'
      span.style.whiteSpace = 'nowrap'
      span.innerHTML = text
      document.body.appendChild(span)
      const width = span.offsetWidth
      document.body.removeChild(span)
      return width
    },
    showPermissionLabel: function (row) {
      if (row.permissionType === 0) {
        // 可管理
        return this.$t('m.m359')
      }
      if (row.permissionType == 1) {
        // 可编辑
        return this.$t('m.m359')
      }
      if (row.permissionType == 2) {
        // 可执行
        return this.$t('m.m359')
      }
      return '-'
    },
    // 搜索
    handleSearch: async function () {
      if (!this.searchOptions.condition.trim()) {
        this.handleLoadDataList()
      } else {
        const res = await this.$store.dispatch('files/getPermissionTree', {
          sopCode: this.PermissionTreeProps.sopCode,
          condition: this.searchOptions.condition.trim()
        })
        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }
        if (res.data && res.data && res.data.length > 0) {
          this.permissionList = res.data
          this.handleJudgeCurrentPermissionListSelectStatus(this.permissionList)
        } else {
          this.permissionTree = []
          this.permissionList = []
          this.deptList = []
        }
      }
    },
    handleLoadDataList: async function () {
      const res = await this.$store.dispatch('files/getPermissionTree', {
        sopCode: this.PermissionTreeProps.sopCode,
        condition: this.searchOptions.condition.trim()
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      if (res.data && res.data && res.data.length > 0) {
        this.permissionTree = res.data
        this.deptList = res.data
        this.handleGetInitTreeChildren()
      } else {
        this.permissionTree = []
        this.permissionList = []
        this.deptList = []
      }
    },
    handleGetInitTreeChildren: function () {
      // 获取部门当前人员/部门
      const rest = findChildrenById(
        this.permissionTree,
        this.permissionTree[0].soleId,
        'soleId'
      )
      this.handleJudgeCurrentPermissionListSelectStatus(rest)
    },
    showIconUrl: function (row) {
      if (row.businessType === 0 || row.businessType == 1) {
        return require('@/assets/permission/dept.png')
      } else {
        return !row.iconUrl
          ? require('@/assets/image/layout/psn_default_icon.png')
          : row.iconUrl
      }
    },
    handleSkipNextDept: function (item) {
      if (item.activeStatus != 1) {
        return false
      }
      // 获取部门当前人员/部门
      const rest = findChildrenById(this.permissionTree, item.soleId, 'soleId')
      this.handleJudgeCurrentPermissionListSelectStatus(rest)
      this.deptList = findNodeById(item.soleId, this.permissionTree, 'soleId')
    },
    handleJudgeCurrentPermissionListSelectStatus: function (rest) {
      console.log('handleJudgeCurrentPermissionListSelectStatus', rest)
      const selectList = ObjectTrans(this.selectPermissionList)
      for (let i = 0; i < rest.length; i++) {
        const item = rest[i]
        if (item.permissionType === null) {
          let isSelect = false
          for (let j = 0; j < selectList.length; j++) {
            const jItem = selectList[j]
            if (jItem.soleId == item.soleId) {
              isSelect = true
            }
          }
          if (isSelect) {
            item.activeStatus = 2
          } else {
            item.activeStatus = 1
          }
        } else {
          item.activeStatus = 3
        }
      }
      this.permissionList = rest
    },
    handleBreadcrumbSkipDept: function (item) {
      // 获取部门当前人员/部门
      const rest = findChildrenById(this.permissionTree, item.soleId, 'soleId')
      this.permissionList = rest
      this.deptList = findNodeById(item.soleId, this.permissionTree, 'soleId')
    },
    handleSelectPermission: function (row) {
      if (row.activeStatus == 1) {
        row.activeStatus = 2
      } else if (row.activeStatus == 2) {
        this.$set(row, 'activeStatus', 1)
      }
      if (row.activeStatus != 3) {
        const list = ObjectTrans(this.selectPermissionList)
        const index = list.findIndex((item) => {
          return item.soleId == row.soleId
        })
        if (index === -1) {
          list.push(row)
        } else {
          list.splice(index, 1)
        }
        this.selectPermissionList = list
      }
    },
    handleDelSelect: function (row, index) {
      for (let i = 0; i < this.permissionList.length; i++) {
        const item = this.permissionList[i]
        if (item.soleId == row.soleId) {
          item.activeStatus = 1
        }
      }
      const list = ObjectTrans(this.selectPermissionList)
      list.splice(index, 1)
      this.selectPermissionList = list
    },
    handleClose: function () {
      this.handleInitData()
      this.$emit('handleSharePermissionTreeClose')
    },
    handleInitData: function () {
      this.searchOptions = {
        condition: ''
      }
      this.permissionTree = []
      this.permissionList = []
      this.selectPermissionList = []
      this.deptList = []
    },
    handleSavePermission: async function () {
      const list = objToArrForKey(this.selectPermissionList, 'soleId')
      if (list && list.length > 0) {
        const res = await this.$store.dispatch('files/setSopPermission', {
          sopCode: this.PermissionTreeProps.sopCode,
          permissionType: 2,
          permissions: this.selectPermissionList
        })
        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }
        this.$message(this.$t('m.m36'))
        this.handleClose()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.permission-tree-main {
  width: 100%;

  .mid {
    width: 100%;
    height: calc(100% - 3.75rem);
    display: flex;
    justify-content: space-between;
    border: 0.0625rem solid #d0d3d6;
    border-radius: 0.5rem;
    .p-t-m-l {
      width: 55%;
      border-right: 0.0625rem solid #d0d3d6;
      padding: 1rem 0.5rem;
      .search {
        width: 100%;
        height: 2.5rem;
        display: flex;
        align-items: center;
      }
      .p-t-m-l-t {
        height: 1.875rem;
        display: flex;
        align-items: center;
        word-spacing: nowrap;
        padding: 0.75rem 1rem 0.5rem;
      }
      .p-t-m-l-m {
        width: 100%;
        height: 12.5rem;
        overflow: hidden;
        overflow-y: scroll;
        .p-list-i {
          width: calc(100% - 2rem);
          height: 2.75rem;
          padding: 0 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-radius: 0.375rem;
          cursor: pointer;
          .p-list-il {
            flex-shrink: 0;
            width: 1rem;
            height: 1rem;
            margin-right: 0.75rem;
            .iconfont {
              &.IconGray {
                color: #d0d3d6;
              }
              &.IconBlue {
                color: #1456f0;
              }
            }
          }
          .p-list-im {
            width: calc(100% - 1rem);
            display: flex;
            align-items: center;
            .p-list-icon {
              width: 1.75rem;
              height: 1.75rem;
              border-radius: 0.3125rem;
              margin-right: 0.75rem;
            }
            .p-list-iml {
              font-size: 0.875rem;
              color: #1f2329;
            }
          }
          .p-list-ir {
            flex-shrink: 0;
            .p-list-irb {
              cursor: pointer;
              border-radius: 0.375rem;
              padding: 0.3125rem;
              span {
                font-size: 0.75rem;
                color: #1456f0;
              }
              &:hover {
                background: rgba(20, 86, 240, 0.1);
              }
              &.Gray {
                span {
                  color: #d0d3d6;
                }
                &:hover {
                  background: transparent;
                }
              }
            }
            .p-list-irp {
              span {
                font-size: 0.75rem;
                color: #d0d3d6;
              }
            }
          }
          &:hover {
            background-color: rgba(31, 35, 41, 0.08);
          }
        }
      }
    }
    .p-t-m-r {
      width: 45%;
      height: 18.75rem;
      overflow: hidden;
      overflow-y: scroll;
      padding: 1rem 0.5rem;
      .p-t-m-r-i {
        width: 100%;
        height: 2.75rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-radius: 0.375rem;
        .p-t-m-r-im {
          width: calc(100% - 1rem - 5rem);
          display: flex;
          align-items: center;
          .p-t-m-r-imIcon {
            width: 1.75rem;
            height: 1.75rem;
            border-radius: 0.3125rem;
            margin-right: 0.75rem;
          }
          .p-t-m-r-imL {
            font-size: 0.875rem;
            color: #1f2329;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
        .p-t-m-r-ir {
        }
        .p-t-m-r-irr {
          flex-shrink: 0;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 0.375rem;
          font-size: 0.875rem;
          color: #2b2f36;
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
  .bot {
    width: 100%;
    height: 3.75rem;
    .b-menu {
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
