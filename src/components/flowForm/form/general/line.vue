<template>
  <div class="form-container" v-if="valueTypeList && valueTypeList.length > 0">
    <div class="form-line-title">
      <div class="form-line-t-l">
        <span>{{ $t('m.m418') }}</span>
      </div>
      <div class="form-line-t-r">
      </div>
    </div>
    <div class="form-line-m">
      <el-form class="node-right-form" ref="form" :inline="false">
        <div class="form-node-t">
          <el-form-item :label="$t('m.m225')" label-width="80px">
            <el-select size="small" v-model="conditionItem.valueType" :placeholder="$t('m.m226')"
              @change="handleValeTypeChange">
              <el-option v-for="option in valueTypeList" :key="option.value" :label="option.label"
                :value="option.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('m.m227')" label-width="80px">
            <el-select size="small" v-model="conditionItem.operatorType" :placeholder="$t('m.m226')"
              @visible-change="handleGetOperatorTypeList">
              <el-option v-for="option in operatorTypeList" :key="option.value" :label="option.label"
                :value="option.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('m.m228')" label-width="80px">
            <template v-if="fieldType">
              <el-input size="small" v-model="conditionItem.value" v-if="fieldType == 'input' &&
    (conditionItem.valueType != 'numValue' ||
      conditionItem.valueType == 'brandRecognition')
    " maxlength="20" @change="handleConditionValueInputChange"></el-input>
              <el-input-number size="small" controls-position="right" v-model="conditionItem.value" v-if="fieldType == 'input' && conditionItem.valueType == 'numValue'
    " maxlength="20" @change="handleConditionValueInputChange"></el-input-number>
              <el-select v-if="fieldType != 'input' &&
    conditionItem.valueType != 'arRecognitionList'
    " size="small" v-model="conditionItem.value" :placeholder="$t('m.m226')"
                @change="handleConditionValueOptionChange">
                <el-option v-for="option in fieldValues" :key="option.value" :label="option.label"
                  :value="option.value">
                </el-option>
              </el-select>
              <!-- AR识图 -->
              <el-select popper-class="arRecognitionSelect" v-if="fieldType != 'input' &&
    conditionItem.valueType == 'arRecognitionList'
    " size="small" v-model="conditionItem.value" :placeholder="$t('m.m226')"
                @change="handleConditionValueOptionChange">
                <el-option v-for="option in fieldValues" :key="option.value" :label="option.label"
                  :value="option.value">
                  <img class="sOperatorImg" :src="option.label" alt="" />
                </el-option>
              </el-select>
            </template>
          </el-form-item>
        </div>
        <div class="form-node-pemnu">
          <div class="form-node-p-t">
            <div class="form-node-p-tl">
              <span>{{ $t('m.m229') }}</span> <span class="mustCss">*</span>
            </div>
            <div class="form-node-p-tr">
              <el-tooltip class="form-node-p-tri" effect="dark" :content="$t('m.m230')" placement="top">
                <div class="ef-tooltar-ri">
                  <div @click="handleAddConditionGroup">
                    <span>()</span>
                  </div>
                </div>
              </el-tooltip>
              <el-tooltip class="form-node-p-tri" effect="dark" :content="$t('m.m231')" placement="top">
                <div class="ef-tooltar-ri">
                  <div class="" @click="handleAddCondition">
                    <i class="el-icon-plus"></i>
                  </div>
                </div>
              </el-tooltip>

              <div class="form-node-p-tri" @click="conditionVisible = !conditionVisible">
                <i :class="{
    'el-icon-arrow-down': conditionVisible,
    'el-icon-arrow-right': !conditionVisible
  }"></i>
              </div>
            </div>
          </div>
          <div class="form-node-p-c" v-if="conditionVisible">
            <div class="form-node-p-ci" v-for="(item, index) in conditionData" :key="`condition_${index}`">
              <template v-if="item.type == 'group'">
                <div class="form-node-p-cig-s">
                  <div class="form-node-p-cig-sl">
                    <div class="form-node-p-cig-sll">
                      <el-tooltip class="form-node-p-tri" effect="dark" :content="$t('m.m232')" placement="top">
                        <div class="ef-tooltar-ri">
                          <span class="blue" @click="handleChangeJoint(item)">{{
    showJointLabel(item.joint)
  }}</span>
                        </div>
                      </el-tooltip>
                    </div>
                    <div class="form-node-p-cig-slr">(</div>
                  </div>
                  <div class="form-node-p-cig-sr">
                    <div class="form-node-p-cig-sri" @click="handleAddNodeCondition(item)">
                      <i class="el-icon-plus"></i>
                    </div>
                    <div class="form-node-p-cig-sri del" @click="handleDelCondition(index, 'parent')">
                      <i class="el-icon-close"></i>
                    </div>
                  </div>
                </div>
                <div class="form-node-p-cig-m">
                  <template v-if="item.children && item.children.length > 0">
                    <div class="form-node-p-cig-mi" v-for="(cItem, cIndex) in item.children" :key="`c_child_${cIndex}`">
                      <div class="form-node-p-cig-mii first">
                        <el-tooltip class="form-node-p-tri" effect="dark" :content="$t('m.m232')" placement="top">
                          <div class="ef-tooltar-ri">
                            <span class="blue" @click="handleChangeJoint(cItem)">{{ showJointLabel(cItem.joint)
                              }}</span>
                          </div>
                        </el-tooltip>
                      </div>
                      <div class="form-node-p-cig-mii textEllipsis">
                        <el-tooltip class="item" effect="dark" :content="showValueType(cItem.valueType)"
                          placement="top-start">
                          <span>{{ showValueType(cItem.valueType) }}</span>
                        </el-tooltip>
                      </div>
                      <div class="form-node-p-cig-mii textEllipsis">
                        <el-tooltip class="item" effect="dark" :content="showOperatorType(cItem.operatorType)"
                          placement="top-start">
                          <span>{{ showOperatorType(cItem.operatorType) }}</span>
                        </el-tooltip>
                      </div>
                      <div class="form-node-p-cig-mii textEllipsis">
                        <el-tooltip class="item" effect="dark" :content="showValueContent(cItem.label)"
                          placement="top-start">
                          <span>{{ cItem.label }}</span>
                        </el-tooltip>
                      </div>
                      <div class="form-node-p-cig-mii del" @click="handleDelCondition(cIndex, 'node', item)">
                        <i class="el-icon-close"></i>
                      </div>
                    </div>
                  </template>
                </div>
                <div class="form-node-p-cig-e">)</div>
              </template>
              <template v-else>
                <div class="form-node-p-cii-i">
                  <div class="form-node-p-cii-il">
                    <el-tooltip class="form-node-p-tri" effect="dark" :content="$t('m.m232')" placement="top">
                      <div class="ef-tooltar-ri">
                        <span class="blue" @click="handleChangeJoint(item)">{{
    showJointLabel(item.joint)
  }}</span>
                      </div>
                    </el-tooltip>
                  </div>
                  <div class="form-node-p-cii-im">
                    <div class="form-node-p-cii-imi textEllipsis">
                      <el-tooltip class="item" effect="dark" :content="showValueType(item.valueType)"
                        placement="top-start">
                        <span>{{ showValueType(item.valueType) }}</span>
                      </el-tooltip>
                    </div>
                    <div class="form-node-p-cii-imi textEllipsis">
                      <el-tooltip class="item" effect="dark" :content="showOperatorType(item.operatorType)"
                        placement="top-start">
                        <span>{{ showOperatorType(item.operatorType) }}</span>
                      </el-tooltip>
                    </div>
                    <div class="form-node-p-cii-imi textEllipsis">
                      <el-tooltip class="item" effect="dark" :content="showValueContent(item.label)"
                        placement="top-start">
                        <span v-if="item.label.toString().indexOf('http') < 0">
                          {{ item.label }}</span>
                        <img class="operatorImg" v-else :src="item.label" alt="" />
                      </el-tooltip>
                    </div>
                  </div>
                  <div class="form-node-p-cii-ir">
                    <div class="form-node-p-cii-iri" @click="handleDelCondition(index, 'parent')">
                      <i class="el-icon-close"></i>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </el-form>
    </div>
  </div>
