<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue';
// 按下的键
const pressedKey = ref('');
const action = ref('');
const vKey=ref(false)

// 键盘事件处理
const handleKeyDown = (event) => {
    pressedKey.value = event.key;
    action.value = '按下';
    vKey.value=true;
};

const handleKeyUp = (event) => {
    pressedKey.value = event.key;
    action.value = '释放';
};


onMounted(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

});

onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
});
</script>

<template>
    <div class="HIDInputReportDotVue">
        <h2>监听设备</h2>
        <p v-if="!vKey">请按下键盘进行测试</p>
        <p v-else>键盘设备
            <span>{{ action }}</span>
            了 “
            <span>{{ pressedKey }}</span>    
        ”
        </p>
    </div>
</template>

<style scoped>
.HIDInputReportDotVue{
    border-bottom: 2px solid #ccc;
    padding: 0 0 100px 0;
}
</style>
