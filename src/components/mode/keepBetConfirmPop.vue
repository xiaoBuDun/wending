<template>
  <div class="kbetConfirm">
    <div class="title">追号确认</div>
    <div class="container">
      <div class="center">
        <div class="cont_top dlfex-j-c dflex-f-c">
          <div>加拿大28</div>
          <div>{{ currentIusuNumber }}期 至 {{ lastEndNum }}期</div>
        </div>
        <div class="cont_main">
          <div class="center_item dflex-j-s" v-for="(i, index) in orderList" :key="index">
            <span class="left_Text">{{ i.name }}</span>
            <span class="right_Text">{{ i.value }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="total">
      <span>共追{{ betInfoList.length }}单,&nbsp; 投注总金额{{ totalMoney }} 元</span>
    </div>
    <div class="sub dlfex">
      <span class="dlfex-j-c" @click="$emit('close')">取消</span>
      <span class="dlfex-j-c" @click="$emit('confirm')">确认追号</span>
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
    betInfoList: {
      type: Array,
      required: true,
    },
    currentIusuNumber: {
      type: [String, Number],
      default: '',
    },
  },
  data() {
    return {
      isSelect: false,
    };
  },
  computed: {
    totalMoney() {
      return this.betInfoList.reduce((s, v) => s + (Number(v.money) || 0), 0);
    },
    lastEndNum() {
      return Number(parseInt(this.currentIusuNumber) + parseInt(this.betInfoList.length) - 1);
    },
  },
  created() {
    console.log('orderList', this.orderList);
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
  border-bottom: 0.01333rem solid #e1e1e1;
}
.container {
  padding: 0 0.26667rem;
  .center {
    width: 6.93333rem;
    .cont_top {
      height: 1.68rem;
      background: #fff;
    }
    .cont_top:last-child {
      margin-top: 0.18667rem;
    }
    .cont_main {
      width: 100%;
      height: 6.4rem;
      border-radius: 0.13333rem;
      overflow: scroll;
      background-color: #f1f2f9;
      .center_item {
        height: 1.06667rem;
        line-height: 1.06667rem;
        padding-left: 0.53333rem;
        padding-right: 0.53333rem;
        font-size: 0.37333rem;
        box-sizing: border-box;
      }
    }
  }
}
.total {
  height: 1.33333rem;
  line-height: 1.33333rem;
  text-align: center;
  span {
    width: 3.33333rem;
    height: 0.66667rem;
    padding: 0.13333rem 0.4rem;
    color: #fff;
    border-radius: 0.34667rem;
    background-color: #fe6464;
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
