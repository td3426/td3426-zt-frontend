<template>
  <el-row>
    <el-col v-if="item.type === 'gaikuang'">
      <div></div>
      <el-button></el-button>
    </el-col>
  </el-row>
</template>
<script>
export default {
  props: {
    item: {
      type: Object,
      default: () => {}
    }
  }
};
</script>