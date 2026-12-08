import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface productOrder {
  Order_Id: string
  Product_Name: string
  Quantity: number
  status: 'Pending' | 'In Progress' | 'Complted'
  Due_Date: string
}

export const ProductOrderData = defineStore('order', () => {
  
  // store the data in the supabase()
  const orders = ref<productOrder[]>([
    {Order_Id: 'OI001', Product_Name: 'Chip potato', Quantity: 3, status: 'Pending', Due_Date: '8-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'},
    {Order_Id: 'OI002', Product_Name: 'Mister Potato', Quantity: 5, status: 'In Progress', Due_Date: '5-12-2027'}
    
  ])

  // add new order
  function addOrder(ProductName: string, Quantities: number, DueDate: string){
    orders.value.push({
      Order_Id: ' ',
      Product_Name: ProductName,
      Quantity: Quantities,
      status: 'Pending',
      Due_Date: DueDate
    })
    
  }

  // update the status from pending to In progress or completed
  function toggleOrderStatus(id: string) {

    // use .find() to check the data like the for loop
    // and then compare with the data you key in
    const target = orders.value.find(item => item.Order_Id === id)
    if(target) {
      target.status = target.status === 'Pending' ? 'In Progress' : 'Pending'
    }
  }


  return {orders, addOrder, toggleOrderStatus}
})
