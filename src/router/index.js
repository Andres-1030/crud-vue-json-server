import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddEmployee from '../views/AddEmployee.vue'
import EditEmployee from '../views/EditEmployee.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/add',
    name: 'add',
    component: AddEmployee,
  },
  {
    path: '/edit/:id',
    name: 'edit',
    component: EditEmployee,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router