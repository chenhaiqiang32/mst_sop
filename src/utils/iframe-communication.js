import { getAccessTokenByCode } from '@/api/login';
import {
  setToken,
  setTokenHead,
  setRefreshToken,
  setLoginConfig
} from '@/utils/auth';

/**
 * iframe通讯管理器
 */
class IframeCommunication {
  constructor() {
    this.isInitialized = false;
    this.parentOrigin = null;
    this.init();
  }

  /**
   * 初始化iframe通讯
   */
  init() {
    if (this.isInitialized) return;

    // 监听来自父窗口的消息
    window.addEventListener('message', this.handleMessage.bind(this));

    // 检测是否在iframe中
    if (window.self !== window.top) {
      this.parentOrigin = document.referrer ? new URL(document.referrer).origin : '*';
      this.sendOnLoadMessage();
    }

    this.isInitialized = true;
    console.log('🚀 iframe通讯已初始化');
  }

  /**
   * 发送onLoad消息给父窗口
   */
  sendOnLoadMessage() {
    if (window.parent && window.parent !== window) {
      const message = {
        cmd: 'onLoad',
        timestamp: Date.now()
      };

      try {
        window.parent.postMessage(message, this.parentOrigin || '*');
        console.log('📤 已发送onLoad消息给父窗口');
      } catch (error) {
        console.error('❌ 发送onLoad消息失败:', error);
      }
    }
  }

  /**
   * 处理来自父窗口的消息
   */
  async handleMessage(event) {
    try {
      const { cmd, params } = event.data;

      // console.log('📨 收到父窗口消息:', { cmd, params });

      switch (cmd) {
        case 'systemLoad':
          await this.handleSystemLoad(params);
          break;
        default:
          // console.log('⚠️ 未知命令:', cmd);
      }
    } catch (error) {
      // console.error('❌ 处理消息失败:', error);
    }
  }

  /**
   * 处理systemLoad命令
   */
  async handleSystemLoad(params) {
    try {
      const { token: code } = params;

      if (!code) {
        console.error('❌ 缺少token参数');
        return;
      }

      console.log('🔄 开始第三方免登录流程, code:', code);

      // 调用获取access_token接口
      const requestData = {
        code: code,
        userClient: '3'
      };

      const res = await getAccessTokenByCode(requestData);

      if (res.code === 200 && res.data) {
        // 按照登录逻辑存储token数据
        const { tokenType, token, refreshToken } = res.data;

        setTokenHead(tokenType || 'Bearer');
        setToken(token);
        setRefreshToken(refreshToken);

        // 设置登录配置（模拟登录表单数据）
        setLoginConfig({
          companyNo: 'third-party',
          username: 'third-party-user',
          password: ''
        });

        console.log('✅ 第三方免登录成功，准备跳转到首页');

        // 跳转到首页
        this.redirectToHome();
      } else {
        console.error('❌ 获取access_token失败:', res.msg);
        this.showError('第三方免登录失败: ' + (res.msg || '未知错误'));
      }
    } catch (error) {
      console.error('❌ 第三方免登录流程失败:', error);
      this.showError('第三方免登录失败: ' + error.message);
    }
  }

  /**
   * 跳转到首页
   */
  redirectToHome() {
    // 使用Vue Router跳转
    if (window.Vue && window.Vue.$router) {
      window.Vue.$router.push({ name: 'Home' });
    } else {
      // 如果Vue Router不可用，使用原生跳转
      window.location.href = '/#/home';
    }
  }

  /**
   * 显示错误信息
   */
  showError(message) {
    if (window.Vue && window.Vue.$message) {
      window.Vue.$message.error(message);
    } else {
      alert(message);
    }
  }

  /**
   * 销毁通讯管理器
   */
  destroy() {
    window.removeEventListener('message', this.handleMessage.bind(this));
    this.isInitialized = false;
    console.log('🗑️ iframe通讯管理器已销毁');
  }
}

// 创建全局实例
const iframeCommunication = new IframeCommunication();

export default iframeCommunication;
