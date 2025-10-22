<template>
  <div class="form-node-attachment">
    <div class="form-node-a-t">
      <div class="form-node-a-tl">
        <span> {{ $t("m.m392") }} </span>
      </div>
      <div class="form-node-a-tr">
        <el-upload class="form-node-upload" action="/" accept=".jpg,.jpeg,.png,.gif,.mp4,.ogv,.ogg,.webm,.pdf"
          :show-file-list="false" :http-request="handleUpload" :on-error="uploadError" :multiple="true">
          <div class="form-node-a-tri">
            <span>{{ $t("m.m398") }}</span>
          </div>
        </el-upload>
        <!-- <div class="form-node-a-tri" @click="handleOpenCloudDocument">
          <span>{{ $t("m.m399") }}</span>
        </div> -->
      </div>
    </div>
    <div class="form-node-a-m wsl-hide-scroll" v-if="
      attachmentLoading ||
      (viewProps.attachmentUpload && viewProps.attachmentUpload.length > 0)
    ">
        <div class="form-node-a-mi" v-for="(item, index) in viewProps.attachmentUpload" :key="`attach_${index}`"
        @click="handleShowMulti(item)">
        <div class="form-node-a-mit">
          <video v-if="item.type == 'video'" :src="getReplacedUrl(item.url)" :controls="false"></video>
          <img v-if="item.type == 'image'" :src="getReplacedUrl(item.url)" alt="" />
          <img v-if="item.type == 'pdf'" :src="require('@/assets/image/icon/icon_pdf.png')" alt="" />
        </div>
        <el-tooltip class="item" effect="dark" :content="item.name" placement="top">
          <div class="form-node-a-mim">
            {{ item.name }}
          </div>
        </el-tooltip>
        <div class="img-del" @click.stop="handleDel(index)">
          <i class="el-icon-remove"></i>
        </div>
      </div>
      <template v-if="attachmentLoading">
        <div class="form-node-a-mi">
          <div class="form-node-a-mit" v-loading="attachmentLoading"></div>
        </div>
      </template>
    </div>
    <div class="form-node-a-m no-data" v-else>
      <div class="form-node-a-m-t">
        <img :src="require('@/assets/svg/ai/no_data.png')" alt="" />
      </div>
      <div class="form-node-a-m-b">
        <span>{{ $t("m.m427") }}</span>
      </div>
    </div>
    <el-dialog :title="$t('m.m399')" center v-if="cloudDocumentVisible" append-to-body
      :visible.sync="cloudDocumentVisible" width="60%">
      <cloud-document-view @handleCloseCloudDocumentDialog="handleCloseCloudDocumentDialog"
        @handleSureCloudDocument="handleSureCloudDocument"></cloud-document-view>
    </el-dialog>
  </div>
