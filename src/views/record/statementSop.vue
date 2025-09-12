<template>
  <div class="statement-sop-content">
    <div class="main">
      <div class="top">
        <el-button size="small" v-print="printObj">{{
          $t('m.m286')
        }}</el-button>
        <el-button
          size="small"
          :icon="downloading ? 'el-icon-loading' : ''"
          @click="handleDownExcel"
          >{{ $t('m.m289') }}</el-button
        >
      </div>
      <!-- <content-view :detailData="detailData"></content-view> -->
      <div class="printBody" id="printSopBody">
        <div class="printBodyMain" >
          <content-view
            :detailData="detailData"
            ref="printContent"
          ></content-view>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { downloadFile } from '@/utils'
import moment from 'moment'
import contentView from './components/contentSop.vue'
export default {
  name: 'StatementView',
  components: {
    contentView
  },
  data() {
    return {
      rowGutter: 20,
      headerRowStyle: {
        color: '#000000',
        fontSize: '16px'
      },
      detailData: {},
      printObj: {
        id: 'printSopBody', // 这里是要打印元素的ID
        popTitle: this.$t('m.m288'), // 打印配置页上方标题
        extraHead: '', // 最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
        preview: '', // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
        previewTitle: '', // 打印预览的标题（开启预览模式后出现）,
        previewPrintBtnLabel: '', // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
        zIndex: '', // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
        previewBeforeOpenCallback() {}, // 预览窗口打开之前的callback（开启预览模式调用）
        previewOpenCallback() {}, // 预览窗口打开之后的callback（开启预览模式调用）
        openCallback() {}, // 调用打印之后的回调事件
        closeCallback() {}, // 关闭打印的回调事件（无法确定点击的是确认还是取消）
        url: '',
        standard: '',
        extraCss: '',
        loading: false
      },
      downloading: false
    }
  },
  computed: {
    htmlToPdfOptions() {
      return {
        margin: 0,
        filename: this.$t('m.m284'),
        image: {
          type: 'jpeg',
          quality: 0.98
        },
        enableLinks: true,
        html2canvas: {
          scale: 2,
          useCORS: true
        },
        jsPDF: {
          unit: 'in',
          format: 'a4',
          orientation: 'portrait'
        }
      }
    }
  },
  mounted() {
    this.handleGetTaskStatementDetail()
  },
  methods: {
    handleGetTaskStatementDetail: async function () {
      // this.propsParams.recordId
      const res = await this.$store.dispatch('sop/getSopStatement', {
        recordId: this.$route.query.recordId
      })
      if (res.code != 200) {
        this.$message.error(res.msg)
        return false
      }
      const nowDate = moment(new Date())
        .add('year', 0)
        .format('YYYY-MM-DD HH:mm:ss')

      this.detailData = res.data
      this.$set(this.detailData, 'nowDateTime', nowDate)
    },
    handleDownExcel: async function () {
      this.downloading = true
      const res = await this.$store.dispatch('sop/ExportExcel', {
        recordId: this.$route.query.recordId
      })
      this.downloading = false
      downloadFile(
        res,
        `${this.$t('m.m288')}${moment(new Date()).format('YYYY-MM-DD')}.xlsx`
      )
    }
  }
}
</script>
<style lang="scss" scoped>
.statement-sop-content {
  width: calc(100% - 40px);
  height: calc(100% - 40px);
  padding: 20px 20px;
  .main {
    width: 100%;
    height: 100%;
    .top {
      height: 1.875rem;
      margin-bottom: 0.625rem;
      display: flex;
      justify-content: flex-end;
    }
    .printBody {
      width: 100%;
      height: calc(100% - 3.125rem);
      background: #fff;
      overflow: hidden;
      overflow-y: scroll;
      display: flex;
      justify-content: center;
      .printBodyMain {
        flex-shrink: 0;
        width: 1040px;
      }
    }
  }
}
</style>
