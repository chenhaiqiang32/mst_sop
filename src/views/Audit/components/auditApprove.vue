<template>
  <div class="audit-approve">
    <el-form :model="approveForm" :rules="approveRules" ref="approveForm" label-width="100px">
      <el-form-item :label="$t('m.m478')" prop="approveComment">
        <el-input
          v-model="approveForm.approveComment"
          type="textarea"
          :rows="4"
          :placeholder="$t('m.m479')"
          maxlength="500"
          show-word-limit>
        </el-input>
      </el-form-item>
    </el-form>
    <div class="dialog-footer">
      <el-button @click="handleCancel">{{ $t('m.m129') }}</el-button>
      <el-button type="primary" @click="handleConfirm" :loading="loading">{{ $t('m.m260') }}</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'auditApprove',
  props: {
    propsParams: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      loading: false,
      approveForm: {
        approveComment: ''
      },
      approveRules: {
        approveComment: [
          { required: true, message: this.$t('m.m479'), trigger: 'blur' }
        ]
      }
    };
  },
  methods: {
    handleCancel() {
      this.$emit('handleCloseApprove');
    },
    async handleConfirm() {
      try {
        await this.$refs.approveForm.validate();
        this.loading = true;
        
        const res = await this.$store.dispatch('audit/approveSop', {
          sopId: this.propsParams.sopId,
          approveComment: this.approveForm.approveComment
        });
        
        if (res.code === 200) {
          this.$message.success(this.$t('m.m496'));
          this.$emit('handleCloseApprove');
        } else {
          this.$message.error(res.msg);
        }
      } catch (error) {
        console.error('审核通过失败:', error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.audit-approve {
  .dialog-footer {
    text-align: right;
    margin-top: 20px;
    
    .el-button {
      margin-left: 10px;
    }
  }
}
</style>
