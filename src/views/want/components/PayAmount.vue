<template functional>
  <div class="zt-block">
    <el-row>
      <el-col class="info-header-item">支付金额</el-col>
      <el-col class="info-body-item">
        <el-row>
          <el-col>
            <span class="label">应付金额:</span>
            <span
              class="value stress"
              v-if="props.payInfo.tradeOrder.ar !== ''"
            >¥{{(props.payInfo.tradeOrder.ar)| priceFilt}}</span>
          </el-col>
          <el-col>
            <span class="label">已付金额:</span>
            <span
              class="value stress"
              v-if="props.payInfo.tradeOrder.paidAmount !== ''"
            >¥{{(props.payInfo.tradeOrder.paidAmount)| priceFilt}}</span>
          </el-col>
          <el-col>
            <span class="label">剩余金额:</span>
            <span
              class="value highlight"
              v-if="props.payInfo.tradeOrder.ar !=='' && props.payInfo.tradeOrder.paidAmount !==''"
            >¥{{(props.payInfo.tradeOrder.ar - props.payInfo.tradeOrder.paidAmount)| priceFilt}}</span>
          </el-col>
        </el-row>
      </el-col>
    </el-row>
  </div>
</template>
<style lang="less" scoped>
.pay-type {
  background-image: url("../../../assets/images/sale/select_kuang.png");
  background-size: 100%;
  width: 140px;
  height: 42px;
  line-height: 42px;
  text-align: center;
  border: 1px dashed #5074ee;
}
</style>