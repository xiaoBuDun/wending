<template>
  <div class="guagua-box">
    <vue-scratchable :overlayText="overlayText" :overlayStyle="overlayStyle" ref="scratch" class="scratch" :brushOptions="brush" :hideOptions="hide" :getPercentageCleared="true" @scratchStart="onEnd">
      <div class="game-result-num">
        <span class="blue-num">{{ cardObj.numberList[0] }}</span>
        <i class="c-000">+</i>
        <span class="blue-num">{{ cardObj.numberList[1] }}</span>
        <i class="c-000">+</i>
        <span class="blue-num">{{ cardObj.numberList[2] }}</span>
        <i class="c-000">=</i>
        <span class="resultNum">{{ sumNumResult() }}</span>
        <i class="c-000" style="margin-left: 0">{{ cardObj.tema_dx }}{{ cardObj.tema_ds }}</i>
      </div>
      <template v-slot:overlay>
        <div class="overlay">刮开查看奖品</div>
      </template>
    </vue-scratchable>
  </div>
</template>

<script>
/* 引入库 */
import VueScratchable from 'vue-scratchable';

export default {
  components: { VueScratchable },
  name: 'scratchable',
  props: {
    cardObj: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      brush: { size: 20, shape: 'round' }, // 笔刷
      hide: { type: 'color', value: '#bbb' }, // 纯色涂层
      overlayText: '刮开查看奖品',
      overlayStyle: {
        color: '#000',
        fontSize: '18px',
        fontWeight: 'bold',
        textAlign: 'center',
        lineHeight: '100px',
      },
      done: false,
    };
  },
  mounted() {
    /* 异步奖品（可选） */
    this.reset();
  },
  methods: {
    onEnd(percent) {
      if (percent > 60) {
        this.$emit('complete');
        console.log('已刮开');
      }
    },
    reset() {
      this.$refs.scratch.init();
    },
    sumNumResult() {
      return this.cardObj.numberList.reduce((a, b) => parseInt(a) + parseInt(b), 0);
    },
  },
  beforeDestroy() {
    /* 销毁实例防止内存泄漏 */
    this.sc && this.sc.destroy();
  },
};
</script>

<style scoped>
.guagua-box {
  width: 5.46667rem;
  height: 1.6rem;
  background: #ecebf3;
  border: 0.02667rem solid #c3c1d1;
  border-radius: 0.13333rem;
  font-size: 0.32rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #b7bace;
}
.scratch {
  height: 100%;
}
.prize {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #e4393c;
  font-size: 18px;
}
.prize img {
  width: 120px;
  height: 60px;
  object-fit: cover;
  margin-bottom: 6px;
}
.wrap {
  position: absolute;
  inset: 0;
}

.game-result-num {
  color: #fff;
  display: flex;
  line-height: 1;
  justify-content: center;
  align-items: center;
  height: 100%;
}
.game-result-num span {
  width: 24px;
  height: 24px;
  display: block;
  line-height: 24px;
  border-radius: 9999px;
  text-align: center;
  font-size: 14px;
}
.game-result-num i {
  margin: 0 0.13333rem;
  font-style: normal;
  line-height: 24px;
}
.game-result-num .blue-num {
  background-color: #00bfff;
}
.game-result-num .resultNum {
  background-color: #f5455a;
  margin-right: 0.4rem;
}
</style>
