<template>
  <div class="keepbet-detail">
    <div class="title">
      <van-nav-bar style="width: 100%; background: #fff" title="追号详情" left-arrow right-text="" @click-left="back()" />
    </div>
    <div class="line"></div>
    <div class="RunNumberDetail">
      <div class="detail_item"><span class="tittle">订单编号</span><span class="right">4073</span></div>
      <div class="detail_item"><span class="tittle">彩种</span><span class="right">加拿大28</span></div>
      <div class="detail_item"><span class="tittle">玩法</span><span class="right">加拿大28&gt;信用&gt;趣味&gt;趣味</span></div>
      <div class="detail_item"><span class="tittle">起始期号</span><span class="right">3361694期</span></div>
      <div class="detail_item"><span class="tittle">中奖终止</span><span class="right">是</span></div>
      <div class="detail_item"><span class="tittle">追注期数</span><span class="right">2期</span></div>
      <div class="detail_item"><span class="tittle">总金额</span><span class="right">20.00元</span></div>
      <div class="detail_item"><span class="tittle">剩余期数</span><span class="right">0期</span></div>
      <div class="detail_item"><span class="tittle">完成金额</span><span class="right">0.00元</span></div>
      <div class="detail_item"><span class="tittle">取消期数</span><span class="right">2期</span></div>
      <div class="detail_item"><span class="tittle">取消金额</span><span class="right">20.00元</span></div>
      <div class="detail_item"><span class="tittle">注单状态</span><span class="right">取消</span></div>
    </div>
    <div class="bottom dflex-j-s">
      <div class="numbox">
        <span class="numbox_Text">对子</span>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
};
</script>
<style lang="scss" scoped>
.keepbet-detail {
  .title {
    .line {
      height: 0.26667rem;
      background-color: #f3f3f6;
    }
  }
  .RunNumberDetail {
    background-color: #fff;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    .detail_item {
      height: 1.06667rem;
      border-bottom: 0.02667rem solid #e1e1e1;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      .tittle {
        width: 1.33333rem;
        font-size: 0.32rem;
        font-family: PingFang SC;
        font-weight: 500;
        color: #7e88ad;
        text-align: right;
      }
      .right {
        margin-left: 0.53333rem;
        font-size: 0.32rem;
        font-family: DIN;
        font-weight: 500;
        color: #424653;
      }
    }
  }
  .bottom {
    background-color: #fff;
    height: 2.69333rem;
    margin-bottom: 1.06667rem;
    .numbox {
      width: 9.2rem;
      height: 2.69333rem;
      box-shadow: 0.02667rem 0.02667rem 0.05333rem 0 #e3e5ec;
      border-radius: 0.21333rem;
      background: #f3f3f6;
      padding-left: 0.37333rem;
      padding-top: 0.45333rem;
      .numbox_Text {
        font-size: 0.32rem;
        font-family: DIN;
        font-weight: 500;
        color: #424653;
      }
    }
  }
}
</style>
