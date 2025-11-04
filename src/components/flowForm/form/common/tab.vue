<template>
  <div class="form-node-tab">
    <div class="form-node-tab-l">
      <template v-if="options.includes(1)">
        <div class="form-node-t-i" :class="tabActive == 1 ? 'active' : ''" @click="handleSetTagActive(1)">
          <span>{{ $t('m.m391') }}</span>
        </div>
      </template>
      <template v-if="options.includes(2)">
        <div class="form-node-t-i" :class="tabActive == 2 ? 'active' : ''" @click="handleSetTagActive(2)">
          <span>{{ $t('m.m229') }}</span>
        </div>
      </template>
      <template v-if="options.includes(3)">
        <div class="form-node-t-i" :class="tabActive == 3 ? 'active' : ''" @click="handleSetTagActive(3)">
          <span>{{ $t('m.m392') }}</span>
        </div>
      </template>
    </div>
    <div class="form-node-tab-r">
      <div class="form-node-t-save" @click="handleAutoSave">
        <span>{{ $t('m.m50') }}</span>
      </div>
    </div>
  </div>
</template>
<script>
import { FormTransTemplate, ObjectTrans, sleep } from '@/utils'
export default {
  name: 'nodeFormTab',
  props: ['tabActive', 'options'],
  data() {
    return {
    }
  },
  mounted() {
    // 统一入口：接收全局触发的自动保存（如画布空白点击关闭卡片时）
    this.$bus.$on('triggerNodeAutoSave', this.handleAutoSave)
  },
  beforeDestroy() {
    this.$bus.$off('triggerNodeAutoSave', this.handleAutoSave)
  },
  methods: {
    handleSetTagActive: async function (type) {
      this.$store.commit('flow/SET_FORMAUTOSAVE', false)
      this.$parent.tabActive = type
      await sleep(1000 * 0.5)
      this.$store.commit('flow/SET_FORMAUTOSAVE', true)
    },
    handleAutoSave: async function () {
      console.log('handleSaveForm-节点自动保存')
      const that = this
      const stepContent = FormTransTemplate(
        this.$store.getters.flow.flowFormData,
        this.$store.getters.flow.flowTemplateData,
        this.$store.getters.flow.flowFormData.submitRequire
      )
      const stepUuid = this.$store.getters.flow.activeElement.id
      let nodeTitle = null
      if (this.$store.getters.flow.activeElement.type == 'yes_or_no') {
        nodeTitle = this.$store.getters.flow.flowFormData.yesOrNoTitle
      } else {
        nodeTitle = this.$store.getters.flow.flowFormData.title
      }
      this.$store.dispatch('step/autoSave', {
        data: {
          sopId: this.$store.getters.flow.flowData.sopId,
          stepUuid: stepUuid,
          statisticsTitle:
            this.$store.getters.flow.flowFormData.statisticsTitle,
          stepContent: JSON.stringify(stepContent),
          templateKey:
            this.$store.getters.flow.activeElement.type + '_template'
        }
      }).then(res => {
        if (res.code != 200) {
          this.$message.error(res.msg)
          return false
        }
        this.$bus.$emit('handleUpdateNodeData', 'node', nodeTitle, res.data.correct, stepUuid)
      }).catch(err => {
        this.$message.error(err)
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.form-node-tab {
  width: calc(100% - 32px);
  padding: 0 16px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #DDDDDD;

  .form-node-tab-l {
    display: flex;
    align-items: center;
    justify-content: flex-start;

    .form-node-t-i {
      margin-right: 40px;
      cursor: pointer;

      span {
        font-size: 16px;
        color: #767676;
      }

      &.active {
        span {
          color: #2883FB;
        }
      }
    }
  }

  .form-node-tab-r {
    flex-shrink: 0;
    padding: 5px 10px;
    background-color: #2883FB;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 3px;
    span {
      cursor: pointer;
      font-size: 12px;
      color: #fff;
    }
  }

}
</style>
