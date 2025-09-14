<script setup lang="ts">
import Y from './Y.vue';
import { ref } from 'vue';

import { provide } from 'vue'

const location = ref('North Pole')

function updateLocation() {
  location.value = 'South Pole'
}

provide('location', {
  location,
  updateLocation
})

//props/emit形式
const msg=ref('abc')
let updateMsg=(_msg:string)=>{
    msg.value=_msg
}
</script>

<template>
  <div class="XDotVue">
    <h4>这是X.vue</h4>
    <p>想要将数据 msg:'{{ msg }}' 用 props/emit 传递给Z.vue</p>
    <p>同时将数据 location:{{ location }} 用 provide/inject 传递给Z.vue</p>

    <Y :pMsg="msg"  @updateMsg="updateMsg"></Y>
  </div>
</template>

<style scoped>
.XDotVue {
  border: 1px solid #aaa;
  padding: 10px;
  margin: 10px;
}
</style>
