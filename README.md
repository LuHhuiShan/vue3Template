## 简介

本项目是基于 Vue3 + TypeScript 构建的前端基础模板，集成了 Element Plus 组件库、Axios 网络请求、Pinia 状态管理、ECharts 可视化等常用技术栈，适用于中后台管理系统快速开发。


## 技术栈明细

```bash
技术框架                版本         用途说明
-----------------------  -----------  ------------------------------
Vue                      ^3.2.45      核心前端框架
TypeScript               ^4.9.3       类型化 JavaScript，提升代码健壮性
Vite                     ^4.0.0       极速构建工具开发服务器
Vue Router               ^4.1.6       路由管理
Pinia                    ^2.0.29      状态管理（替代 Vuex）
Pinia-plugin-persist     ^1.0.0       Pinia 持久化插件
Element Plus             ^2.3.5       中后台组件库
@element-plusicons-vue  ^2.3.2       Element Plus 图标库
Axios                    ^1.2.6       网络请求库
ECharts                  ^5.4.2       数据可视化图表库
Scss                     ^0.2.4       CSS 预处理器
Less                     ^4.1.3       CSS 预处理器
unplugin-auto-import     ^19.3.0      自动导入 Vue路由等 API
```


- 安装依赖

```bash
pnpm install
```

- 运行

```bash
pnpm dev
```

- 打包

```bash
pnpm build
```

## 文件结构说明

```bash
|-- public                  # 静态资源（不会被 Vite 处理）
|-- src                     # 源码目录
|   |-- assets              # 静态资源（会被 Vite 处理）
|   |-- components          # 全局公共组件
|   |-- http                # 接口请求封装
|   |   |-- api             # 接口请求封装
|   |   |-- request.ts      # Axios 封装
|   |-- router              # 路由配置
|   |-- store               # Pinia 状态管理
|   |-- types               # TypeScript 类型定义
|   |-- utils               # 工具函数
|   |-- views               # 页面视图
|   |-- App.vue             # 根组件
|   |-- main.ts             # 入口文件
|   |-- style.scss          # 全局样式
|-- .env                    # 全局环境变量
|-- .env.development        # 开发环境变量
|-- .env.production         # 生产环境变量
|-- vite.config.ts          # Vite 配置
|-- tsconfig.json           # TypeScript 配置
|-- package.json            # 项目依赖脚本
|-- README.md               # 项目文档
```

## Git 贡献提交规范

  - `feat` 增加新功能
  - `fix` 修复问题BUG
  - `style` 代码风格相关无影响运行结果的
  - `perf` 优化性能提升
  - `refactor` 重构
  - `revert` 撤销修改
  - `test` 测试相关
  - `docs` 文档注释
  - `chore` 依赖更新脚手架配置修改等
  - `workflow` 工作流改进
  - `ci` 持续集成
  - `types` 类型定义文件更改
  - `wip` 开发中
