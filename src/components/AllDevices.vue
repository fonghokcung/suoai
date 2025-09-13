<script setup lang="ts">
import { onMounted,ref,computed } from 'vue';

// 这是一项实验性技术
const devices = ref([]);    // 已连接的设备列表

onMounted(async() => {
    devices.value = await navigator.hid.getDevices();
    console.log(devices.value);
});

let requestDevice=async() => {
    const device = await navigator.hid.requestDevice({ filters: [] });
    devices.value.push(...device);
};

// 对设备列表进行排序,升序，如果是空，放最后
const devicesSorted = computed(() => {
    return devices.value.toSorted((a, b) => {
        if(a.productName===''){
            return 1;
        }
        if(b.productName===''){
            return -1;
        }
        return a.productName.localeCompare(b.productName);
    });
});



</script>

<template>
  <div>
    <button @click="requestDevice">探寻设备</button>
    <h2>已连接设备</h2>
    <ul>
        <li v-for="device of devicesSorted">
            <p>
                设备名称：{{ device.productName||'未知设备' }} 
            </p>
            <p>
                厂商ID：{{ device.vendorId }}
            </p>
            <p>
                产品ID：{{ device.productId }}
            </p>
        </li>
    </ul>
  </div>
</template>

<style scoped>
</style>
