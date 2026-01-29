<template>
  <div class="color-label" :class="['type-' + type, 'color-' + colorType]">{{text}}</div>
</template>

<script>
export default {
  props: {
    type: {
      type: String,
      default: "1"
    },
    text: {
      type: String,
      default: ""
    },
    index: {
      type: Number
    }
  },
  data() {
    return {
      colorType: 0
    };
  },
  mounted() {
    this.colorType =
      this.index === undefined ? this.randomInt(4) : this.index + 1;
  },
  methods: {
    randomInt(n) {
      return Math.floor(Math.random() * n + 1);
    }
  }
};
</script>

<style lang="less" scoped>
.color-label {
  display: inline-block;
  text-align: center;
  font-size: 14px;
  &.type-1 {
    width: 88px;
    height: 24px;
    line-height: 24px;
    border-radius: 12px;
    &.color-1 {
      background: rgba(246, 111, 106, 0.2);
      color: #f66f6a;
    }
    &.color-2 {
      background: rgba(75, 187, 165, 0.2);
      color: #4bbba5;
    }
    &.color-3 {
      background: rgba(144, 59, 204, 0.2);
      color: #903bcc;
    }
    &.color-4 {
      background: rgba(86, 129, 210, 0.2);
      color: #5681d2;
    }
    &.color-5 {
      background: rgba(54, 155, 233, 0.2);
      color: #369be9;
    }
  }
  &.type-2 {
    padding: 0 14px;
    height: 24px;
    line-height: 22px;
    border-radius: 12px;
    background-color: #fff;
    &.color-1 {
      border: 1px solid #72d3b3;
      color: #72d3b3;
    }
    &.color-2 {
      border: 1px solid #efb759;
      color: #efb759;
    }
    &.color-3 {
      border: 1px solid #2bbaae;
      color: #2bbaae;
    }
    &.color-4 {
      border: 1px solid #448ff1;
      color: #448ff1;
    }
    &.color-5 {
      border: 1px solid #7b7af3;
      color: #7b7af3;
    }
  }
}
</style>