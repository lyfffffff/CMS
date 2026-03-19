import { Store } from '@/store' // 配置 vuex 的变量 $store

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $store: Store
  }
}
