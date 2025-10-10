<template>
  <div class="statement-sop-content">
    <div class="main">
      <div class="top">
        <!-- <el-button size="small" v-print="printObj">{{
          $t('m.m286')
        }}</el-button> -->
        <!-- <el-button size="small" v-print="printObj">{{
          $t('m.m286')
        }}</el-button> -->
        <el-button
          size="small"
          :loading="exporting"
          @click="handleExportAndUpload"
        >
          导出并上传
        </el-button>
        <!-- <el-button
          size="small"
          :icon="downloading ? 'el-icon-loading' : ''"
          @click="handleDownExcel"
          >{{ $t('m.m289') }}</el-button
        > -->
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
import html2canvas from 'html2canvas'
import FileUploadUtilNew from '@/utils/fileUploadNew'
import { saveImageUrl } from '@/api/record'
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
      downloading: false,
      exporting: false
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
    },
    // 导出并上传功能
    handleExportAndUpload: async function () {
      if (!this.$route.query.recordId) {
        this.$message.error('缺少必要参数：recordId')
        return false
      }

      this.exporting = true
      try {
        // 获取要截图的DOM元素（printContent组件的根元素就是main-body）
        const mainBodyElement = this.$refs.printContent.$el
        if (!mainBodyElement) {
          this.$message.error('无法找到内容容器')
          return false
        }

        console.log('找到内容容器:', mainBodyElement)

        // 获取父容器（printBody）
        const printBodyContainer = document.getElementById('printSopBody')
        if (!printBodyContainer) {
          this.$message.error('无法找到打印容器')
          return false
        }

        // 获取实际内容尺寸（包括滚动区域）
        const contentWidth = mainBodyElement.scrollWidth
        const contentHeight = mainBodyElement.scrollHeight
        console.log('内容实际尺寸:', { contentWidth, contentHeight })

        // 保存原始样式
        const originalContainerOverflow = printBodyContainer.style.overflow
        const originalContainerHeight = printBodyContainer.style.height
        const originalContainerWidth = printBodyContainer.style.width
        const originalContainerPosition = printBodyContainer.style.position
        const originalContainerTop = printBodyContainer.style.top
        const originalContainerLeft = printBodyContainer.style.left
        const originalContainerZIndex = printBodyContainer.style.zIndex
        const originalBodyOverflow = mainBodyElement.style.overflow

        // 临时调整容器样式以确保完整截取
        // 将容器移动到左上角，并设置为固定定位，确保在屏幕外的内容也能正常渲染
        printBodyContainer.style.overflow = 'visible'
        printBodyContainer.style.height = 'auto'
        printBodyContainer.style.width = contentWidth + 'px'
        printBodyContainer.style.position = 'fixed'
        printBodyContainer.style.top = '0'
        printBodyContainer.style.left = '0'
        printBodyContainer.style.zIndex = '9999'
        mainBodyElement.style.overflow = 'visible'

        // 等待样式应用
        await this.$nextTick()

        // 将所有图片转换为 base64 格式，避免跨域问题
        const images = mainBodyElement.querySelectorAll('img')
        const originalSrcs = new Map()

        console.log('开始处理图片，共', images.length, '张')

        // 将图片转换为 base64
        const convertPromises = Array.from(images).map(async (img, index) => {
          if (!img.src || img.src.startsWith('data:')) {
            console.log(`图片 ${index + 1}: 已是 base64 格式，跳过`)
            return
          }

          try {
            // 保存原始 src
            originalSrcs.set(img, img.src)
            console.log(`图片 ${index + 1}: 开始转换`, img.src)

            // 将图片转换为 base64
            const base64 = await this.imageUrlToBase64(img.src)
            img.src = base64
            console.log(`图片 ${index + 1}: 转换成功`)
          } catch (error) {
            console.error(`图片 ${index + 1}: 转换失败`, img.src, error)
            // 转换失败时保持原 src
          }
        })

        await Promise.all(convertPromises)
        console.log('所有图片处理完成')

        // 延迟一下确保所有样式和布局都已完成
        await new Promise(resolve => setTimeout(resolve, 200))

        // 使用 html2canvas 截图，优化配置以保持样式一致性
        const canvas = await html2canvas(mainBodyElement, {
          backgroundColor: '#ffffff',
          scale: 2, // 提高图片清晰度
          useCORS: true,
          allowTaint: true,
          foreignObjectRendering: true,
          removeContainer: false,
          imageTimeout: 15000,
          logging: false,
          width: contentWidth,
          height: contentHeight,
          x: 0,
          y: 0,
          scrollX: 0,
          scrollY: 0,
          windowWidth: contentWidth,
          windowHeight: contentHeight,
          // 确保所有样式都被正确渲染
          onclone: function (clonedDoc) {
            // 在克隆的文档中确保样式正确应用
            const clonedMainBody = clonedDoc.querySelector('.main-body')
            if (clonedMainBody) {
              // 确保背景色正确
              clonedMainBody.style.backgroundColor = '#ffffff'
              // 确保字体正确渲染
              clonedMainBody.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
              // 确保容器有正确的尺寸和位置
              clonedMainBody.style.width = contentWidth + 'px'
              clonedMainBody.style.height = 'auto'
              clonedMainBody.style.minHeight = contentHeight + 'px'
              clonedMainBody.style.position = 'relative'
              clonedMainBody.style.overflow = 'visible'
              clonedMainBody.style.top = '0'
              clonedMainBody.style.left = '0'
            }

            // 确保所有表格正确渲染
            const tables = clonedDoc.querySelectorAll('table')
            tables.forEach(table => {
              table.style.display = 'table'
              table.style.visibility = 'visible'
              table.style.width = '100%'
              table.style.borderCollapse = 'collapse'
            })

            // 确保表格单元格正确渲染
            const tableCells = clonedDoc.querySelectorAll('td, th')
            tableCells.forEach(cell => {
              cell.style.visibility = 'visible'
              cell.style.display = 'table-cell'
            })

            // 确保所有图片元素正确渲染
            const imgElements = clonedDoc.querySelectorAll('img')
            imgElements.forEach(img => {
              img.style.display = 'block'
              img.style.visibility = 'visible'
              img.style.maxWidth = '100%'
              img.style.opacity = '1'
              // 移除可能阻止显示的属性
              img.removeAttribute('loading')
            })

            // 确保所有文本元素正确渲染
            const textElements = clonedDoc.querySelectorAll('span, p, div, h1, h2, h3, a')
            textElements.forEach(text => {
              text.style.visibility = 'visible'
            })

            // 确保所有行元素正确渲染
            const rows = clonedDoc.querySelectorAll('.el-row')
            rows.forEach(row => {
              row.style.display = 'flex'
              row.style.visibility = 'visible'
            })

            // 确保所有列元素正确渲染
            const cols = clonedDoc.querySelectorAll('.el-col')
            cols.forEach(col => {
              col.style.display = 'block'
              col.style.visibility = 'visible'
            })
          }
        })

        // 恢复原始样式
        printBodyContainer.style.overflow = originalContainerOverflow
        printBodyContainer.style.height = originalContainerHeight
        printBodyContainer.style.width = originalContainerWidth
        printBodyContainer.style.position = originalContainerPosition
        printBodyContainer.style.top = originalContainerTop
        printBodyContainer.style.left = originalContainerLeft
        printBodyContainer.style.zIndex = originalContainerZIndex
        mainBodyElement.style.overflow = originalBodyOverflow

        // 恢复图片的原始 src
        images.forEach(img => {
          const originalSrc = originalSrcs.get(img)
          if (originalSrc) {
            img.src = originalSrc
          }
        })
        console.log('已恢复所有图片的原始 src')

        // 生成文件名
        const timestamp = moment(new Date()).format('YYYYMMDDHHmmss')
        const filename = `${this.$t('m.m288')}_${timestamp}.png`

        // 将Canvas转换为File对象
        const imageFile = await this.canvasToFile(canvas, filename, 'image/png', 1.0)

        // 上传到存储桶
        console.log('上传文件名称: statementSop.vue')
        const result = await FileUploadUtilNew.uploadFile(
          imageFile,
          this.$route.query.recordId,
          '',
          'report'
        )
        const imageUrl = result.objectKey
        console.log('图片上传成功，ObjectKey:', imageUrl)

        // 调用接口保存图片URL
        const saveRes = await saveImageUrl({
          recordId: this.$route.query.recordId,
          imageUrl: imageUrl
        })

        if (saveRes.code !== 200) {
          this.$message.error(saveRes.msg || '保存图片URL失败')
          return false
        }

        // 下载图片到本地
        const dataURL = canvas.toDataURL('image/png', 1.0)
        const link = document.createElement('a')
        link.href = dataURL
        link.download = filename

        // 触发下载
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        this.$message.success('导出并上传成功')
      } catch (error) {
        console.error('导出并上传失败:', error)
        this.$message.error('导出并上传失败: ' + (error.message || '未知错误'))
      } finally {
        this.exporting = false
      }
    },
    // 将Canvas转换为File对象
    canvasToFile: function (canvas, filename = 'image.png', type = 'image/png', quality = 1.0) {
      return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], filename, { type })
            resolve(file)
          } else {
            reject(new Error('Canvas转换失败'))
          }
        }, type, quality)
      })
    },
    // 将图片URL转换为Base64
    imageUrlToBase64: function (url) {
      return new Promise((resolve, reject) => {
        // 创建图片对象
        const img = new Image()

        // 设置跨域属性
        img.crossOrigin = 'Anonymous'

        img.onload = () => {
          try {
            // 创建canvas
            const canvas = document.createElement('canvas')
            canvas.width = img.width
            canvas.height = img.height

            // 绘制图片
            const ctx = canvas.getContext('2d')
            ctx.drawImage(img, 0, 0)

            // 转换为base64
            const base64 = canvas.toDataURL('image/png')
            resolve(base64)
          } catch (error) {
            console.error('转换图片失败:', error)
            reject(error)
          }
        }

        img.onerror = (error) => {
          console.error('加载图片失败:', url, error)
          // 如果跨域失败，尝试使用 fetch
          fetch(url)
            .then(response => response.blob())
            .then(blob => {
              const reader = new FileReader()
              reader.onloadend = () => {
                resolve(reader.result)
              }
              reader.onerror = reject
              reader.readAsDataURL(blob)
            })
            .catch(reject)
        }

        // 设置图片源
        img.src = url
      })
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
