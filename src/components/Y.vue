<script setup lang="ts">
import Z from './Z.vue';

const theProps=defineProps({
  pMsg:{
    type:String,
  }
})
const theEmit=defineEmits(['updateMsg'])

let updateMsg=(msg:string)=>{
  theEmit('updateMsg',msg)
}
</script>

<template>
  <div class="YDotVue">
    <h4>这是Y.vue</h4>
    <p>...</p>
    <Z :pMsg="theProps.pMsg" @updateMsg="updateMsg"></Z>
  </div>
</template>

<style scoped>
.YDotVue {
  border: 1px solid #bbb;
  padding: 10px;
  margin: 10px;
}
</style>
