<template>
  <div v-if="drawer" class="sider-menu-overlay" @click="closeDrawer">
    <div class="sider-menu-container" @click.stop>
      <div class="sider-menu">
        <div class="sider-menu-left">
          <div class="search-title">
            查询&收藏
          </div>
          <RecursiveMenu :menus="menus"/>
        </div>
        <div class="sider-menu-right-container">

        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref } from 'vue'
import RecursiveMenu from '@/components/RecursiveMenu.vue'

defineOptions({ name: 'SiderMenu' })



const drawer = ref<boolean>(false)

const menus = ref([
  {id: 1, name: '航线'},
  {id: 2, name: '箱管'},
  {id: 3, name: '营销'},
  {id: 4, name: '客商管理'},
  {id: 5, name: '能碳'},
  {id: 6, name: '主数据'},
  {id: 7, name: '协议'},
  {id: 8, name: '单证'},
  {id: 9, name: '多式联运'},
  {id: 10, name: '特种箱(货)'},
  {id: 11, name: '外采业务模块'},
  {id: 12, name: '物流模块'},
  {id: 13, name: 'EDI'},
  {id: 14, name: '流程管理'},
  {id: 15, name: '合作方账单'},
  {id: 16, name: '基础设施'},
  {id: 17, name: '运营后台'},
  {id: 18, name: '财务'},
  {id: 19, name: '结算'},
  {id: 20, name: '商审'},
  {id: 21, name: '预估'},
  {id: 22, name: '代理账单'},
  {id: 23, name: '航规报表'},
  {id: 24, name: '系统管理'},
])


const toggleDrawer = () => {
  drawer.value = !drawer.value
}

const closeDrawer = () => {
  drawer.value = false
}

defineExpose({
  toggleDrawer,
  closeDrawer
})
</script>



<style scoped lang="scss">
.sider-menu-overlay {
  /* fixed 定位：以视口为基准，滚动时位置不变 */
  position: fixed;
  /* top/bottom、left/right 同时约束 → 高度被拉伸为 100vh - 60px，宽度铺满视口 */
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 2000; /* 抬高层级，覆盖普通内容 */
}

.sider-menu-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 80vw;
  height: 100%;
  background-color: #ffffff;
  border-top: 1px solid #c3d7ea;
}

.sider-menu {
  padding-top: 32px;
  height: 100%;
  display: flex;
  align-items: flex-start;
  //background-color: lightgoldenrodyellow;
  .search-title {
    cursor: pointer;
    padding-left: 24px;
    margin-left: 8px;
    margin-bottom: 6px;
    font-size: 14px;
    line-height: 24px;
    color: #004889;
    &:hover {
      color: #ffffff;
      background-color: #004889;
      border-radius: 3px;
    }
  }
}

.sider-menu-left {
  height: 100%;
  width: 200px;
  padding: 0 8px;
  border-right: 1px solid #eef2f6;
  overflow-y: auto; /* 内容超出时出现纵向滚动条，只在菜单栏内部滚，不撑破容器 */
  flex-shrink: 0; /* 禁止在 flex 布局中被压缩，宽度固定保持 200px */
  //background-color: lightpink;
}

.sider-menu-right-container {
  flex: 1;
  min-width: 400px;
  height: 100%;
  overflow-y: auto;
  padding: 0 32px;
  //background-color: lightblue;
}
</style>