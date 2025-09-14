<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'


const router=useRouter()

let routes=router.getRoutes();
</script>

<template>
  <div class="NavDotVue">
    <h4>导航</h4>
    <ul>
        <li v-for="route of routes">
            <RouterLink :to="route.path">{{ route.meta.zh||route.path }}</RouterLink>
        </li>
    </ul>
  </div>
</template>

<style scoped>
.NavDotVue{
    position: fixed;
    bottom: 10px;
    right: 10px;
    background: rgba(255,255,255,0.8);
    border: 1px solid #ccc;
    border-radius: 5px;
    padding: 10px;
    max-height: 300px;
    overflow-y: auto;
}
.router-link-exact-active{
    color:black
}
</style>
