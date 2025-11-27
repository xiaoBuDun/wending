<template>
  <div class="game-result-num">
    <span class="blue-num">{{ result.numberList[0] }}</span>
    <i class="c-000">+</i>
    <span class="blue-num">{{ result.numberList[1] }}</span>
    <i class="c-000">+</i>
    <span class="blue-num">{{ result.numberList[2] }}</span>
    <i class="c-000">=</i>
    <span class="resultNum">{{ sumNumResult }}</span>
    <i class="c-000" style="margin-left: 0">{{ result.tema_dx }}{{ result.tema_ds }}</i>
  </div>
</template>
<script>
export default {
  props: {
    result: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {};
  },
  computed: {
    sumNumResult() {
      return this.result.numberList.reduce((a, b) => parseInt(a) + parseInt(b), 0);
    },
  },
  methods: {},
};
</script>
<style lang="scss" scoped>
.game-result-num {
  color: #fff;
  display: flex;
  line-height: 1;
  padding-left: 10px;
  span {
    min-width: 0.73333rem;
    height: 0.73333rem;
    display: block;
    line-height: 0.73333rem;
    border-radius: 9999px;
    text-align: center;
    font-size: 14px;
  }
  i {
    margin: 0 0.13333rem;
    font-style: normal;
    line-height: 0.73333rem;
  }
}
.game-result-num .blue-num {
  background-color: #00bfff;
}
.game-result-num .resultNum {
  background-color: #f5455a;
  margin-right: 0.4rem;
}
</style>
