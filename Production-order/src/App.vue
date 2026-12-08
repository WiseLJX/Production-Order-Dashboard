<script setup lang="ts">
import {useRouter} from 'vue-router'

const router = useRouter();
</script>

<template>
  <main class="main-page">
    <h1 class="title">Production Order Dashboard</h1>
    <RouterView/>
    <div class="tab-button">
      <button class="router-btn" @click="router.push('/OrderForm')">Order Form</button>
      <button class="router-btn" @click="router.push('/OrderTable')">Order Table</button>
    </div>
  </main>
</template>

<style scoped src="./components/App.css"></style>