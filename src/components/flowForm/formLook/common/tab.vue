<template>
  <div class="form-node-tab">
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
</template>
<script>
export default {
  name: 'nodeFormTab',
  props: ['tabActive', 'options'],
  data() {
    return {
    }
  },
  methods: {
    handleSetTagActive: function (type) {
      this.$parent.tabActive = type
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
  justify-content: flex-start;
  border-bottom: 1px solid #DDDDDD;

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
</style>
