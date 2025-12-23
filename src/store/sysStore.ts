import { defineStore } from 'pinia'
export const sysStore = defineStore({
    id: 'sysStore',  // 命名，唯一
    state: () => {
        return {
            token:''
        }
    },
    getters: {// 显示state中的数据
        // 函数接收一个可选参数：state状态对象
        getToken(state) {
            return state.token
        },
    },
    // 开启数据缓存
    persist: {
        enabled: true,
    },
    actions: {
        setToken(data: any) {
            this.token = data;
        },

    }
})
