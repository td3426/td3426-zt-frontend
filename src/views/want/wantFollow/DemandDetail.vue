<template functional>
  <div class="zt-block">
    <!-- 卖方type:1 买方type:2 -->
    <div class="item" v-if="props.type === 1">
      <h3>客户需求信息</h3>
      <div style="width: 500px; cursor: pointer">
        <div class="flex">
          <div style="width: 106px; height: 106px; margin-right: 10px">
            <div
              v-if="props.detailInfo.comp && props.detailInfo.comp.logo"
              class="bg_img"
              :style="{
                backgroundImage:
                  'url(' +
                  props.imgUrl +
                  props.detailInfo.comp.logo +
                  '!width_250px' +
                  ')',
              }"
            ></div>
            <div
              v-else
              class="bg_img"
              :style="{
                backgroundImage:
                  'url(' +
                  props.staticUrl +
                  'design/placeholder/zhanweilogo%402x.jpg!width_250px' +
                  ')',
              }"
            ></div>
          </div>
          <div
            v-if="props.detailInfo.comp && props.detailInfo.comp.name"
            style="text-align: left; position: relative"
            class="flex-1 flex-justify-between"
          >
            <h3 class="font14-grey ellipsis1">
              {{ props.detailInfo.comp.name }}
            </h3>
            <slot></slot>
          </div>
        </div>
      </div>
    </div>
    <div class="item">
      <el-row>
        <el-col :span="20">
          <h3 class="font14-grey ellipsis">{{ props.detailInfo.title }}</h3>
          <p
            v-if="
              props.detailInfo[props.detailInfo.type] &&
              props.detailInfo[props.detailInfo.type].cat
            "
            style="color: #b3b3b3"
          >
            {{ props.detailInfo[props.detailInfo.type].cat.name }}
          </p>
        </el-col>
        <el-col :span="4">
          <div
            v-if="[2, 3].includes(props.detailInfo.state) && props.type === 2"
          >
            <img
              src="@/assets/images/desgin/product_stat1.png"
              alt="加载中..."
            />
          </div>
        </el-col>
      </el-row>

      <div
        class="img_group"
        v-if="
          props.detailInfo[props.detailInfo.type] &&
          props.detailInfo[props.detailInfo.type].productImgs
        "
      >
        <div
          v-for="(item, index) in props.detailInfo[props.detailInfo.type]
            .productImgs"
          :key="index"
          class="bg_img"
          :style="{
            backgroundImage:
              'url(' + props.imgUrl + item + '!width_250px' + ')',
          }"
        ></div>
      </div>
    </div>
    <div class="list-item flex">
      <div class="list-item-tr">
        <div class="font14-grey1">需求类型</div>
        <div v-if="props.detailInfo.type == 'peitao'">加工需求</div>
        <div v-if="props.detailInfo.type == 'gaikuang'">设计需求</div>
        <div v-if="props.detailInfo.type == 'dayang'">打样</div>
      </div>
      <div class="list-item-tr" v-if="props.detailInfo.type === 'gaikuang'">
        <div class="font14-grey1">设计类型</div>
        <div
          v-if="
            props.detailInfo[props.detailInfo.type] &&
            props.detailInfo[props.detailInfo.type].fileTypes.length > 0
          "
        >
          <div
            v-for="(item1, idx1) in props.detailInfo[props.detailInfo.type]
              .fileTypes"
            :key="idx1"
          >
            <div v-if="item1 == '3d'">3d渲染图</div>
            <div v-if="item1 == 'material'">电商素材</div>
            <div v-if="item1 == 'size'">尺寸图</div>
          </div>
        </div>
      </div>
      <div class="list-item-tr" style="min-width: 300px; max-width: 350px">
        <div class="font14-grey1">出价预算</div>
        <div
          v-if="
            props.detailInfo[props.detailInfo.type] &&
            props.detailInfo[props.detailInfo.type].prices &&
            props.detailInfo[props.detailInfo.type].prices.length > 0
          "
        >
          <span v-if="props.detailInfo[props.detailInfo.type].prices[0]"
            >￥{{
              props.detailInfo[props.detailInfo.type].prices[0] | priceFilt
            }}</span
          >
          <span v-if="props.detailInfo[props.detailInfo.type].prices[1]"
            >~{{
              props.detailInfo[props.detailInfo.type].prices[1] | priceFilt
            }}</span
          >
        </div>
      </div>
      <div class="list-item-tr">
        <div class="font14-grey1">期望交货时间</div>
        <div
          v-if="
            props.detailInfo[props.detailInfo.type] &&
            props.detailInfo[props.detailInfo.type].giveDate
          "
        >
          {{
            props.detailInfo[props.detailInfo.type].giveDate
              | moment("YYYY-MM-DD")
          }}
        </div>
      </div>
    </div>
    <div class="list-desc">
      <div class="flex">
        <div>需求说明</div>
        <div
          v-if="props.detailInfo[props.detailInfo.type]"
          class="font14-grey flex-1"
        >
          {{ props.detailInfo[props.detailInfo.type].desc }}
        </div>
      </div>
      <div class="flex">
        <div>参考链接</div>
        <div
          class="flex-1"
          v-if="
            props.detailInfo[props.detailInfo.type] &&
            props.detailInfo[props.detailInfo.type].urls.length > 0
          "
        >
          <div
            v-for="(item, index) in props.detailInfo[props.detailInfo.type]
              .urls"
            :key="index"
            class="font14-grey"
          >
            {{ item }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>