</template>
<script>
import { ObjectTrans, getUUID } from '@/utils'
export default {
  name: 'lineFormView',
  props: ['lf'],
  data() {
    return {
      conditionVisible: true,
      viewForm: {},
      valueTypeList: [],
      operatorTypeList: [],
      operatorAllTypeList: [],
      fieldType: '',
      fieldAllValues: [],
      fieldValues: [],
      conditionItem: {
        joint: '1',
        valueType: undefined,
        operatorType: undefined,
        value: undefined,
        label: undefined
      },
      currentNode: {},
      conditionData: []
    }
  },
  watch: {
    conditionData: {
      handler(val) {
        this.$store.commit('flow/SET_FLOWLINEDATA', val)
      },
      deep: true
    },
    '$store.getters.flow.activeElement': {
      handler(val) {
        if (val) {
          this.handleClearCondition()
          this.handleGetConditionKeys()
        }
      },
      deep: true
    }
  },
  created() {
    this.handleInitData()
  },
  methods: {
    handleDel: async function () {
      this.lf.graphModel.deleteEdgeById(this.$store.getters.flow.activeElement.id)
    },
    showJointLabel: function (val) {
      if (val == 1) {
        return 'and'
      } else if (val == 2) {
        return 'or'
      }
    },
    handleInitData: async function () {
      await this.handleGetAllOperatorTypeList()
      this.handleGetConditionKeys()
    },
    handleGetConditionKeys: async function () {
      const res = await this.$store.dispatch('condition/getConditionKeys', {
        id: this.$store.getters.flow.activeElement.id
      })
      if (res.code != 200) {
        // this.$store.commit('flow/SET_SAVEBTNVISIBLE', false)
        this.valueTypeList = []
        this.$message.error(res.msg)
        return false
      }
      if (res.data && res.data.length > 0) {
        // this.$store.commit('flow/SET_SAVEBTNVISIBLE', true)
        this.valueTypeList = res.data
        this.handleGetConditionDetail()
      } else {
        // this.$store.commit('flow/SET_SAVEBTNVISIBLE', false)
        this.valueTypeList = []
      }
    },
    handleValeTypeChange: async function (val) {
      const res = await this.$store.dispatch(
        'condition/getConditionFieldValues',
        {
          id: this.$store.getters.flow.activeElement.id
        }
      )
      if (res.code != 200) {
        this.$message.error(res.msg)
        this.fieldValues = []
        return false
      }
      if (res.data && res.data.length > 0) {
        this.fieldAllValues = res.data
        res.data.forEach((item) => {
          if (item.fieldKey == val) {
            if (!item.fieldValue) {
              this.fieldType = 'input'
              this.fieldValues = []
            } else {
              this.fieldType = 'select'
              this.fieldValues = item.fieldValue
            }
          }
        })
      } else {
        this.fieldType = ''
        this.fieldValues = []
        this.fieldAllValues = []
      }
    },
    showValueLabel: function (type, value) {
      let label = ''
      const fieldAllValues = this.fieldAllValues
      for (let i = 0; i < fieldAllValues.length; i++) {
        const item = fieldAllValues[i]
        if (item.fieldKey == type) {
          if (!item.fieldValue) {
            label = value
          } else {
            for (let j = 0; j < item.fieldValue.length; j++) {
              const cItem = item.fieldValue[j]
              if (value == cItem.value) {
                label = cItem.label
              }
            }
          }
        }
      }
      return label
    },
    handleGetAllOperatorTypeList: async function () {
      const res = await this.$store.dispatch(
        'condition/getConditionAllOperator'
      )
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.operatorAllTypeList = res.data
    },
    handleGetConditionDetail: async function () {
      if (!this.$store.getters.flow.activeElement.id) {
        return false
      }
      const res = await this.$store.dispatch('condition/getConditionDetail', {
        id: this.$store.getters.flow.activeElement.id
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      this.conditionData = !res.data ? [] : res.data
    },
    // 选择参数类型进 获取操作符
    handleGetOperatorTypeList: async function (visible) {
      if (!visible || !this.conditionItem.valueType) {
        return false
      }
      const res = await this.$store.dispatch('condition/getConditionOperator', {
        fieldKey: this.conditionItem.valueType
      })
      if (res.code != 200) {
        this.operatorTypeList = []
        this.$message.error(res.msg)
        return false
      }
      this.operatorTypeList = res.data
    },
    handleAddConditionGroup() {
      const conditionData = ObjectTrans(this.conditionData)
      const uuid = getUUID()
      const groupItem = {
        id: uuid,
        type: 'group',
        joint: '1',
        children: []
      }
      this.currentNode = groupItem
      conditionData.push(groupItem)
      this.conditionData = conditionData
    },
    handleAddNodeCondition(content) {
      if (!this.handleJuCondition()) {
        return false
      }
      const conditionData = ObjectTrans(this.conditionData)
      this.currentNode = content
      for (let i = 0; i < conditionData.length; i++) {
        const item = conditionData[i]
        const uuid = getUUID()
        let conditionItem
        if (item.id == this.currentNode.id) {
          const conditionItem = {
            id: uuid,
            type: 'node',
            joint: 1,
            valueType: this.conditionItem.valueType,
            operatorType: this.conditionItem.operatorType,
            value: this.conditionItem.value,
            label: this.conditionItem.label
          }
          item.children.push(conditionItem)
        }
      }
      this.conditionData = conditionData
      this.handleClearCondition()
    },
    handleAddCondition() {
      if (!this.handleJuCondition()) {
        return false
      }
      const conditionData = ObjectTrans(this.conditionData)
      const uuid = getUUID()
      const conditionItem = {
        id: uuid,
        type: 'node',
        joint: 1,
        valueType: this.conditionItem.valueType,
        operatorType: this.conditionItem.operatorType,
        value: this.conditionItem.value,
        label: this.conditionItem.label
      }
      conditionData.push(conditionItem)
      this.conditionData = conditionData
      this.handleClearCondition()
    },
    handleJuCondition() {
      if (!this.conditionItem.valueType) {
        this.$message.error(this.$t('m.m295'))
        return false
      }
      if (!this.conditionItem.operatorType) {
        this.$message.error(this.$t('m.m172'))
        return false
      }
      if (!(this.conditionItem.value || this.conditionItem.value === 0)) {
        this.$message.error(this.$t('m.m296'))
        return false
      }
      return true
    },
    handleClearCondition: function () {
      this.fieldType = ''
      this.fieldValues = []
      this.conditionItem = {
        joint: '1',
        valueType: '',
        operatorType: '',
        value: undefined,
        label: undefined
      }
    },
    handleDelCondition(index, type, pItem) {
      const conditionData = ObjectTrans(this.conditionData)
      if (type == 'parent') {
        conditionData.splice(index, 1)
        this.conditionData = conditionData
      } else if (type == 'node') {
        pItem.children.splice(index, 1)
      }
    },
    handleChangeJoint: function (item) {
      const oldItem = ObjectTrans(item)
      if (oldItem.joint == 1) {
        item.joint = 2
      } else if (oldItem.joint == 2) {
        item.joint = 1
      }
    },
    showValueContent: function (val) {
      return val.toString()
    },
    showValueType: function (val) {
      const valueTypeList = ObjectTrans(this.valueTypeList)
      let label = ''
      valueTypeList.forEach((item) => {
        if (item.value == val) {
          label = item.label
        }
      })
      return label.toString()
    },
    showOperatorType: function (val) {
      const operatorAllTypeList = ObjectTrans(this.operatorAllTypeList)
      let label = ''
      operatorAllTypeList.forEach((item) => {
        if (item.value == val) {
          label = item.label
        }
      })
      return label.toString()
    },
    handleConditionValueInputChange(val) {
      this.$set(this.conditionItem, 'label', val)
    },
    handleConditionValueOptionChange(val) {
      const label = this.showValueLabel(this.conditionItem.valueType, val)
      this.$set(this.conditionItem, 'label', label)
    }
  }
}
</script>
<style lang="scss" scoped>
.form-container {
  width: 100%;
  height: 100%;

  .form-line-title {
    width: calc(100% - 32px);
    padding: 0 16px;
    height: 52px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #DDDDDD;

    .form-line-t-l {
      span {
        font-size: 16px;
        color: #333333;
      }
    }

    .form-line-t-r {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        width: 100%;
        height: 100%;
      }
    }
  }

  .form-line-m {
    padding: 16px 16px;

    .form-node-t {
      border-bottom: 1px solid #DDDDDD;
    }
  }

}
</style>
