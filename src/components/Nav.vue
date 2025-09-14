<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'


const router=useRouter()

let routes=router.getRoutes();
</script>

<template>
  <div>
    <ul>
        <li v-for="route of routes">
            <RouterLink :to="route.path">{{ route.meta.zh||route.path }}</RouterLink>
        </li>
    </ul>
  </div>
</template>

<style scoped>
</style>
