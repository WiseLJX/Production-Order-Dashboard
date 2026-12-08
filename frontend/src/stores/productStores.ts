import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface productOrder {
  Order_Id: string
  Product_Name: string
  Quantity: number
  status: 'Pending' | 'In Progress' | 'Complted'
  Due_Date: string
}

const API_URL = 'http://localhost:3000/api/orders'

export const ProductOrderData = defineStore('order', () => {
  const orders = ref<productOrder[]>([])
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)
  
  // store the data in the supabase()
  async function fetchOrders() {
    isLoading.value = true
    errorMessage.value = null
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('获取订单列表失败')
      const data = await response.json()

      // Map the database fields returned by the backend to the fields used by the frontend components.
      orders.value = data.map((item: any) => ({
        Order_Id: item.order_ID, 
        Product_Name: item.product_name,
        Quantity: item.quantity,
        status: item.status,
        Due_Date: item.due_date
      }))
    } catch (err: any) {
      errorMessage.value = err.message || 'Network request error'
    } finally {
      isLoading.value = false
    }
  }

  // add new order
  async function addOrder(newOrder: Omit<productOrder, 'status'>){
    errorMessage.value = null
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_ID: newOrder.Order_Id, 
          product_name: newOrder.Product_Name,
          quantity: newOrder.Quantity,
          due_date: newOrder.Due_Date
        })
      })

      if (!response.ok) {
        const errData = await response.json()
        throw new Error(errData.error || 'Create Order Failed')
      }

      const created = await response.json()
      orders.value.push({
        Order_Id: created.order_ID,
        Product_Name: created.product_name,
        Quantity: created.quantity,
        status: created.status,
        Due_Date: created.due_date
      })
    } catch (err: any) {
      errorMessage.value = err.message || 'Create Order Failed'
    }
  }

  // update the status from pending to In progress or completed
  async function toggleOrderStatus(orderId: string) {
    const target = orders.value.find((o) => o.Order_Id === orderId)
    if (!target) return

    const nextStatus = target.status === 'Pending' ? 'In Progress' : 'Pending'

    try {
      // encodeURIComponent 防止编号里带特殊符号导致 URL 出错
      const response = await fetch(`${API_URL}/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      })

      if (!response.ok) throw new Error('更新状态失败')
      target.status = nextStatus
    } catch (err: any) {
      errorMessage.value = err.message || '状态更新失败'
    }
  }


  return {orders,isLoading,errorMessage,fetchOrders,addOrder,toggleOrderStatus}
})
