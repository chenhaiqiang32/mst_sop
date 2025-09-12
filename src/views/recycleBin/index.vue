<template>
  <div class="recycle-bin-content">
    <div class="main">
      <div class="top">
        <div class="t-search">
          <el-input v-model="searchOptions.condition" :placeholder="$t('m.m2')" @input="handleSearchSop"
            clearable></el-input>
        </div>
        <div class="t-menu">
          <el-button size="small" type="primary" @click="handleDeptClear">
            {{ $t('m.m18') }}
          </el-button>
          <el-button size="small" type="primary" @click="handleClear">
            {{ $t('m.m19') }}
          </el-button>
        </div>
      </div>
      <div class="mid">
        <el-table :data="flowListData" height="100%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55"> </el-table-column>
          <el-table-column prop="iconUrl" :label="$t('m.m20')" width="180">
            <template slot-scope="scope">
              <img class="table-icon" :src="scope.row.iconUrl
          ? scope.row.iconUrl
          : require('@/assets/flow/flow_default_icon.png')
          " alt="" />
            </template>
          </el-table-column>
          <el-table-column prop="sopName" :label="$t('m.m21')">
          </el-table-column>
          <el-table-column prop="masterName" :label="$t('m.m22')">
          </el-table-column>
          <el-table-column prop="createdTime" :label="$t('m.m23')">
          </el-table-column>
          <el-table-column :label="$t('m.m24')">
            <template slot-scope="scope">
              <el-tooltip class="item" effect="dark" :content="$t('m.m25')" placement="top">
                <i class="el-icon-refresh-left cursor" @click.stop="handleRecover(scope.row)"></i>
              </el-tooltip>
              <el-tooltip class="item" effect="dark" :content="$t('m.m26')" placement="top">
                <i class="el-icon-delete cursor" @click.stop="handleDelete(scope.row)"></i>
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { NavBar, SideBar, RightPanel } from '@/views/Layout/components'
import { objToArrForKey, sleep } from '@/utils'
export default {
  name: 'FlowView',
  components: {
    NavBar
  },
  data() {
    return {
      searchOptions: {
        pageNum: 1,
        pageSize: 500,
        condition: ''
      },
      flowListData: [],
      multipleSelection: []
    }
  },
  watch: {},
  created() { },
  async mounted() {
    this.handleCheckFlowList()
  },
  methods: {
    handleSearchSop: function () {
      this.$set(this.searchOptions, 'pageNum', 1)
      this.handleCheckFlowList()
    },
    // 获取流程数据集
    handleCheckFlowList: async function () {
      const res = await this.$store.dispatch('flow/getFlowList', {
        pageNum: this.searchOptions.pageNum,
        pageSize: this.searchOptions.pageSize,
        menuType: 3,
        sopName: this.searchOptions.condition,
        masterId: ''
      })
      if (res.code == 200) {
        this.flowListData = res.data.data
      } else {
        this.flowListData = []
        this.$message.error(res.msg)
      }
    },
    handleSelectionChange: function (val) {
      this.multipleSelection = val
    },
    handleClear: function () {
      const that = this
      this.$confirm(this.$t('m.m292'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleClearFlowRequire()
        })
        .catch(() => { })
    },
    handleDeptClear: function () {
      const that = this

      if (this.multipleSelection && this.multipleSelection.length > 0) {
        this.$confirm(this.$t('m.m291'), this.$t('m.m30'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            that.handleClearFlowRequire()
          })
          .catch(() => { })
      } else {
        this.$message.warning(this.$t('m.m40'))
      }
    },
    handleClearFlowRequire: async function () {
      const res = await this.$store.dispatch('flow/clearFlow', {
        sopIds:
          this.multipleSelection && this.multipleSelection.length > 0
            ? objToArrForKey(this.multipleSelection, 'sopId')
            : null
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.handleCheckFlowList()
    },
    handleRecover: async function (content) {
      console.log(content)
      const that = this
      this.$confirm(this.$t('m.m38'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleRecoverRequire(content)
        })
        .catch(() => { })
    },
    handleRecoverRequire: async function (content) {
      const res = await this.$store.dispatch('flow/recycleFlow', {
        id: content.sopId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.$message.success(this.$t('m.m41'))
      this.handleCheckFlowList()
    },
    handleDelete: function (content) {
      const that = this
      this.$confirm(this.$t('m.m39'), this.$t('m.m30'), {
        confirmButtonText: this.$t('m.m260'),
        cancelButtonText: this.$t('m.m129'),
        type: 'warning'
      })
        .then(() => {
          that.handleDeleteRequire(content)
        })
        .catch(() => { })
    },
    handleDeleteRequire: async function (content) {
      const res = await this.$store.dispatch('flow/clearFlow', {
        sopIds: [content.sopId]
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.handleCheckFlowList()
    }
  },
  beforeDestroy() { }
}
</script>

<style lang="scss" scoped>
.recycle-bin-content {
  width: 100%;
  height: 100%;
  position: relative;

  .n-top {
    width: calc(100% - 2.5rem);
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0 0 2.5rem;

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

  .main {
    width: calc(100% - 2.5rem - 0.625rem);
    height: calc(100% - 4.0625rem);
    padding: 2rem 0.625rem 0 2.5rem;

    .top {
      width: 100%;
      height: 3.75rem;
      display: flex;
      align-items: center;
      justify-content: flex-end;

      .t-search {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        margin-right: 1.25rem;
      }

      .t-menu {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }

    .mid {
      width: 100%;
      height: calc(100% - 3.75rem - 40px);

      .table-icon {
        flex-shrink: 0;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: .5rem;
        object-fit: contain;
      }
    }
  }

}
</style>
