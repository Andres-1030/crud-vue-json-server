<template>
  <nav>
    <RouterLink to="/">Home</RouterLink> |
    <RouterLink to="/add">Add Employee</RouterLink>
  </nav>

  <RouterView />
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>