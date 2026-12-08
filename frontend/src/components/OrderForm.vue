<script setup lang="ts">
import {ref} from 'vue'
import { ProductOrderData } from '../stores/productStores.ts';

const productOrder = ProductOrderData()

const Product_Name = ref(' ')
const Quantity = ref<number>(1)
const Due_Date = ref(' ')

// get today date and format 'YYYY-MM-DD'
const today = new Date().toISOString().split('T')[0]

const StoreOrder = async () => {
  if(!Product_Name.value.trim() || Quantity.value <=0 || !Due_Date.value) {
    return
  }
  
  const nextNumber = String(productOrder.orders.length + 1).padStart(3, '0')
  const generatedId = `OI${nextNumber}`

  await productOrder.addOrder({
    Order_Id: generatedId,
    Product_Name: Product_Name.value.trim(),
    Quantity: Quantity.value,
    Due_Date: Due_Date.value
  })
  
  // clear the buffer and prepare for next adding order

  Product_Name.value = ' '
  Quantity.value = 1
  Due_Date.value = ' '
}
</script>

<template>
  <section aria-labelledby="form-title" class="form-detail">
    <h2 class="form-title" id="form-title">Add New Order</h2>
    <!--why i put submit here is because if put at button onclick is only can submit by button but put here can just used keyboard's enter to submit and button also can-->
    <form @submit.prevent="StoreOrder" class="form-card">
      <p for="Product_Name" class="label">Product Name</p>
      <!--v-model can just get the input and store to the label like a document.getElementById()-->
      <input id="Product_Name" v-model="Product_Name" type="text" class="input" required />
      <p for="Quantity" class="label">Quantity</p>
      <input id="Quantity" v-model.number="Quantity" type="number" min="1" class="input" required />
      <p for="Due_Date" class="label">Due Date </p>
      <input id="Due_Date" type="date" v-model="Due_Date" :min="today" class="input" required />
      <br />
      <button class="button"type="submit">+ Add</button>
    </form>
  </section>
</template>

<style scoped src="./OrderForm.css"></style>
