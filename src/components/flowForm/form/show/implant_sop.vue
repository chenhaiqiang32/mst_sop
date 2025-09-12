<template>
  <div class="form-container">
    <tab-main :tabActive="tabActive" :options="[1]"></tab-main>
    <div class="form-node-m wsl-hide-scroll">
      <template v-if="tabActive == 1">
        <!-- 标题 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m220') }}</span> <span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input type="text" size="small" :placeholder="$t('m.m218')" maxlength="50"
              v-model="viewProps.title"></el-input>
          </div>
        </div>
        <!-- 嵌套流程选择 -->
        <div class="form-node-m-i">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t('m.m472') }}</span> <span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-select
              class="nodeFormFontSizeSelect"
              v-model="viewProps.implantSop"
              filterable
              :placeholder="$t('m.m472')"
              @change="handleSopChange">
              <el-option
                v-for="item in sopList"
                :key="item.sopCode"
                :label="item.sopName"
                :value="item.sopCode">
              </el-option>
            </el-select>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
import TabMain from '../common/tab.vue'
import { getImplantSopList } from '@/api/flow'

export default {
  name: 'implantSopFormView',
  props: ['lf'],
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      tabActive: 1,
      sopList: []
    }
  },
  watch: {
    '$store.getters.flow.flowFormData': {
      handler(val) {
        this.viewProps = val
      },
      deep: true
    },
    viewProps: {
      handler(val) {
        this.$store.getters.flow.flowFormData = val
      },
      deep: true
    }
  },
  mounted() {
    this.getSopList()
  },
  components: {
    TabMain
  },
  methods: {
    async getSopList() {
      try {
        const res = await getImplantSopList({})
        if (res.code === 200) {
          this.sopList = res.data || []
        }
      } catch (error) {
        console.error('获取嵌套流程列表失败:', error)
      }
    },
    handleSopChange(value) {
      const selectedSop = this.sopList.find(item => item.sopCode === value)
      if (selectedSop) {
        this.viewProps.selectedSopName = selectedSop.sopName
        this.viewProps.fieldValue = selectedSop.sopCode
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import url('@/style/reset-node-form/index.scss');
</style>
