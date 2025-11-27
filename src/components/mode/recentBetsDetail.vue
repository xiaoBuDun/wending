<template>
  <div class="detail bg-c-fff">
    <div class="topBar dflex-j-s">
      <i class="van-icon van-icon-arrow-left" @click="$emit('close')"></i>
      <div class="amount">注单详情</div>
    </div>
    <div class="content">
      <div class="top dlfex-j-c dflex-f-c">
        <div>加拿大28&gt;{{ gameDetail.betTypeName }}&gt;{{ gameDetail.betGameType }}</div>
        <div>第 {{ gameDetail.number }} 期</div>
        <div class="open_code dflex-s-b">
          <i v-for="(i, index) in gameDetail.numberList" :key="index">{{ i }}</i>
        </div>
      </div>
      <div class="detail">
        <div class="detail_item">
          <span class="left">注单号：</span><span class="right">{{ gameDetail.id }}</span
          ><button id="copy" class="copy dlfex-j-c" :data-clipboard-text="gameDetail.id" @click="copyEvent">复制</button>
        </div>
        <div class="detail_item">
          <span class="left">投注时间：</span><span class="right">{{ getBetTime() }}</span>
        </div>
        <div class="detail_item">
          <span class="left">是否追号：</span><span class="right">{{ gameDetail.is_zh ? '是' : '否' }}</span>
        </div>
        <div class="detail_item">
          <span class="left">玩法：</span><span class="right">{{ gameDetail.betGameType }}</span>
        </div>
        <div class="detail_item">
          <span class="left">投注内容：</span><span class="right">{{ gameDetail.tema_bet }}</span>
        </div>
        <div class="detail_item"><span class="left">注数：</span><span class="right">1</span></div>
        <div class="detail_item">
          <span class="left">倍数：</span><span class="right">{{ gameDetail.bet_span || 1 }}</span>
        </div>
        <!---->
        <div class="detail_item">
          <span class="left">投注金额：</span><span class="right">{{ gameDetail.del_points }} </span>
        </div>
        <!---->
        <div class="detail_item">
          <span class="left">中奖金额：</span><span class="right">{{ gameDetail.add_points }}</span>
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
    gameDetail: {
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
      return dayjs.unix(this.gameDetail.time).format('YYYY-MM-DD HH:mm:ss');
    },
  },
};
</script>
<style lang="scss" scoped>
.detail {
  .topBar {
    height: 1.33333rem;
    padding: 0 0.26667rem;
    background: linear-gradient(90deg, #01d1ff, #0aabff);
    color: #fff;
    box-sizing: border-box;
    i {
      font-size: 0.48rem;
      color: #fff;
    }
    .amount {
      flex: 1;
      text-align: center;
      font-size: 0.45333rem;
    }
  }
  .content {
    height: calc(100vh - 1.33333rem);
    .top {
      height: 3.2rem;
      font-size: 0.37333rem;
      border-bottom: 0.26667rem solid #f1f2f9;
      div {
        margin-top: 0.13333rem;
      }
      .open_code {
        i {
          width: 0.64rem;
          height: 0.64rem;
          line-height: 0.64rem;
          margin: 0.05333rem;
          text-align: center;
          border-radius: 0.32rem;
          color: #fff;
          background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
          background: linear-gradient(90deg, #01d1ff, #0aabff);
          font-style: normal;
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
          color: #08b7ff;
          border-radius: 0.10667rem;
          border: 0.02667rem solid #c0c2dd;
          background: #fff;
        }
      }
    }
  }
}
</style>
