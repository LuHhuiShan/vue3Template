import { defineStore } from 'pinia'
export const userStore = defineStore({
    id: 'userInfo',  // 命名，唯一
    state: () => {
        return {
            userInfo: {
                id: 1,
                age: 12,
                name: 'tom'
            },
            count: 12
        }
    },
    getters: {// 显示state中的数据
        // 函数接收一个可选参数：state状态对象
        count10(state) {
            return state.count
        },
    },
    // 开启数据缓存
    persist: {
        enabled: true,
    },
    actions: {
        setUserInfo(data: any) {
            // 可直接通过this访问state属性
            this.userInfo = data;
        },
        addCount(num: number) {
            this.count += num
        }
    }
})
