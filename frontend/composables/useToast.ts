import { getCurrentInstance } from 'vue'

let globalToast: any = null

export const setGlobalToast = (toast: any) => {
  globalToast = toast
}

export const useToast = () => {
  let toast: any = null

  try {
    const instance = getCurrentInstance()
    if (instance) {
      toast = instance.appContext.config.globalProperties.$toast
    }
  } catch (e) {
    // Fallback if getCurrentInstance fails
  }

  // Use global toast as fallback
  if (!toast && globalToast) {
    toast = globalToast
  }

  // Default fallback to console
  if (!toast) {
    toast = {
      success: (msg: string) => console.log('Success:', msg),
      error: (msg: string) => console.log('Error:', msg),
      info: (msg: string) => console.log('Info:', msg),
      loading: (msg: string) => console.log('Loading:', msg),
      remove: (id: number) => {}
    }
  }

  return {
    success: (message: string, duration?: number) => toast.success(message, duration || 3000),
    error: (message: string, duration?: number) => toast.error(message, duration || 3000),
    info: (message: string, duration?: number) => toast.info(message, duration || 3000),
    loading: (message: string) => toast.loading(message),
    remove: (id: number) => toast.remove(id)
  }
}
