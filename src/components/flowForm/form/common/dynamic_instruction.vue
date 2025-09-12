<template>
  <div class="form-node-dynamic">
    <div class="form-node-dy-t">
      <div class="form-node-dy-tl">
        <div class="form-node-dy-tll">
          <span>{{ $t('m.m244') }}</span>
        </div>
        <div class="form-node-dy-tlr">
          <!-- <el-tooltip :content="`${$t('m.m323')}`" placement="top" v-if="$store.getters.user.companyMeal.DYNAMIC_FEEDBACK_TEMPLATE !=
            1
            ">
            <el-switch size="small" v-model="viewProps.submitRequire" active-value="1" inactive-value="0"
              @change="handleChangeCustomVisible" disabled>
            </el-switch>
          </el-tooltip> -->
          <el-switch size="small" v-model="viewProps.submitRequire" active-value="1" inactive-value="0"
            @change="handleChangeCustomVisible">
          </el-switch>

        </div>
        <template v-if="viewProps.submitRequire == 1">
          <div class="form-node-dy-tll marginLeft">
            <span>{{ $t('m.m433') }}</span>
          </div>
          <div class="form-node-dy-tlr">
            <el-switch size="small" v-model="viewProps.judgeRequire" active-value="1" inactive-value="0">
            </el-switch>
          </div>
        </template>
      </div>
      <div class="form-node-dy-tr" v-if="viewProps.submitRequire == 1">
        <div class="form-node-dy-tri" @click="handleAddCustom">
          <i class="el-icon-circle-plus-outline"></i>
        </div>
      </div>
    </div>
    <div class="form-node-dy-row wsl-hide-scroll" ref="nodeDyRowRef" v-if="viewProps.submitRequire == 1">
      <div class="form-node-dy-mi borderB" v-for="(item, index) in viewProps.customButtons" :key="`custom_${index}`">
        <div class="form-node-dy-mit">
          <div class="form-node-dy-mit-l">
            <span>{{ $t('m.m415') }} {{ index + 1 }}</span> <img :src="require('@/assets/flow/ic_cancellation.png')"
              alt="" @click="handleDelOption(index)">
          </div>
          <div class="form-node-dy-mit-r">
            <el-tooltip :content="`${$t('m.m429')}`" placement="top">
              <img :src="require('@/assets/flow/ic_pinyin.png')" alt=""
                @click="handleChangePinStatus(item.pinStatus, index)">
            </el-tooltip>
          </div>
        </div>
        <div class="form-node-dy-mim">
          <div class="form-node-dy-mim-t">
            <div class="form-node-dy-mim-tl">
              <el-input size="small" class="options" v-model="item.zh" :key="`custom_i_zh_${index}`"
                :placeholder="$t('m.m245')" maxlength="5"></el-input>
            </div>
            <div class="form-node-dy-mim-tm" v-if="viewProps.judgeRequire == 1">
              <el-radio-group class="directive-radio" v-model="item.status">
                <el-radio class="normal" :label="1">{{ $t('m.m167') }}</el-radio>
                <el-radio class="error" :label="0">{{ $t('m.m396') }}</el-radio>
              </el-radio-group>
            </div>
          </div>
          <template v-if="item.pinStatus === 1">
            <div class="form-node-dy-mim-b">

              <el-input size="small" class="options" v-model="item.pinyin" :key="`custom_i_py_${index}`"
                @blur="handleCheckHasWholeAngle" :placeholder="$t('m.m247')"></el-input>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { ObjectTrans, checkHasWholeAngle, sleep } from '@/utils'
