<template>
  <svg :class="svgClass" :style="style" aria-hidden="true">
    <use :xlink:href="iconName" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  name: string;
  className?: string;
  color?: string;
  size?: string | number;
}

const props = withDefaults(defineProps<Props>(), {
  className: "",
  color: "",
  size: 16,
});

const iconName = computed(() => `#icon-${props.name}`);

const svgClass = computed(() => {
  if (props.className) {
    return `svg-icon ${props.className}`;
  }
  return "svg-icon";
});

const style = computed(() => {
  const styles: Record<string, string> = {};

  if (props.color) {
    styles.fill = props.color;
  }

  if (props.size) {
    const sizeValue = typeof props.size === "number" ? `${props.size}px` : props.size;
    styles.width = sizeValue;
    styles.height = sizeValue;
  }

  return styles;
});
</script>

<style scoped>
.svg-icon {
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
  display: inline-block;
}
</style>
