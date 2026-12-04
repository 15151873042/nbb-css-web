<template>
  <div class="sider-menu-column">
    <div class="menu-items-container">
      <div
        class="sider-menu-item"
        v-for="item in menus"
        :key="item.id"
      >
        <div class="sider-menu-item-text">{{item.name}}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'RecursiveMenu' })

defineProps(['menus'])
</script>

<style scoped lang="scss">
.sider-menu-column {
  padding: 0 8px;
  //background-color: lightgoldenrodyellow;
}

.sider-menu-item {
  cursor: pointer;
  padding-left: 24px;
  margin-bottom: 10px;
  line-height: 24px;
  font-size: 14px;
  font-family: PingFang SC;
  color: #004889;
  border-radius: 3px;
  transition: all 0.3s;
}
.sider-menu-item:hover {
  background-color: #eef2f6;
  color: #112c5b;
}

.sider-menu-item-text {
  flex: 1;
  white-space: normal;
}
</style>