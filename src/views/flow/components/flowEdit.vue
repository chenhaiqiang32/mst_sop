<template>
  <div class="form-main">
    <el-form ref="flowFrom" :rules="flowFromRules" :model="flowFrom">
      <!-- <el-form-item :label="$t('m.m42')" prop="sopName">
        <el-input
          size="small"
          v-model="flowFrom.sopName"
          maxlength="15"
        ></el-input>
      </el-form-item>
      <el-form-item :label="$t('m.m43')" label-width="100px">
        <el-upload
          class="avatar-uploader"
          v-loading="iconLoading"
          action="/"
          :show-file-list="false"
          :http-request="handleUpload"
        >
          <img v-if="flowFrom.iconUrl" :src="flowFrom.iconUrl" class="avatar" />
          <i v-else class="el-icon-plus avatar-uploader-icon"></i>
        </el-upload>
      </el-form-item> -->
      <el-form-item :label="$t('m.m44')">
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
      <!-- <el-form-item :label="$t('m.m46')" label-width="100px">
        <el-switch
          size="small"
          v-model="flowFrom.gpsRequire"
          inactive-value="0"
          active-value="1"
        >
        </el-switch>
      </el-form-item>
      <el-form-item :label="$t('m.m47')" label-width="100px">
        <el-switch
          size="small"
          v-model="flowFrom.globalVideo"
          inactive-value="0"
          active-value="1"
        >
        </el-switch>
      </el-form-item> -->
      <el-form-item :label="$t('m.m48')">
        <el-input
          type="textarea"
          :placeholder="$t('m.m49')"
          size="small"
          v-model="flowFrom.sopDesc"
        ></el-input>
      </el-form-item>
      <el-form-item class="menu">
        <el-button @click="handleSave">{{ $t("m.m50") }}</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ObjectTrans } from '@/utils';
import FileUploadUtilNew from '@/utils/fileUploadNew';
export default {
  props: ['propsParams'],
  data() {
    return {
      iconLoading: false,
      flowFrom: {},
      flowFromRules: {
        sopName: [
          {
            required: true,
            // message: '请输入流程名称'
            message: this.$t('m.m51')
          }
        ]
      },
      executorList: [],
      keywordsList: [],
      executorProps: {
        expandTrigger: ''
      }
    };
  },
  created() {
    this.handleFormatData();
  },
  methods: {
    handleFormatData: function () {
      const flowFrom = ObjectTrans(this.propsParams);
      this.flowFrom = flowFrom;
      this.$set(this.flowFrom, 'globalVideo', flowFrom.globalVideo.toString());
      this.$set(this.flowFrom, 'gpsRequire', flowFrom.gpsRequire.toString());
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
        console.log('上传文件名称:flowEdit.vue');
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
    handleSave: function () {
      if (!this.flowFrom.sopName) {
        this.$message.error(this.$t('m.m51'));
        return false;
      }
      this.$store
        .dispatch('flow/updateFlow', {
          id: this.flowFrom.sopId,
          dto: {
            sopName: this.flowFrom.sopName,
            sopDesc: this.flowFrom.sopDesc,
            iconUrl: this.flowFrom.iconUrl,
            keyWords: this.flowFrom.keyWords,
            gpsRequire: this.flowFrom.gpsRequire,
            globalVideo: this.flowFrom.globalVideo
          }
        })
        .then((res) => {
          if (res.code == 200) {
            this.$emit('handleCloseEdit');
          } else {
            this.$message.error(res.msg);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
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
