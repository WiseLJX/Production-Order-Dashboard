<script setup lang="ts">
import {ref} from 'vue'
import { ProductOrderData } from '../stores/productStores.ts';

const productOrder = ProductOrderData()

const Product_Name = ref(' ')
const Quantity = ref<number>(1)
const Due_Date = ref(' ')

function StoreOrder() {
  if(!Product_Name.value.trim() || Quantity.value <=0 || !Due_Date.value) return productOrder.addOrder(Product_Name.value, Quantity.value, Due_Date.value)
  // clear the buffer and prepare for next adding order
  Product_Name.value = ' '
  Quantity.value = 1
  Due_Date.value = ' '
}
</script>

<template>
  
</template>
