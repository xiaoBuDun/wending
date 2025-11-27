<template>
  <div class="detail bg-c-fff">
    <div class="topBar dflex-j-s">
      <i class="van-icon van-icon-arrow-left" @click="$emit('close')"></i>
      <div class="amount">账单详情</div>
    </div>
    <div class="content">
      <div class="top dlfex-j-c dflex-f-c">
        <div class="money">{{ orderDetail.change_balance }}</div>
        <div class="open_code dflex-s-b">
          <span>{{ orderDetail.change_balance > 0 ? '收入' : '支出' }}</span>
        </div>
      </div>
      <div class="detail">
        <div class="detail_item">
          <span class="left">订单号：</span><span class="right">{{ orderDetail.order_no }}</span
          ><button id="copy" class="copy dlfex-j-c" :data-clipboard-text="orderDetail.order_no" @click="copyEvent">复制</button>
        </div>
        <div class="detail_item">
          <span class="left">时间：</span><span class="right">{{ orderDetail.created_at }}</span>
        </div>
        <div class="detail_item">
          <span class="left">变更前金额：</span><span class="right">{{ orderDetail.change_before || 0 }}</span>
        </div>
        <div class="detail_item">
          <span class="left">变更后金额：</span><span class="right">{{ orderDetail.change_after || 0 }}</span>
        </div>
        <div class="detail_item">
          <span class="left">交易详情：</span><span class="right">{{ orderDetail.balance_content || 0 }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import ClipboardJS from 'clipboard';
import dayjs from 'dayjs';
export default {
  props: {
    orderDetail: {
      type: Object,
    },
  },
  methods: {
    copyEvent() {
      const clipboard = new ClipboardJS('#copy');

      clipboard.on('success', e => {
        this.$toast('复制成功');
        e.clearSelection();
      });
      clipboard.on('error', e => {
        alert('复制失败，请手动复制');
      });
    },
    getBetTime() {
      return dayjs.unix(this.orderDetail.time).format('YYYY-MM-DD HH:mm:ss');
    },
  },
};
</script>
<style lang="scss" scoped>
.detail {
  .topBar {
    height: 1.33333rem;
    padding: 0 0.26667rem;
    color: #fff;
    box-sizing: border-box;
    border-bottom: 0.08rem solid #f1f2f9;
    i {
      font-size: 0.48rem;
      color: #000;
    }
    .amount {
      flex: 1;
      text-align: center;
      font-size: 0.45333rem;
      color: #000;
    }
  }
  .content {
    height: calc(100vh - 1.33333rem);
    .top {
      height: 3.2rem;
      font-size: 0.37333rem;
      border-bottom: 0.26667rem solid #f1f2f9;
      .money {
        color: #000;
        font-size: 0.75rem;
      }
      .time {
        color: gray;
        font-size: 0.3rem;
      }

      div {
        margin-top: 0.33333rem;
      }
      .open_code {
        span {
          background: linear-gradient(90deg, #9e38e7, #bc67f9);
          border-radius: 0.34667rem;
          font-weight: 700;
          color: #fff;
          padding: 0.12rem 0.26rem;
        }
      }
    }
    .detail {
      padding: 0.53333rem 0 0.53333rem 0.4rem;
      font-size: 0.37333rem;
      box-sizing: border-box;
      .detail_item {
        display: flex;
        align-items: center;
        height: 1.06667rem;
        border-bottom: 0.02667rem solid #f1f2f6;
        .left {
          min-width: 1.86667rem;
          text-align: right;
          color: #6d7683;
        }
        .right {
          flex: 1;
          min-width: 5.33333rem;
          margin-left: 0.4rem;
        }
        .copy {
          width: 1.33333rem;
          height: 0.66667rem;
          padding: 0;
          margin-right: 0.4rem;
          color: #bc67f9;
          border-radius: 0.10667rem;
          border: 0.02667rem solid #c0c2dd;
          background: #fff;
        }
      }
    }
  }
}
</style>
