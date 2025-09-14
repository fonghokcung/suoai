<script setup lang="ts">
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
    <p>在孙组件中，通过emit更新X.vue中的msg数据</p>
    <input type="text" placeholder="输入一些文字" :value="theProps.pMsg" @input="handleInput">
  </div>
</template>

<style scoped>
.ZDotVue {
  border: 1px solid #ddd;
  padding: 10px;
  margin: 10px;
}
</style>
