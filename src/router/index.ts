import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(), // hash模式：createWebHashHistory，history模式：createWebHistory
  routes: [
    {
      path: "/", //根目录路由为/
      redirect: "/home",
      children: [
        {
          path: '/home',
          name: 'home',
          component: () => import('../view/home.vue')
        },
      ],
    },
    {
      path: '/logo',
      name: 'logo',
      component: () => import('../view/logo.vue')
    },

  ]
})
export default router