<template>
  <div class="form-node-dynamic">
    <div class="form-node-dy-t">
      <div class="form-node-dy-tl">
        <div class="form-node-dy-tll">
          <span>{{ $t('m.m244') }}</span>
        </div>
      </div>
    </div>
    <div class="form-node-dy-row wsl-hide-scroll" ref="nodeDyRowRef" v-if="viewProps.submitRequire == 1">
      <div class="form-node-dy-mi borderB" v-for="(item, index) in viewProps.customButtons" :key="`custom_${index}`">
        <div class="form-node-dy-mit">
          <span>{{ $t('m.m415') }} {{ index + 1 }}</span>
        </div>
        <div class="form-node-dy-mim">
          <div class="form-node-dy-mim-t">
            <div class="form-node-dy-mim-tl">
              <el-input size="small" class="options" v-model="item.zh" :key="`custom_i_zh_${index}`"
                :placeholder="$t('m.m245')" maxlength="5" disabled></el-input>
            </div>
            <div class="form-node-dy-mim-tm">
              <el-radio-group v-model="item.status" disabled>
                <el-radio :label="1">{{ $t('m.m167') }}</el-radio>
                <el-radio :label="0">{{ $t('m.m396') }}</el-radio>
              </el-radio-group>
            </div>
            <div class="form-node-dy-mim-tr">
              <img :src="require('@/assets/flow/ic_pinyin.png')" alt="">
            </div>
          </div>
          <div class="form-node-dy-mim-b" v-if="item.pinStatus == 1">
            <el-input size="small" class="options" v-model="item.pinyin" :key="`custom_i_py_${index}`"
              @blur="handleCheckHasWholeAngle" :placeholder="$t('m.m247')" disabled></el-input>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { ObjectTrans, checkHasWholeAngle, sleep } from '@/utils'
export default {
  name: 'dynamicInstruction',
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
    handleDelOption: function (index) {
      const newCustom = ObjectTrans(this.viewProps.customButtons)
      if (newCustom && newCustom.length < 2) {
        this.$message.warning(`${this.$t('m.m249')}1${this.$t('m.m249_1')}`)
        return false
      }
      newCustom.splice(index, 1)
      this.$set(this.viewProps, 'customButtons', newCustom)
    },
    handleCheckHasWholeAngle: function (e) {
      const res = checkHasWholeAngle(e.target.value)
      if (res) {
        this.$message.error(this.$t('m.m250'))
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.form-node-dynamic {
  width: calc(100% - 32px);
  height: calc(100% - 110px);
  padding: 8px 16px;

  .form-node-dy-t {
    display: flex;
    flex-shrink: 0;
    height: 40px;
    align-items: center;
    justify-content: space-between;

    .form-node-dy-tl {
      width: calc(100% - 60px);
      display: flex;
      align-items: center;

      .form-node-dy-tll {
        margin-right: 6px;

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
      padding-bottom: 20px;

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

        span {
          font-size: 14px;
          color: #7a7f88;
        }

        i {
          font-size: 14px;
          margin-left: 7px;
          color: #ff5858;
          cursor: pointer;
        }
      }

      .form-node-dy-mim {
        .form-node-dy-mim-t {
          display: flex;
          align-items: center;
          margin-bottom: 8px;

          .form-node-dy-mim-tl {
            margin-right: 16px;
          }

          .form-node-dy-mim-tm {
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
