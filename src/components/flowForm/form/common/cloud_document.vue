<template>
  <div class="cloud-document">
    <!-- <div class="cloud-document-t">
      <div class="cloud-document-t-l"></div>
      <div class="cloud-document-t-m">
        <span>{{ $t('m.m400') }}</span>
      </div>
      <div class="cloud-document-t-r">
        <img :src="require('@/assets/flow/ic_close.png')" alt="">
      </div>
    </div> -->
    <div class="cloud-document-m">
      <div class="cloud-document-m-t">
        <el-input v-model="searchParams.condition" :placeholder="$t('m.m405')" @input="handleGetCloudDocument"
          clearable>
          <i slot="prefix" class="el-input__icon el-icon-search"></i>
        </el-input>
      </div>
      <div class="cloud-document-m-m">
        <el-table ref="CloudDocumentMultiTable" height="300" :data="cloudDocumentData" tooltip-effect="dark"
          style="width: 100%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55">
          </el-table-column>
          <el-table-column :label="$t('m.m401')" width="120">
            <template slot-scope="scope">
              <div class="datum-item img" v-if="scope.row.datumType == 1" @click="handleSkipDatum(scope.row.datumUrl)">
                <img :src="scope.row.datumUrl" alt="">
              </div>
              <div class="datum-item default" v-if="scope.row.datumType == 2"
                @click="handleSkipDatum(scope.row.datumUrl)">
                <img :src="require('@/assets/image/icon/icon_mp4.png')" alt="">
              </div>
              <div class="datum-item default" v-if="scope.row.datumType == 3"
                @click="handleSkipDatum(scope.row.datumUrl)">
                <img :src="require('@/assets/image/icon/icon_pdf.png')" alt="">
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="datumName" :label="$t('m.m402')" width="120" show-overflow-tooltip>
          </el-table-column>
          <el-table-column prop="datumType" :label="$t('m.m403')">
            <template slot-scope="scope">
              <span>{{ showDatumTypeLabel(scope.row.datumType) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="address" :label="$t('m.m404')">
          </el-table-column>
        </el-table>
      </div>

    </div>
    <div class="cloud-document-b">
      <div class="cloud-document-b-m">
        <div class="cloud-document-b-mi blue" @click="handleSure">
          <span>{{ $t('m.m260') }}</span>
        </div>
        <div class="cloud-document-b-mi white" @click="handleCancel">
          <span>{{ $t('m.m129') }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'cloudDocument',
  data() {
    return {
      searchParams: {
        condition: ''
      },
      cloudDocumentData: [],
      multipleSelection: []
    }
  },
  created() {
    this.handleGetCloudDocument()
  },
  methods: {
    showDatumTypeLabel: function (type) {
      if (type == 1) {
        return this.$t('m.m184')
      } else if (type == 2) {
        return this.$t('m.m185')
      } else if (type == 3) {
        return 'PDF'
      }
    },
    handleGetCloudDocument: async function () {
      const res = await this.$store.dispatch('common/getCloudDocument', {
        datumName: this.searchParams.condition
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.cloudDocumentData = res.data
    },
    handleSelectionChange: function (val) {
      this.multipleSelection = val
    },
    handleSure: function () {
      if (this.multipleSelection && this.multipleSelection.length > 0) {
        this.$emit('handleSureCloudDocument', this.multipleSelection)
        this.handleCancel()
      } else {
        this.$message.error(this.$t('m.m428'))
      }
    },
    handleCancel: function () {
      this.$emit('handleCloseCloudDocumentDialog')
    },
    handleSkipDatum: function (url) {
      window.open(url, '_blank')
    }
  }
}
</script>
<style lang="scss" scoped>
.cloud-document {
  .cloud-document-m {
    width: 100%;

    .cloud-document-m-t {
      width: 100%;
      margin-bottom: 24px;
    }

    .cloud-document-m-m {
      .datum-item {
        flex-shrink: 0;
        cursor: pointer;
        background-color: #f2f7fe;
        border-radius: 4px;

        &.img {
          width: 60px;
          height: 60px;
          padding: 11px 3px;

          img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
        }

        &.default {
          width: 60px;
          height: 60px;
          padding: 7px 11px;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }

  .cloud-document-b {
    width: 100%;
    margin-top: 20px;

    .cloud-document-b-m {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;

      .cloud-document-b-mi {
        cursor: pointer;
        flex-shrink: 0;
        padding: 6px 30px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #2883FB;
        margin-left: 20px;

        span {
          font-size: 16px;
        }

        &.blue {
          background-color: #2883FB;

          span {
            color: #FFFFFF;
          }
        }

        &.white {
          background-color: #FFFFFF;

          span {
            color: #2883FB;
          }
        }
      }
    }
  }
}
</style>
