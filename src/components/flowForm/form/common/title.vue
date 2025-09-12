<template>
  <div class="form-node-title">
    <div class="form-node-t-l">
      <span>{{ $t('m.m397') }} : {{ $store.getters.flow.activeElement.properties.name }}</span>
    </div>
    <div class="form-node-t-r">
      <el-tooltip class="item" effect="dark" :content="`${$t('m.m17')} (Backspace)`" placement="bottom">
        <div class="ef-tooltar-ri" @click="handleDel">
          <i class="el-icon-delete" style="color: red"></i>
        </div>
      </el-tooltip>
    </div>
  </div>
</template>
<script>
export default {
  name: 'nodeFormTitle',
  props: ['lf'],
  data() {
    return {
    }
  },
  methods: {
    handleDel: function () {
      this.lf.deleteNode(this.$store.getters.flow.activeElement.id)
    }
  }
}
</script>
<style lang="scss" scoped>
.form-node-title {
  width: calc(100% - 32px);
  padding: 0 16px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #DDDDDD;

  .form-node-t-l {
    span {
      font-size: 16px;
      color: #333333;
    }
  }

  .form-node-t-r {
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
</style>
