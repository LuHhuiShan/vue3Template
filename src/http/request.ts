import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from 'axios';
import { ElMessage, ElLoading, ElMessageBox } from 'element-plus';
import { useRouter, type Router } from 'vue-router';
import type { LoadingInstance } from 'element-plus/es/components/loading/src/loading';
import { ContentTypeEnum, Request } from '@/types/type.data';

// 扩展 Axios 配置
interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
  requestOptions?: RequestOptions;
}

type ApiMethod = 'GET' | 'POST' | 'DELETE' | 'PUT';

// 自定义请求选项（
interface RequestOptions {
  /** 是否返回原生响应头（包含Axios所有信息） */
  isReturnNativeResponse?: boolean;
  /** 超时时间(毫秒)，默认10000 */
  timeout?: number;
  /** 请求头配置 */
  headers?: Record<string, string>;
  /** 是否显示加载弹窗，默认false */
  loading?: boolean;
  /** 加载弹窗文字，默认"加载中..." */
  loadingText?: string;
  /** 是否忽略错误提示，默认false */
  ignoreErrorTip?: boolean;
  /** 是否跳过Token校验，默认false */
  skipToken?: boolean;
}

// 是否校验Token
const isToken = import.meta.env.VITE_APP_IS_TOKEN === 'true';

// 免Token校验的路径白名单
const noTokenPaths = (import.meta.env.VITE_APP_NO_TOKEN || '')
  .split(',')
  .filter(Boolean) // 过滤空字符串
  .map((path: string) => path.toLowerCase().trim());

// 获取Token（封装成函数，便于后续扩展）
const getToken = (): string => {
  return localStorage.getItem('token') || sessionStorage.getItem('token') || '';
};

// url
const baseURL = (() => {
  const url = import.meta.env.VITE_APP_URL || '';
  const apiBase = import.meta.env.VITE_APP_API_BASE_URL || '';
  return url ? `http://${url}${apiBase}` : apiBase;
})();

// 加载弹窗实例
let loadingInstance: LoadingInstance | null = null;


/** 显示加载弹窗 */
const showLoading = (text = '加载中...') => {
  if (!loadingInstance) {
    loadingInstance = ElLoading.service({
      lock: true,
      text,
      background: 'rgba(0, 0, 0, 0.7)',
    });
  }
};

/** 隐藏加载弹窗 */
const hideLoading = () => {
  if (loadingInstance) {
    loadingInstance.close();
    loadingInstance = null;
  }
};

/** 跳转登录页 */
let routerInstance: Router | null = null;
export const initRouterInstance = (router: Router) => {
  routerInstance = router;
};
const redirectToLogin = () => {
  const router = routerInstance || useRouter();

  const currentPath = router.currentRoute.value.path;
  const currentFullPath = router.currentRoute.value.fullPath;

  // 避免重复跳转
  if (currentPath !== '/pages/login') {
    // 清除Token
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');

    // 提示并跳转
    ElMessageBox.confirm('登录状态已过期，请重新登录', '提示', {
      confirmButtonText: '去登录',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      router.push({
        path: '/pages/login',
        query: { redirect: currentFullPath },
      });
    });
  }
};

