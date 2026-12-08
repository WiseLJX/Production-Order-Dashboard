<script setup lang="ts">
import {ProductOrderData} from '../stores/productStores'

const productData = ProductOrderData()
</script>

<template>
  <section aria-labelledby="list-order" class="view-detail">
    <h2 class="order-list" id="order-list">Order List</h2>
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th class="title">Order ID</th>
            <th class="title">Product Name</th>
            <th class="title">Quantity</th>
            <th class="title">Status</th>
            <th class="title">Due Date</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in productData.orders" :key="order.Order_Id">
            <td class="data">{{ order.Order_Id }}</td>
            <td class="data">{{ order.Product_Name }}</td>
            <td class="data">{{ order.Quantity }}</td>
            <td class="data">{{ order.status }}</td>
            <td class="data">{{ order.Due_Date }}</td>
            <td>
              <button class="button" @click="productData.toggleOrderStatus(order.Order_Id)">
                Toggle Status
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped src="./OrderTable.css"></style>