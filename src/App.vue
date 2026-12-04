<template>
  <div class="public-layout">
    <AuthenticatedLayout/>
  </div>
</template>

<script setup lang="ts">
import AuthenticatedLayout from '@/components/layout/AuthenticatedLayout.vue'
</script>


<style scoped lang="scss">
.public-layout {
  /* 宽度撑满父容器（通常是 body/html），横向铺满整个视口 */
  width: 100%;
  /* 高度固定为一个视口高度，保证布局视口不超出浏览器窗口 */
  height: 100vh;
  /* 内容超出容器尺寸时自动出现滚动条（不超出则不显示），实现容器内滚动而非整页滚动 */
  overflow: auto;
}
</style>
