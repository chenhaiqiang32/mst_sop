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
              <el-switch size="small" v-model="viewProps.title_autoRead" active-value="1" inactive-value="0">
              </el-switch>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input type="text" size="small" :placeholder="$t('m.m218')" maxlength="50"
              v-model="viewProps.title"></el-input>
          </div>
        </div>
        <!-- 内容信息 -->
        <div class="form-node-m-i borderB">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t("m.m251") }}</span> <span class="mustCss">*</span>
            </div>
            <div class="form-node-m-i-t-r">
              <div class="form-node-m-i-t-rl">
                <span>{{ $t("m.m221") }}</span>
              </div>
              <el-switch size="small" v-model="viewProps.content_autoRead" active-value="1" inactive-value="0">
              </el-switch>
            </div>
          </div>
          <div class="form-node-m-i-m">
            <el-input type="textarea" size="small" :show-word-limit="true" maxlength="500" :rows="5"
              :placeholder="$t('m.m252')" v-model="viewProps.content"></el-input>
          </div>
          <!-- 内容字号 -->
          <div class="form-node-m-i-b">
            <div class="form-node-m-i-b-t">
              <span>{{ $t("m.m339") }}</span>
            </div>
            <div class="form-node-m-b-m">
              <el-select class="nodeFormFontSizeSelect" v-model="viewProps.contentFontSize">
                <el-option v-for="item in $store.getters.flow.contentFontSizeList" :key="item.value" :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </div>
          </div>
        </div>
        <!-- 媒体资源 -->
        <div class="form-node-m-i">
          <div class="form-node-m-i-t">
            <div class="form-node-m-i-t-l">
              <span>{{ $t("m.m253") }}</span> <span class="mustCss">*</span>
            </div>
            <div class="form-node-m-i-t-r">
              <div class="form-node-m-i-t-rl">
                <span>{{ $t("m.m297") }}</span>
              </div>
              <el-switch size="small" v-model="viewProps.autoPlay" active-value="1" inactive-value="0">
              </el-switch>
            </div>
          </div>
          <div class="form-node-m-i-res">
            <div class="form-node-m-i-res-i" v-for="(item, index) in viewProps.videotapes" :key="`multi_${index}`"
              @click="handleShowMulti(item)">
              <video v-if="item.type == 'video'" :src="item.url"></video>
              <img v-if="item.type == 'image'" :src="item.url" alt="" />
              <div class="img-del" @click.stop="handleDel(index)">
                <i class="el-icon-remove"></i>
              </div>
            </div>
            <!-- 增加资源按钮 -->
            <template v-if="!viewProps.videotapes || viewProps.videotapes.length < 9">
              <el-upload class="form-node-m-i-res-i-upload" action="/" v-loading="uploadLoadingVisible"
                accept=".mp4,.ogv,.ogg,.webm" :show-file-list="false" :http-request="handleUpload"
                :on-error="uploadError" :multiple="true">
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
import { ObjectTrans } from '@/utils';
import { COSUpload } from '@/utils/upload';
import { uploadFileMinio } from '@/api/user';
export default {
  name: 'contentVideoView',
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
  mounted() { },
  methods: {
    handleShowMulti: function (item) {
      window.open(item.url, '_blank');
    },
    handleDel: function (index) {
      const oldArr = ObjectTrans(this.viewProps.videotapes);
      oldArr.splice(index, 1);
      this.$set(this.viewProps, 'videotapes', oldArr);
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
        const resArr = this.viewProps.videotapes
          ? ObjectTrans(this.viewProps.videotapes)
          : [];
        resArr.push({
          url: `${uploadConfig.bucketUrl}${path}`,
          type: uploadData.file.type.split('/')[0]
        });
        this.$set(this.viewProps, 'videotapes', resArr);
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
      const resArr = this.viewProps.videotapes
        ? ObjectTrans(this.viewProps.videotapes)
        : [];
      resArr.push({
        url: res.data.url,
        type: uploadData.file.type.split('/')[0]
      });
      this.$set(this.viewProps, 'videotapes', resArr);
      this.uploadLoadingVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
@import url("@/style/reset-node-form/index.scss");
</style>
