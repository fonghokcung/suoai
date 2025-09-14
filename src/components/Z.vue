<script setup lang="ts">
import { inject } from 'vue'

const { location, updateLocation } = inject('location')


//emit形式
const theProps=defineProps({
  pMsg:{
    type:String,
  }
})
const theEmit=defineEmits(['updateMsg'])



let handleInput=(ev)=>{
  let val=ev.target.value
  theEmit('updateMsg',val)
}
</script>

<template>
  <div class="ZDotVue">
    <h4>这是Z.vue</h4>
    <p>1.在孙组件中，通过emit更新X.vue中的msg数据</p>
    <input type="text" placeholder="输入一些文字" :value="theProps.pMsg" @input="handleInput">

    <p>2.注入方：{{ location }}</p>
    <button @click="updateLocation">更新位置资讯</button>
  </div>
</template>

<style scoped>
.ZDotVue {
  border: 1px solid #ddd;
  padding: 10px;
  margin: 10px;
}
</style>
