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
$menu-color: #004889;
$menu-color-inverse: #ffffff;

.sider-menu-column {
  padding: 0 8px;

  .sider-menu-item {
    cursor: pointer;
    padding-left: 24px;
    margin-bottom: 10px;
    line-height: 24px;
    font-size: 14px;
    font-family: PingFang SC;
    color: $menu-color;
    border-radius: 3px;
    transition: all 0.3s;

    &:hover {
      background-color: $menu-color;
      color: $menu-color-inverse;
    }

    .sider-menu-item-text {
      flex: 1;
      white-space: normal;
    }
  }
}
</style>