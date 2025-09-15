<template>
  <div class="audit-reject">
    <el-form :model="rejectForm" :rules="rejectRules" ref="rejectForm" label-width="100px">
      <el-form-item :label="$t('m.m480')" prop="rejectReason">
        <el-select v-model="rejectForm.rejectReason" :placeholder="$t('m.m481')" style="width: 100%">
          <el-option
            v-for="item in rejectReasons"
            :key="item.value"
            :label="item.label"
            :value="item.value">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item :label="$t('m.m482')" prop="rejectComment">
        <el-input
          v-model="rejectForm.rejectComment"
          type="textarea"
          :rows="4"
          :placeholder="$t('m.m483')"
          maxlength="500"
          show-word-limit>
        </el-input>
      </el-form-item>
    </el-form>
    <div class="dialog-footer">
      <el-button @click="handleCancel">{{ $t('m.m129') }}</el-button>
      <el-button type="danger" @click="handleConfirm" :loading="loading">{{ $t('m.m260') }}</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'auditReject',
  props: {
    propsParams: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      loading: false,
      rejectForm: {
        rejectReason: '',
        rejectComment: ''
      },
      rejectRules: {
        rejectReason: [
          { required: true, message: this.$t('m.m484'), trigger: 'change' }
        ],
        rejectComment: [
          { required: true, message: this.$t('m.m485'), trigger: 'blur' }
        ]
      },
      rejectReasons: [
        { label: this.$t('m.m486'), value: 'content_issue' },
        { label: this.$t('m.m487'), value: 'format_issue' },
        { label: this.$t('m.m488'), value: 'permission_issue' },
        { label: this.$t('m.m489'), value: 'other' }
      ]
    };
  },
  methods: {
    handleCancel() {
      this.$emit('handleRejectClose');
    },
    async handleConfirm() {
      try {
        await this.$refs.rejectForm.validate();
        this.loading = true;
        
        const res = await this.$store.dispatch('audit/rejectSop', {
          sopId: this.propsParams.sopId,
          rejectReason: this.rejectForm.rejectReason,
          rejectComment: this.rejectForm.rejectComment
        });
        
        if (res.code === 200) {
          this.$message.success(this.$t('m.m490'));
          this.$emit('handleRejectClose');
        } else {
          this.$message.error(res.msg);
        }
      } catch (error) {
        console.error('审核拒绝失败:', error);
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.audit-reject {
  .dialog-footer {
    text-align: right;
    margin-top: 20px;
    
    .el-button {
      margin-left: 10px;
    }
  }
}
</style>
