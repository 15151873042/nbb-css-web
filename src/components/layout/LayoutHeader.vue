<template>
  <header class="header">
    <div class="wrapper">
      <div class="menu-icon" @click.stop="handleMenuIconClick">
        <SvgIcon name="TopMenu" :size="64"/>
      </div>
      <div class="project-logo">
        <SvgIcon name="Logo" :size="60"/>
      </div>
      <div class="home-tab">
        <SvgIcon name="Home" :size="20" />
      </div>
      <div class="scroll-left"></div>
    </div>
    <div class="wrapper">
    </div>
  </header>
</template>

<script setup lang="ts">

import SvgIcon from '@/components/SvgIcon.vue'

const emit = defineEmits(['toggle-menu'])

const handleMenuIconClick = () => {
  emit('toggle-menu')
}
</script>

<style lang="scss" scoped>
.header {
  padding-right: 24px;
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-background);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0; /* https://www.runoob.com/cssref/css3-pr-flex-shrink.html */
  /* 阴影左右不偏移，垂直向下偏移4px，模糊半径10px，阴影不缩放 */
  box-shadow: 0px 4px 10px 0px rgba(46, 76, 94, 0.15); /* https://www.runoob.com/cssref/css3-pr-box-shadow.html */

  .wrapper {
    display: flex;
    align-items: center;

    .project-logo {
      width: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-right: 1px solid #c3d7ea;
    }
    .home-tab {
      cursor: pointer;
      width: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  .menu-icon {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .menu-icon:hover {
    background-color: var(--color-background-soft);
  }

  .menu-icon svg {
    color: var(--color-text);
  }

}
</style>
