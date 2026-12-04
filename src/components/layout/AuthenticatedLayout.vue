<template>
  <div class="authenticated-layout">
    <LayoutHeader @toggle-menu="handleMenuIconClick" @click="handleHeaderClick"/>
    <div class="custom-tabs-content">
      <SiderMenu ref="siderMenuRef"/>
    </div>
  </div>
</template>


<script setup lang="ts">
import LayoutHeader from '@/components/layout/LayoutHeader.vue'
import SiderMenu from '@/components/SiderMenu.vue'
import { ref } from 'vue'

defineOptions({ name: 'AuthenticatedLayout' })

const siderMenuRef = ref()

const handleMenuIconClick = () => {
  siderMenuRef.value?.toggleDrawer()
  console.log('toggle-menu')
}

const handleHeaderClick = () => {
  siderMenuRef.value?.closeDrawer()
  console.log('header click')
}
</script>

<style scoped lang="scss">
.authenticated-layout {
  display: flex;
  flex-direction: column; /* flex布局，主轴为纵向 */
  height: 100vh;
  overflow: hidden;
}

.custom-tabs-content {
  flex: 1; /* = flex-grow:1 / flex-shrink:1 / flex-basis:0%，撑满 Header 之后的全部剩余高度 */
  overflow: hidden;
  position: relative;
}
</style>