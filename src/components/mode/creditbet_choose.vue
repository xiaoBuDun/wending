<template>
  <div class="game-select-out">
    <div class="game-select" v-for="(item, idx) in list" :key="idx" :class="{ 'game-checked': selected.has(item.label), disabled: gameStatus != 0 }" @click="toggle(item.label)">
      <div class="coldhot">
        <span v-show="tipList.includes(1)">
          {{ item.code }}
        </span>
        <span v-show="tipList.includes(2)">
          {{ item.ignore }}
        </span>
      </div>
      <p class="t_text">{{ item.label }}</p>
      <p class="b_text">{{ item.radio }}</p>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    list: {
      type: Array,
      required: true,
    },
    gameStatus: {
      type: Number,
      default: 0,
    },
    tipList: {
      type: Array,
    },
    selected: {
      type: Set, // 或 Array，如果你更喜欢用数组做多选
      default: () => new Set(), // 默认空集合
    },
  },
  data() {
    return {};
  },
  watch: {
    gameStatus(newVal, oldVal) {},
  },
  methods: {
    toggle(idx) {
      this.$emit('toggle', idx);
    },
  },
};
</script>
<style lang="scss" scoped>
.game-select-out {
  transition: all 0.15s linear;
  .game-select {
    position: relative;
    height: 1.33333rem;
    width: 1.84rem;
    border: 0.02667rem solid #68a6f7;
    display: inline-block;
    border-radius: 0.18667rem;
    margin-right: 0.18667rem;
    margin-bottom: 0.18667rem;
    background: #fff;
    box-sizing: border-box;
    p {
      text-align: center;
      margin: 0 !important;
    }
    .coldhot {
      height: 0.24rem;
      span {
        width: 0.42667rem;
        height: 0.37333rem;
        background: #999db2;
        text-align: center;
        color: #fff;
        border-radius: 0.08rem;
      }
    }
    .coldhot > :first-child {
      position: absolute;
      top: -0.08rem;
      right: -0.05333rem;
    }
    .coldhot > :nth-child(2) {
      position: absolute;
      bottom: -0.10667rem;
      right: -0.05333rem;
    }
    .b_text {
      padding-top: 2px;
    }
  }
  .game-checked {
    background: #68a6f7;
    p {
      color: #fff;
    }
  }
  .disabled {
    background: #f9f9ff !important;
    border: 0.02667rem solid #e0e1ee !important;
    border-radius: 0.18667rem !important;
    color: #a2a6ba !important;
    pointer-events: none;
  }
  .disabled .t_text {
    font-size: 0.34667rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #c5c9d9 !important;
  }
}
</style>
