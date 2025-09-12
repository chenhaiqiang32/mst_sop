<template>
  <div class="form-container">
    <tab-main :tabActive="tabActive" :options="[1, 2, 3]"></tab-main>
    <div class="form-node-m wsl-hide-scroll">
      <template v-if="tabActive == 1">
        <!-- 标题 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t("m.m220") }}</span> <span class="mustCss">*</span>
            </div>
            <div class="form-node-m-i-t-r">
              <div class="form-node-m-i-t-rl">
                <span>{{ $t("m.m221") }}</span>
              </div>
              <el-switch
                size="small"
                v-model="viewProps.title_autoRead"
                active-value="1"
                inactive-value="0"
              >
              </el-switch>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input
              type="text"
              size="small"
              :placeholder="$t('m.m218')"
              maxlength="50"
              v-model="viewProps.title"
            ></el-input>
          </div>
        </div>
        <!-- 媒体资源 -->
        <div class="form-node-m-i">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t("m.m431") }}</span> <span class="mustCss">*</span>
            </div>
          </div>
          <div class="form-node-m-i-res">
            <div
              class="form-node-m-i-res-i column"
              v-for="(item, index) in viewProps.pdfs"
              :key="`pdf_${index}`"
              @click="handleShowMulti(item)"
            >
              <img :src="require('@/assets/flow/pdf.png')" alt="" />

              <el-tooltip
                class="item"
                effect="dark"
                :content="item.name"
                placement="top"
              >
                <div class="form-node-m-i-res-ib textEllipsis">
                  {{ item.name }}
                </div>
              </el-tooltip>

              <div class="img-del" @click.stop="handleDel(index)">
                <i class="el-icon-remove"></i>
              </div>
            </div>
            <!-- 增加资源按钮 -->
            <template v-if="!viewProps.pdfs || viewProps.pdfs.length < 9">
              <el-upload
                class="form-node-m-i-res-i-upload"
                action="/"
                v-loading="uploadLoadingVisible"
                accept=".pdf,.PDF"
                :show-file-list="false"
                :http-request="handleUpload"
                :on-error="uploadError"
                :multiple="true"
              >
                <i class="el-icon-plus"></i>
              </el-upload>
            </template>
          </div>
        </div>
      </template>
      <!-- 动态指令（条件） -->
      <template v-if="tabActive == 2">
        <dynamic-instruction :dynamicProps="viewProps"></dynamic-instruction>
      </template>
      <!-- 附件 -->
      <template v-if="tabActive == 3">
        <attachment-main :attachmentProps="viewProps"></attachment-main>
      </template>
    </div>
  </div>
</template>

<script>
import TabMain from '../common/tab.vue';
import DynamicInstruction from '../common/dynamic_instruction.vue';
import AttachmentMain from '../common/attachment.vue';
import { ObjectTrans, checkHasWholeAngle } from '@/utils';
import { COSUpload } from '@/utils/upload';
import { uploadFileMinio } from '@/api/user';
export default {
  name: 'PDFFormView',
  props: ['lf'],
  data() {
    return {
      viewProps: this.$store.getters.flow.flowFormData,
      tabActive: 1,
      uploadLoadingVisible: false
    };
  },
  watch: {
    '$store.getters.flow.flowFormData': {
      handler(val) {
        this.viewProps = val;
      },
      deep: true
    },
    viewProps: {
      handler(val) {
        this.$store.getters.flow.flowFormData = val;
      },
      deep: true
    }
  },
  components: {
    TabMain,
    DynamicInstruction,
    AttachmentMain
  },
  mounted() {},
  methods: {
    handleShowMulti: function (item) {
      window.open(item.url, '_blank');
    },
    handleDel: function (index) {
      const oldArr = ObjectTrans(this.viewProps.pdfs);
      oldArr.splice(index, 1);
      this.$set(this.viewProps, 'pdfs', oldArr);
    },
    showUrlName: function (url) {
      const urls = url.split('/');
      if (urls && urls.length > 0) {
        return urls[urls.length - 1];
      }
      return '';
    },
    uploadError: (err) => {
      console.log(err)
      // this.$message.error(err);
    },
    handleUpload: async function (uploadData) {
      try {
        this.uploadLoadingVisible = true;
        const that = this;
        const file = uploadData.file;
        const filename = file.name;
        const userInfo = this.$store.getters.user.userInfo;
        const nowTime = new Date().getTime();
        const path = `company_${userInfo.companyId}/sop_${this.$store.getters.flow.flowData.sopId}/step_${this.$store.getters.flow.flowFormData.stepId}/${nowTime}-${file.name}`;
        const res = await that.$store.dispatch('user/getCOSParams', {
          isTmp: 0,
          name: filename,
          path,
         size: file.size
        });
        if (res.code !== 200) {
          that.$message.error(res.msg);
         return false;
        }
        if (!res.data.region) {
          // 私有化上传
          this.handlePrivateUpload(uploadData, res.data, `${res.data.basicPath}${path}`)
        } else {
          // 公有化上传
          this.handlePublicUpload(uploadData, res.data, `${res.data.basicPath}${path}`)
        }
      } catch (error) {

      } finally {
        this.uploadLoadingVisible = false;
      }
    },
    handlePublicUpload: async function (uploadData, uploadConfig, path) {
      const cosRes = await COSUpload(uploadData.file, uploadConfig, path);
      if (cosRes.statusCode == 200) {
        const resArr = this.viewProps.pdfs
          ? ObjectTrans(this.viewProps.pdfs)
          : [];
        resArr.push({
          url: `${uploadConfig.bucketUrl}${path}`,
          type: uploadData.file.type.split('/')[0],
          name: uploadData.file.name
        });
        this.$set(this.viewProps, 'pdfs', resArr);
        this.uploadLoadingVisible = false;
      } else {
        uploadData.onError();
        this.uploadLoadingVisible = false;
      }
    },
    handlePrivateUpload: async function (uploadData, uploadConfig, path) {
      const formData = new FormData();
      formData.append('file', uploadData.file);
      formData.append('path', path);
      const res = await uploadFileMinio(formData, {
        token: uploadConfig.sessionToken
      });
      if (res.code != 200) {
        this.uploadLoadingVisible = false;
        this.$message.error(res.msg);
        uploadData.onError();
        return false;
      }
      const resArr = this.viewProps.pdfs
        ? ObjectTrans(this.viewProps.pdfs)
        : [];
      resArr.push({
       url: res.data.url,
        type: uploadData.file.type.split('/')[0],
        name: uploadData.file.name
      });
      this.$set(this.viewProps, 'pdfs', resArr);
      this.uploadLoadingVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
@import url("@/style/reset-node-form/index.scss");
</style>
