<template>
  <div class="moreSelect">
    <van-swipe class="more-swipe" ref="morewiper" :autoplay="0" indicator-color="red">
      <van-swipe-item class="more-swipe-list dflex-f-w" style="width: 390px" v-for="(i, index) in bottomList" :key="index">
        <div v-for="(o, s) in i.swiperList" :key="s" @click="goPath(o)" class="more-div">
          <p>
            <img :src="o.icon" alt="" class="appImg" />
          </p>
          <p class="p2">{{ o.name }}</p>
        </div>
      </van-swipe-item>
    </van-swipe>
  </div>
</template>
<script>
export default {
  props: {
    gameId: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      bottomList: [
        {
          swiperList: [
            {
              icon: '/static/img/game28/kefu.png',
              name: '客服',
              link: '',
            },
            {
              icon: '/static/img/game28/rechart.png',
              name: '充值',
              link: '/recharge',
            },
            {
              icon: '/static/img/game28/withraw.png',
              name: '提现',
              link: '/withdrawal',
            },
            {
              icon: '/static/img/game28/kaijiang.png',
              name: '开奖走势',
              link: '/LotteryTrend',
            },

            {
              icon: '/static/img/game28/follow.png',
              name: '发起追号',
              link: '',
              type: 'showCreditBet',
            },
            {
              icon: '/static/img/game28/followlist.png',
              name: '追号记录',
              link: `/keepBetRecord/${this.gameId}`,
            },
            {
              icon: '/static/img/game28/Rule.png',
              name: '玩法规则',
              link: '',
              type: 'showRules',
            },
            {
              icon: '/static/img/game28/luzi.png',
              name: '路子图',
              link: '',
              type: 'showTrendMap',
            },
          ],
        },
      ],
    };
  },
  methods: {
    goPath(item) {
      if (item.link) {
        return this.$router.push(item.link);
      }
      if (item.type) {
        this.$emit('showEvent', item.type);
        return;
      }
      console.log('跳转');
    },
  },
};
</script>
<style lang="scss" scoped>
.moreSelect {
  padding-top: 0.4rem;
  background: #fff;
  .more-swipe {
    width: 10rem;
  }
  .more-div {
    width: 25%;
    margin: 0.16rem 0;
    display: inline-block;
    text-align: center;
    font-size: 0.32rem;
    color: #333;
    img {
      width: 0.93333rem;
      height: 0.93333rem;
    }
  }
}
</style>
