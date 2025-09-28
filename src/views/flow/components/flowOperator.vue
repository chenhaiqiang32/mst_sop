<template>
  <div class="form-main">
    <el-form ref="flowFrom" :rules="flowFromRules" :model="flowFrom">
      <el-form-item :label="$t('m.m42')">
        <el-input
          size="small"
          v-model="flowFrom.sopName"
          disabled
          maxlength="20"
        ></el-input>
      </el-form-item>
      <el-form-item
        :label="$t('m.m43')"
        label-width="100px"
        v-if="formType != 'operator'"
        prop="iconUrl"
      >
        <el-upload
          class="avatar-uploader"
          v-loading="iconLoading"
          action="/"
          accept=".jpg,.jpeg,.png,.gif"
          :show-file-list="false"
          :http-request="handleUpload"
        >
          <img v-if="flowFrom.iconUrl" :src="getReplacedUrl(flowFrom.iconUrl)" class="avatar" />
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
      </el-form-item>
      <el-form-item :label="$t('m.m44')" v-if="formType != 'operator'">
        <el-select
          v-model="flowFrom.keyWords"
          multiple
          filterable
          allow-create
          default-first-option
          :placeholder="$t('m.m45')"
        >
          <el-option
            v-for="item in keywordsList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item class="menu">
        <el-button @click="handleSave">{{ menuLabel }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ObjectTrans } from '@/utils';
import FileUploadUtilNew from '@/utils/fileUploadNew';
import { bucketKeyMixin } from '@/utils/bucketKeyMixin';
export default {
  mixins: [bucketKeyMixin],
  props: ['propsParams'],
  data() {
    return {
      iconLoading: false,
      leftLabel: 'left',
      formType: '',
      flowFrom: {
        sopName: '',
        iconUrl: '',
        keyWords: [],
        performRange: 0,
        operatorData: []
      },
      keywordsList: [],
      operatorData: [],
      executorList: [],
      flowFromRules: {
        iconUrl: [{ required: true }],
        operatorData: [
          {
            required: true,
            // message: '请选择执行人'
            message: this.$t('m.m116')
          }
        ]
      }
    };
  },
  computed: {
    menuLabel: function () {
      if (this.propsParams.type == 'test') {
        return this.$t('m.m14');
      } else if (this.propsParams.type == 'publish') {
        return this.$t('m.m15');
      } else {
        return this.$t('m.m50');
      }
    }
  },
  created() {
    this.handleInitData();
  },
  mounted() {},
  methods: {
    handleInitData: async function () {
      this.formType = this.propsParams.type;
      await this.handleGetExecutorList();
      this.handleFormatData(this.propsParams.params);
    },
    // 格式化
    handleFormatData: function (data) {
      this.flowFrom = ObjectTrans(data);
      let operatorData = [];
      if (data.users && data.users.length > 0) {
        data.users.forEach((item) => {
          operatorData.push(item.operatorId);
        });
      } else {
        operatorData = [];
      }
      this.$set(this.flowFrom, 'operatorData', operatorData);
      this.$set(this.flowFrom, 'performRange', data.performRange.toString());
    },
    handleGetExecutorList: async function () {
      const res = await this.$store.dispatch('common/getExecutorList', {
        condition: ''
      });
      if (res.code == 200) {
        this.executorList = res.data;
      }
    },
    handleUpload: async function (uploadData) {
      try {
        this.iconLoading = true;
        const file = uploadData.file;

        // 验证文件类型
        const isImg = FileUploadUtilNew.validateFileType(file, [
          'image/bmp',
          'image/png',
          'image/jpeg',
          'image/gif'
        ]);
        if (!isImg) {
          this.iconLoading = false;
          this.$message.warning(this.$t('m.m52'));
          uploadData.onError();
          return;
        }

        const sopId = this.flowFrom.sopId;

        // 使用新的上传方法
        console.log('上传文件名称:flowOperator.vue');
        const result = await FileUploadUtilNew.uploadFile(file, sopId, '', 'icon');

        // 更新图标URL
        this.$set(this.flowFrom, 'iconUrl', result.objectKey);
      } catch (error) {
        console.error('图标上传失败:', error);
        this.$message.error(error.message || '图标上传失败');
        uploadData.onError();
      } finally {
        this.iconLoading = false;
      }
    },
    handleGetOperator: function () {
      const operator = ObjectTrans(this.flowFrom.operatorData);
      const executorList = this.executorList;
      const newOperator = [];
      for (let i = 0; i < operator.length; i++) {
        const oItem = operator[i];
        for (let j = 0; j < executorList.length; j++) {
          const eItem = executorList[j];
          if (oItem == eItem.userCompanyId) {
            newOperator.push({
              operatorId: eItem.userCompanyId,
              operatorMobile: eItem.mobile,
              operatorName: eItem.name
            });
          }
        }
      }
      return newOperator;
    },
    handleSave: async function () {
      const that = this;
      if (this.propsParams.type != 'operator') {
        if (!this.flowFrom.iconUrl) {
          this.$message.error(this.$t('m.m293'));
          return false;
        }
      }
      const users = this.handleGetOperator();
      if (this.propsParams.type == 'operator') {
        this.handleExecutorSave(users);
      } else if (this.propsParams.type == 'test') {
        this.$confirm(this.$t('m.m53'), this.$t('m.m180'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            that.handleTestPublish(users);
          })
          .catch(() => {});
      } else if (this.propsParams.type == 'publish') {
        this.$confirm(this.$t('m.m54'), this.$t('m.m180'), {
          confirmButtonText: this.$t('m.m260'),
          cancelButtonText: this.$t('m.m129'),
          type: 'warning'
        })
          .then(() => {
            that.handlePublish(users);
          })
          .catch(() => {});
      }
    },
    // 执行人保存
    handleExecutorSave: async function (users) {
      const res = await this.$store.dispatch('common/updateExecutor', {
        sopId: this.flowFrom.sopId,
        users: users
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m55'));
        this.$emit('handleOperatorClose');
      } else {
        this.$message.error(res.msg);
      }
    },
    // 预发布
    handleTestPublish: function (users) {
      this.handlePublishEvent(users, 1);
    },
    // 正式发布
    handlePublish: function (users) {
      this.handlePublishEvent(users, 0);
    },
    // 处理发布
    handlePublishEvent: async function (users, type) {
      const res = await this.$store.dispatch('flow/publishFlow', {
        informality: type,
        sopId: this.flowFrom.sopId,
        iconUrl: this.flowFrom.iconUrl,
        keyWords: this.flowFrom.keyWords,
        performRange: this.flowFrom.performRange,
        users
      });
      if (res.code == 200) {
        this.$message(this.$t('m.m294'));
        this.$emit('handleOperatorClose');
      } else {
        this.$message.error(res.msg);
      }
    },
    handlePerformRangeChange: function (val) {
      if (val == 1) {
        return false;
      }
      this.$set(this.flowFrom, 'operatorData', []);
    }
  },
  beforeDestroy() {
    this.flowFrom = {};
  }
};
</script>

<style lang="scss" scoped>
.avatar-uploader::v-deep {
  width: 80px;
  height: 80px;
  .el-upload {
    width: 100% !important;
    height: 100% !important;
    img {
      width: 100%;
      height: 100%;
      border-radius: 0.25rem;
    }
  }
}
</style>
