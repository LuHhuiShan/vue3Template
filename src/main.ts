import { createApp } from 'vue'
import './style.less'
import App from './App.vue'
import router from './router/index'
import Ep from "element-plus";
import "element-plus/dist/index.css";// 引入element样式文件
import "@/assets/icons/iconfont.css"; // 引入ali iconfont
import axios from 'axios'
import tool from "./assets/js/tools"; // 常用工具
import * as echarts from "echarts";// 图表工具echart
import { createPinia } from 'pinia';
import piniaPluginPersist from 'pinia-plugin-persist';
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { initRouterInstance } from '@/http/request'; // 导入初始化方法


const pinia = createPinia();
const app = createApp(App);

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(router)
initRouterInstance(router);

app.use(pinia)
pinia.use(piniaPluginPersist);
app.use(Ep);
app.mount('#app')

app.config.globalProperties.$axios = axios;  //配置axios的全局引用
app.config.globalProperties.$tool = tool; // 方法处理工具
app.config.globalProperties.$echarts = echarts;//图表工具echart