// ========== 创建Axios实例 ==========
const http = axios.create({
  baseURL,
  timeout: 10 * 1000,
  headers: {
    'Content-Type': ContentTypeEnum.JSON,
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// ========== 请求拦截器 ==========
http.interceptors.request.use(
  (config: any) => {
    const { requestOptions = {} } = config;
    const { loading = false, loadingText = '加载中...', skipToken = false } = requestOptions;

    if (loading) {
      showLoading(loadingText);
    }

    if (isToken && !skipToken) {
      const token = getToken() || "eyJhbGciOiJIUzUxMiJ9.eyJqdGkiOiJkOGJiNTcxMS0zYWMzLTQ5NmYtOWEyYi0xMGM4YjBhODQ0MjMifQ.tn6IdResmImdQm3hon6YQ9ygzBbfKj8x8yfmXEBmnEfdfKK61QyHcVoyPNvcJDZNk9D6HmM2GXCBbaqQjuynuQ";
      const path = config.url || '';

      // 白名单校验
      const isInWhiteList = noTokenPaths.some((whitePath: string) =>
        path.toLowerCase().includes(whitePath)
      );

      // 无Token且不在白名单 → 跳转登录
      if (!token && !isInWhiteList) {
        redirectToLogin();
        return Promise.reject(new Error('未登录或Token已过期'));
      }

      // 添加Token到请求头
      if (token) {
        config.headers = {
          ...config.headers,
          Token: `Bearer ${token}`,
        };
      }
    }

    // 3. 合并请求配置
    config.timeout = requestOptions.timeout || 10 * 1000;
    config.headers = {
      ...config.headers,
      ...requestOptions.headers,
    };

    return config;
  },
  (error: AxiosError) => {
    hideLoading();
    ElMessage.error(error.message || '请求配置异常');
    return Promise.reject(error);
  }
);

// ========== 响应拦截器 ==========
http.interceptors.response.use(
  (response: any) => {
    const config = response.config as CustomAxiosRequestConfig;
    const { requestOptions = {} } = config;
    const { ignoreErrorTip = false, isReturnNativeResponse = false } = requestOptions;

    // 关闭加载弹窗
    hideLoading();

    const res = response.data;

    // 1. 401 Token过期/未登录
    if (res.code === 401) {
      redirectToLogin();
      !ignoreErrorTip && ElMessage.error(res.msg || '登录状态已过期');
      return Promise.reject(new Error(res.msg || 'Unauthorized'));
    }

    // 2. 业务异常（非200）
    if (res.code !== 200) {
      !ignoreErrorTip && ElMessage.error(res.msg || '请求失败');
      return Promise.reject(res);
    }

    // 3. 返回数据（原生响应/业务数据）
    return isReturnNativeResponse ? response : res.data;
  },
  (error: any) => {
    hideLoading();
    const config = error.config as CustomAxiosRequestConfig;
    const { requestOptions = {} } = config || {};
    const { ignoreErrorTip = false } = requestOptions;

    // 网络错误分类处理
    let errorMsg = '';
    if (error.code === 'ECONNABORTED') {
      errorMsg = '请求超时，请稍后重试';
    } else if (error.code === 'ERR_NETWORK') {
      errorMsg = '网络异常，请检查网络连接';
    } else {
      errorMsg = error.response?.data?.msg || error.message || '服务响应失败';
    }

    // 忽略错误提示的场景不弹出提示
    !ignoreErrorTip && ElMessage.error(errorMsg);

    return Promise.reject({
      code: error.response?.status || -1,
      msg: errorMsg,
      originalError: error,
    });
  }
);

// ========== 封装统一请求函数 ==========
/**
 * 统一请求函数
 * @param path 请求路径
 * @param method 请求方法
 * @param data 请求参数（可选）
 * @param options 请求选项（可选）
 * @returns Promise<T>
 */
export function request<T = any>(
  path: string,
  method: ApiMethod,
  data: Record<string, any> = {},
  options: RequestOptions = {}
): Promise<T> {
  // 构造Axios配置
  const axiosConfig: any = {
    url: path,
    method: method.toUpperCase() as ApiMethod,
    requestOptions: options,
  };

  // GET/HEAD请求参数放params，其他放data
  if (['GET', 'HEAD', 'DELETE', 'OPTIONS'].includes(method.toUpperCase())) {
    axiosConfig.params = data;
  } else {
    axiosConfig.data = data;
  }

  return http(axiosConfig) as Promise<T>;
}

// ========== 快捷请求方法（简化使用） ==========
/** GET请求 */
export const get = <T = any>(path: string, params = {}, options = {}) => {
  return request<T>(path, 'GET', params, options);
};

/** POST请求 */
export const post = <T = any>(path: string, data = {}, options = {}) => {
  return request<T>(path, 'POST', data, options);
};

/** PUT请求 */
export const put = <T = any>(path: string, data = {}, options = {}) => {
  return request<T>(path, 'PUT', data, options);
};

/** DELETE请求 */
export const del = <T = any>(path: string, params = {}, options = {}) => {
  return request<T>(path, 'DELETE', params, options);
};

// 导出原始Axios实例和类型
export { http };
export type { RequestOptions, Request, ApiMethod, CustomAxiosRequestConfig };

// 默认导出request函数
export default request;