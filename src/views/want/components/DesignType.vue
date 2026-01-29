<template functional>
  <div class="list-item-tr">
    <div class="font14-grey1">设计类型</div>
    <div v-if="props.info[props.info.type] && props.info[props.info.type].fileTypes.length>0">
      <div v-for="(item,idx) in props.info[props.info.type].fileTypes" :key="idx">
        <div v-if="item=='3d'">3d渲染图</div>
        <div v-if="item=='material'">电商素材</div>
        <div v-if="item=='size'">尺寸图</div>
      </div>
    </div>
  </div>
</template>