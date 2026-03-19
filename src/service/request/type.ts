import type { AxiosRequestConfig, AxiosResponse } from 'axios'

// 封装请求拦截器的类型
interface YYRequestInterceptors<T = AxiosResponse> {
  requestInterceptor?: <U extends AxiosRequestConfig>(config: U) => U
  requestInterceptorCatch?: (error: any) => any
  responseInterceptor?: (res: T) => T
  responseInterceptorCatch?: (error: any) => any
}

interface YYRequestConfig<T = AxiosResponse> extends AxiosRequestConfig {
  interceptors?: YYRequestInterceptors<T>
  showLoading?: boolean
}

export { YYRequestConfig, YYRequestInterceptors }
