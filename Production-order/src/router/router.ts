import {createRouter, createWebHistory} from 'vue-router'
import OrderForm from '../components/OrderForm.vue'
import OrderTable from '../components/OrderTable.vue';

const router = createRouter({
  history: createWebHistory(), routes: [
    {
      path: '/',
      redirect: '/OrderTable'
    },
    {
      path: '/OrderForm',
      name: 'OrderForm',
      component: OrderForm
    },
    {
      path: '/OrderTable',
      name: 'OrderTable',
      component: OrderTable
    }
  ]
})

export default router