</template>
<script>
import { ObjectTrans, checkHasWholeAngle } from '@/utils';
import CloudDocumentView from '../common/cloud_document.vue';
import FileUploadUtilNew from '@/utils/fileUploadNew';
import { bucketKeyMixin } from '@/utils/bucketKeyMixin';
export default {
  name: 'nodeAttachment',
  mixins: [bucketKeyMixin],
  props: ['attachmentProps'],
  data() {
    return {
      viewProps: this.attachmentProps,
      attachmentLoading: false,
      multiVisible: true,
      cloudDocumentVisible: false
    };
  },
  watch: {
    '$store.getters.flow.flowFormData': {
      handler(val) {
        this.viewProps = val;
      },
      deep: true
    }
  },
  components: {
    CloudDocumentView
  },
  methods: {
    handleShowMulti: function (item) {
      window.open(item.url, '_blank');
    },
    handleDel: function (index) {
      const oldArr = ObjectTrans(this.viewProps.attachmentUpload);
      oldArr.splice(index, 1);
      this.$set(this.viewProps, 'attachmentUpload', oldArr);
    },
    handleOpenCloudDocument: function () {
      this.cloudDocumentVisible = true;
    },
    handleCloseCloudDocumentDialog: function () {
      this.cloudDocumentVisible = false;
    },
    handleSureCloudDocument: function (list) {
      console.log(list);
      if (list && list.length > 0) {
        const oldArr = ObjectTrans(this.viewProps.attachmentUpload);
        list.forEach((item) => {
          let strType;
          if (item.datumType == 1) {
            strType = 'image';
          } else if (item.datumType == 2) {
            strType = 'video';
          } else if (item.datumType == 3) {
            strType = 'pdf';
          }
          oldArr.push({
            url: item.datumUrl,
            type: strType,
            name: item.datumName
          });
        });
        this.$set(this.viewProps, 'attachmentUpload', oldArr);
      }
    },
    uploadError: (err) => {
      console.log(err)
      // this.$message.error(err);
    },
    handleUpload: async function (uploadData) {
      try {
        this.attachmentLoading = true;
        const file = uploadData.file;
        const sopId = this.$store.getters.flow.flowData.sopId;
        const stepId = this.$store.getters.flow.flowFormData.stepId;

        // 使用新的上传方法
        console.log('上传文件名称:attachment');
        const result = await FileUploadUtilNew.uploadFile(file, sopId, stepId, 'attachment');

        // 添加到附件列表
        const resArr = this.viewProps.attachmentUpload
          ? ObjectTrans(this.viewProps.attachmentUpload)
          : [];
        resArr.push({
          url: result.objectKey,
          type: FileUploadUtilNew.getFileType(file) === 'application' ? 'pdf' : FileUploadUtilNew.getFileType(file),
          name: file.name
        });
        this.$set(this.viewProps, 'attachmentUpload', resArr);
      } catch (error) {
        console.error('上传失败:', error);
        this.$message.error(error.message || '上传失败');
        uploadData.onError();
      } finally {
        this.attachmentLoading = false;
      }
    }
  },
  beforeDestroy() {
    this.attachmentLoading = false;
  }
};
</script>
<style lang="scss" scoped>
.form-node-attachment {
  width: calc(100% - 32px);
  padding: 20px 16px;

  .form-node-a-t {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;

    .form-node-a-tl {
      span {
        color: #333333;
        font-size: 16px;
      }
    }

    .form-node-a-tr {
      display: flex;
      align-items: center;

      .form-node-a-tri {
        padding: 0 5px;
        cursor: pointer;

        span {
          color: #2883fb;
          font-size: 14px;
        }
      }
    }
  }

  .form-node-a-m {
    width: calc(100% - 26px);
    min-height: 106px;
    max-height: 222px;
    overflow: hidden;
    overflow-y: scroll;
    padding: 13px;
    flex-wrap: wrap;
    display: flex;
    flex-direction: row;
    border-radius: 4px;
    border: 1px solid #aab0ba;

    .form-node-a-mi {
      flex-shrink: 0;
      margin: 0 18px 15px 0;
      position: relative;
      cursor: pointer;

      .form-node-a-mit {
        width: 50px;
        height: 50px;
        border-radius: 8px;
        padding: 5px;
        border: 1px dashed #aab0ba;
        display: flex;
        align-items: center;
        margin-bottom: 6px;

        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        video {
          @extend img;

          &::-webkit-media-controls-fullscreen-button {
            display: none;
          }

          &::-webkit-media-controls-play-button {
            display: none;
          }

          &::-webkit-media-controls-timeline {
            display: none;
          }

          &::-webkit-media-controls-current-time-display {
            display: none;
          }

          &::-webkit-media-controls-time-remaining-display {
            display: none;
          }

          &::-webkit-media-controls-mute-button {
            display: none;
          }

          &::-webkit-media-controls-toggle-closed-captions-button {
            display: none;
          }

          &::-webkit-media-controls-volume-slider {
            display: none;
          }
        }
      }

      .form-node-a-mim {
        width: 62px;
        font-size: 12px;
        color: #666;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .img-del {
        cursor: pointer;
        font-size: 14px;
        position: absolute;
        top: -5px;
        right: -5px;
        color: red;
      }
    }

    &.no-data {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .form-node-a-m-t {
        flex-shrink: 0;
        width: 54px;
        height: 54px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px 4px 4px 4px;
        border: 1px dashed #aab0ba;

        img {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
        }
      }

      .form-node-a-m-b {
        width: 100%;
        margin-top: 6px;
        display: flex;
        align-items: center;
        justify-content: center;

        span {
          font-size: 12px;
          color: #666666;
        }
      }
    }
  }
}
</style>
