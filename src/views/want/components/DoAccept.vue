<template functional>
  <el-row class="accept" type="flex">
    <el-col class="accept-item">
      <div class="label">出价</div>
      <div class="value highlight">¥{{props.price | priceFilt}}</div>
    </el-col>
    <el-col class="accept-item">
      <div class="label">最早交货</div>
      <div class="value">{{props.giveDate | moment("YYYY/MM/DD")}}</div>
    </el-col>
  </el-row>
</template>
<style lang="less" scoped>
.accept {
  height: 180px;
  color: #b3b3b3;

  &-item {
    margin: 20px 0;

    .value {
      font-size: 24px;
      color: #3b3b3b;

      &.highlight {
        color: #f66f6a;
      }
    }
  }
}
</style>