<template>
  <div class="betConfirm">
    <div class="title">投注确认</div>
    <div class="container">
      <div class="center_wrap">
        <div class="center_item dflex-j-s" v-for="(i, index) in orderList" :key="index">
          <div>
            <span class="first_one">{{ i.name }}</span
            ><span
              ><i>{{ i.value }}</i></span
            >
          </div>
          <div class="dflex-j-e">
            <span class="amount">{{ i.count }}</span
            ><img
              @click="$emit('del', index)"
              class="del-icon"
              src="data:image/png;base64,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"
            />
          </div>
        </div>
      </div>
      <div class="total dflex-j-s">
        <span>
          共 <i>{{ orderList.length }}</i
          >单,&nbsp; <i>合计{{ totalMoney }}元</i></span
        ><span class="inp">
          <img v-if="!isSelect" @click="updateBetPop" src="/static/img/game28/not-checked.png" alt="" />
          <img v-else @click="updateBetPop" src="/static/img/game28/checked.png" alt="" />
          不再弹窗
        </span>
      </div>
    </div>
    <div class="sub dlfex">
      <span class="dlfex-j-c" @click="$emit('close', isSelect)">取消</span>
      <span class="dlfex-j-c" @click="$emit('confirm', isSelect)">确认投注</span>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    orderList: {
      type: Array,
      required: true,
    },
    title: {
      type: String,
      default: '玩法说明：',
    },
  },
  data() {
    return {
      isSelect: false,
    };
  },
  computed: {
    totalMoney() {
      return this.orderList.reduce((s, v) => s + (Number(v.count) || 0), 0);
    },
  },
  methods: {
    updateBetPop() {
      this.isSelect = !this.isSelect;
      this.$store.dispatch('changeBetSurePop', this.isSelect);
    },
  },
};
</script>
<style lang="scss" scoped>
.title {
  width: 100%;
  height: 1.2rem;
  line-height: 1.2rem;
  font-size: 0.37333rem;
  font-weight: 700;
  text-align: center;
}
.container {
  padding: 0 0.26667rem;
  .center_wrap {
    width: 6.93333rem;
    height: 7.06667rem;
    overflow: auto;
    border-radius: 0.13333rem;
    background-color: #f1f2f9;
    overflow: scroll;
    .center_item {
      height: 1.06667rem;
      padding: 0 0.26667rem;
      font-size: 0.37333rem;
      div {
        flex: 1;
        display: flex;
        align-items: center;
      }
      .first_one {
        width: 1.3rem;
      }
      .del-icon {
        width: 0.53333rem;
        height: 0.53333rem;
        margin-left: 0.26667rem;
      }
      .amount {
        color: red;
      }
      span,
      i {
        font-size: 0.37333rem;
      }
    }
    .center_item div:first-child span i {
      padding: 0.08rem 0.13333rem;
      border-radius: 0.10667rem;
      color: #fff;
      font-style: normal;
      background: linear-gradient(90deg, #01d1ff, #0aabff);
    }
  }
}
.total {
  height: 1.33333rem;
  .inp {
    flex: 1;
    text-align: end;
    img {
      width: 0.42667rem;
      vertical-align: middle;
    }
  }
  i {
    font-style: normal;
  }
}
.sub {
  height: 1.2rem;
  border-top: 0.02667rem solid #cdd1df;
  span {
    text-align: center;
    line-height: 40px;
    border: 1px solid #ccc;
    cursor: pointer;
    flex: 1;
    font-size: 0.45333rem;
  }
  span:nth-child(2) {
    background: #68a6f7;
    color: #fff;
  }
}
</style>
