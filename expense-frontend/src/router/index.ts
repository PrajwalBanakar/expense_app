import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import ExpenseFormView from '../views/ExpenseFormView.vue'
import AdminDashboardView from '../views/AdminDashboardView.vue'
import ChatView from '../views/ChatView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'login', component: LoginView },
    { path: '/dashboard', name: 'dashboard', component: DashboardView, meta: { role: 'USER' } },
    { path: '/expense', name: 'expense', component: ExpenseFormView , meta: { role: 'USER' }},
    { path: '/admin', name: 'admin', component: AdminDashboardView, meta: { role: 'ADMIN' } },
    { path: '/chat', name: 'chat', component: ChatView , meta: { role: 'USER' } },
  ]
})

router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  if (to.meta.role) {
    if (!user) {
      next('/')
    } else if (to.meta.role !== user.role) {
      next('/')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router