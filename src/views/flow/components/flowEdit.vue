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
import { ObjectTrans } from "@/utils";
import { COSUpload } from "@/utils/upload";
import { uploadFileMinio } from "@/api/user";
export default {
  props: ["propsParams"],
  data() {
    return {
      iconLoading: false,
      flowFrom: {},
      flowFromRules: {
        sopName: [
          {
            required: true,
            // message: '请输入流程名称'
            message: this.$t("m.m51"),
          },
        ],
      },
      executorList: [],
      keywordsList: [],
      executorProps: {
        expandTrigger: "",
      },
    };
  },
  created() {
    this.handleFormatData();
  },
  methods: {
    handleFormatData: function () {
      const flowFrom = ObjectTrans(this.propsParams);
      this.flowFrom = flowFrom;
      this.$set(this.flowFrom, "globalVideo", flowFrom.globalVideo.toString());
      this.$set(this.flowFrom, "gpsRequire", flowFrom.gpsRequire.toString());
    },
    handleUpload: async function (uploadData) {
      if (this.$store.getters.common.projectVersions == 1) {
        this.handlePublicUpload(uploadData);
      } else if (this.$store.getters.common.projectVersions == 2) {
        this.handlePrivateUpload(uploadData);
      }
    },
    handlePublicUpload: async function (uploadData) {
      const that = this;
      this.iconLoading = true;
      const file = uploadData.file;
      const isImg =
        file.type === "image/bmp" ||
        file.type === "image/png" ||
        file.type === "image/jpeg" ||
        file.type === "image/gif";
      if (!isImg) {
        this.iconLoading = false;
        this.$message.warning(this.$t("m.m52"));
        uploadData.onError();
        return;
      }
      const userInfo = this.$store.getters.user.userInfo;
      const path = `/${userInfo.companyId}/sop/${this.flowFrom.sopId}/${file.name}`;
      const res = await that.$store.dispatch("user/getCOSParams", {
        isTmp: 0,
        name: file.name,
        path,
        size: file.size,
      });
      if (res.code == 200) {
          if (!res.data.region) {
            that.handlePrivateUpload(uploadData, res.data.sessionToken,res.data.basicPath);
            return;
          }
        const cosRes = await COSUpload(
          uploadData.file,
          res.data,
          `${res.data.basicPath}sop/${this.flowFrom.sopId}/${file.name}`
        );
        if (cosRes.statusCode == 200) {
          this.$set(this.flowFrom, "iconUrl", "https://" + cosRes.Location);
        } else {
          uploadData.onError();
          this.iconLoading = false;
          return false;
        }
      } else {
        that.$message.error(res.msg);
        this.iconLoading = false;
        return false;
      }
      this.iconLoading = false;
    },
    handlePrivateUpload: async function (uploadData,token,basicPath) {
      const that = this;
      this.iconLoading = true;
      const file = uploadData.file;
      const isImg =
        file.type === "image/bmp" ||
        file.type === "image/png" ||
        file.type === "image/jpeg" ||
        file.type === "image/gif";
      if (!isImg) {
        this.iconLoading = false;
        this.$message.warning(this.$t("m.m52"));
        uploadData.onError();
        return;
      }
      const formData = new FormData();
      formData.append("file", uploadData.file);
      formData.append(
        "path",
        `/${basicPath}/sop/${this.flowFrom.sopId}/${uploadData.file.name}`
      );
      const res = await uploadFileMinio(formData, {
        token,
      });
      if (res.code != 200) {
        this.uploadLoadingVisible = false;
        this.$message.error(res.msg);
        uploadData.onError();
        return false;
      }
      this.$set(this.flowFrom, "iconUrl", res.data.url);
      this.iconLoading = false;
    },
    handleSave: function () {
      if (!this.flowFrom.sopName) {
        this.$message.error(this.$t("m.m51"));
        return false;
      }
      this.$store
        .dispatch("flow/updateFlow", {
          id: this.flowFrom.sopId,
          dto: {
            sopName: this.flowFrom.sopName,
            sopDesc: this.flowFrom.sopDesc,
            iconUrl: this.flowFrom.iconUrl,
            keyWords: this.flowFrom.keyWords,
            gpsRequire: this.flowFrom.gpsRequire,
            globalVideo: this.flowFrom.globalVideo,
          },
        })
        .then((res) => {
          if (res.code == 200) {
            this.$emit("handleCloseEdit");
          } else {
            this.$message.error(res.msg);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
  },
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