export default {
  name: 'DynamicInstructionView',
  props: ['dynamicProps'],
  data() {
    return {
      viewProps: this.dynamicProps,
      instructionTypeList: []
    }
  },
  watch: {
    '$store.getters.flow.flowFormData': {
      handler(val) {
        this.viewProps = val
      },
      deep: true
    }
  },
  mounted() {
    this.handleInitInstructionTypeList()
  },
  methods: {
    handleInitInstructionTypeList: function () {
      this.instructionTypeList = [{
        label: this.$t('m.m167'),
        value: '1'
      }, {
        label: this.$t('m.m396'),
        value: '0'
      }]
    },
    handleAddCustom: async function () {
      const newCustom = this.viewProps.customButtons
      if (newCustom && newCustom.length >= 5) {
        this.$message.warning(`${this.$t('m.m248')} 5 ${this.$t('m.m248_1')}`)
        return false
      }
      newCustom.push({
        zh: '',
        en: '',
        status: 1,
        pinyin: '',
        pinStatus: 0
      })
      this.$set(this.viewProps, 'customButtons', newCustom)
      const nodeDyRowRef = this.$refs.nodeDyRowRef
      await sleep(1000 * 0.2)
      if (nodeDyRowRef && nodeDyRowRef.scrollHeight) {
        this.$refs.nodeDyRowRef.scrollTop = nodeDyRowRef.scrollHeight;
      }
    },
    handleDelOption: function (index) {
      const newCustom = ObjectTrans(this.viewProps.customButtons)
      if (newCustom && newCustom.length < 2) {
        this.$message.warning(`${this.$t('m.m249')}1${this.$t('m.m249_1')}`)
        return false
      }
      newCustom.splice(index, 1)
      this.$set(this.viewProps, 'customButtons', newCustom)
    },
    handleChangeCustomVisible: function (val) {
      if (val == 1) {
        this.handleAddCustom()
      } else {
        this.$set(this.viewProps, 'customButtons', [])
      }
    },
    handleCheckHasWholeAngle: function (e) {
      const res = checkHasWholeAngle(e.target.value)
      if (res) {
        this.$message.error(this.$t('m.m250'))
      }
    },
    handleChangePinStatus: function (type, index) {
      const tRes = type == 1 ? 0 : 1
      this.$set(this.viewProps.customButtons[index], 'pinStatus', tRes)
    }
  }
}
</script>
<style lang="scss" scoped>
.form-node-dynamic {
  width: 100%;
  height: calc(100% - 110px);

  .form-node-dy-t {
    padding: 8px 16px;
    display: flex;
    flex-shrink: 0;
    height: 40px;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #dddddd;

    .form-node-dy-tl {
      width: calc(100% - 60px);
      display: flex;
      align-items: center;

      .form-node-dy-tll {
        margin-right: 6px;

        &.marginLeft {
          margin-left: 20px;
        }

        span {
          font-size: 16px;
          color: #333;
        }
      }

      .form-node-dy-tlr {}
    }

    .form-node-dy-tr {
      display: flex;

      .form-node-dy-tri {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        cursor: pointer;
      }
    }
  }

  .form-node-dy-row {
    width: 100%;
    height: 100%;
    overflow: hidden;
    overflow-y: scroll;

    .form-node-dy-mi {
      padding: 16px;

      &.borderB {
        border-bottom: 1px solid #dddddd;
      }

      &:last-of-type {
        border-bottom: 1px solid transparent;
      }

      .form-node-dy-mit {
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .form-node-dy-mit-l {
          display: flex;
          align-items: center;

          span {
            font-size: 14px;
            color: #7a7f88;
          }

          img {
            width: 14px;
            height: 14px;
            margin-left: 7px;
            cursor: pointer;
          }
        }

        .form-node-dy-mit-r {
          cursor: pointer;

          img {
            width: 20px;
            height: 20px;
          }
        }
      }

      .form-node-dy-mim {
        .form-node-dy-mim-t {
          display: flex;
          align-items: center;
          margin-bottom: 8px;

          .form-node-dy-mim-tl {
            width: 100%;
          }

          .form-node-dy-mim-tm {
            margin-left: 16px;
            flex-shrink: 0;
            width: 170px;
          }

          .form-node-dy-mim-tr {
            margin-left: 16px;
            flex-shrink: 0;
            width: 20px;
            height: 20px;
            cursor: pointer;

            img {
              width: 100%;
              height: 100%;
            }
          }
        }

        .form-node-dy-mim-b {
          .el-input {
            width: 100%;
          }
        }

      }
    }
  }
}
</style>
