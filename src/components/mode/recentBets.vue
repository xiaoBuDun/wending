<template>
  <div class="buycar">
    <div class="top dflex-j-s">
      <div class="top-left dflex-f-j" @click="$emit('close')">
        <van-icon class="tablebet-play-icon" name="play" color="#58b7f6" />
        收起
      </div>
      <div class="title dlfex">近期投注</div>
      <div class="refresh" @click="refresh()">
        <img src="/static/img/game28/refresh.png" alt="" class="refresh_img" />
        刷新
      </div>
    </div>

    <div v-if="orderList.length" class="content">
      <div class="cont_item" :class="{ 'active-order': !i.caiji_number }" v-for="(i, index) in orderList" :key="index">
        <div class="dflex-j-s cont_item-top">
          <span class="title">{{ currentGameInfo.game_name }}</span>
          <span>{{ i.number }}期</span>
        </div>
        <div class="game-title">{{ i.betTypeName }}-{{ i.betGameType }}-{{ i.tema_bet }}</div>
        <div class="cont_item-info">
          <span class="bet-money"
            >投注金额：<span class="red">{{ i.del_points }}</span></span
          >
          <span class="win-money" v-if="i.caiji_number && i.add_points > 0"
            >中奖金额：<span class="red">{{ i.add_points }}</span></span
          >
          <span class="lose" v-else-if="i.caiji_number && i.add_points <= 0">未中奖</span>
          <span class="lose red" v-else>未结算</span>
          <span class="detali-btn" v-if="i.zj_result == 0 && !i.caiji_number" @click="cancelBet(i.id)">撤销</span>
          <span class="detali-btn" v-else @click="goDetail(i)">详情</span>
        </div>
      </div>
    </div>
    <emptyVue v-else />
    <van-popup style="width: 100%; height: 100%" position="right" v-model="showDetailPop">
      <betDetailVue @close="showDetailPop = false" :gameDetail="gameDetail" />
    </van-popup>
  </div>
</template>
<script>
import { mapState } from 'vuex';
import { Dialog } from 'vant';
import emptyVue from './empty.vue';
import betDetailVue from './recentBetsDetail.vue';
export default {
  props: {
    showRecentBetnNum: {
      type: Number,
      default: 0,
    },
    typeList: {
      type: Object,
    },
  },
  components: {
    emptyVue,
    betDetailVue,
  },
  data() {
    return {
      orderList: [],
      companyTitle: '问鼎娱乐',
      showDetailPop: false,
      typeName: {
        lh: '龙虎',
        qw: '趣味',
        hz: '和值',
        lm: '大小单双',
      },
      gameDetail: {},
    };
  },
  watch: {
    showRecentBetnNum: {
      handler(newVal) {
        console.log('typeList', this.typeList);

        if (newVal > 0) {
          this.gameDetail = {};
        }
      },
      immediate: true,
      deep: true,
    },
  },
  computed: {
    ...mapState(['userInfo', 'currentGameInfo']),
  },
  mounted() {
    this.getList();
  },
  methods: {
    getList() {
      this.$apiFun.post('/api/mytzlist', { game_id: this.currentGameInfo.game_id }).then(res => {
        if (res.code == 200) {
          console.log(res.data, '近期投注列表');
          this.orderList = res.data.data.map(e => ({
            ...e,
            numberList: e.caiji_number ? e.caiji_number.number.split(',') : [],
            tema_bet: e.jincai.replace(/:.*/, ''),
            betTypeName: e.betType == '3' ? '桌投' : e.betType == 4 ? '快速投注' : '信用投注',
            betGameType: this.isNumberLike(e) ? '和值' : this.tranfName(e),
          }));
          console.log('this.orderList', this.orderList);
        }
      });
    },
    refresh() {
      this.showLoading();
      this.orderList = [];
      this.getList();
    },
    isNumberLike(pp) {
      console.log('pp', pp);
      const content = pp.jincai.replace(/:.*/, '');
      const isNum = Number(content.replace(/['"]/g, ''));
      if (!isNaN(isNum)) return true;
      return false;
    },
    tranfName(raw) {
      const content = raw.jincai.replace(/:.*/, '');
      let key = '';
      Object.entries(this.typeList).forEach(([listKey, codeArr]) => {
        codeArr.forEach(item => {
          if (item.label == content) {
            key = this.typeName[listKey];
          }
        });
      });
      return key;
    },
    goDetail(raw) {
      this.gameDetail = raw;
      this.showDetailPop = true;
    },
    showLoading() {
      this.$toast.loading({
        message: '加载中...',
        forbidClick: true,
      });
    },
    cancelBet(id) {
      let order_id = [id];
      Dialog.confirm({
        title: `${this.companyTitle}提示`,
        message: '是否确定撤销订单？',
      })
        .then(() => {
          this.$toast.loading({
            message: '撤销中...',
            forbidClick: true,
          });
          this.$apiFun.post('/api/game/jnd28/order/cancel', { order_id }).then(res => {
            if (res.code === 200) {
              const index = this.orderList.findIndex(e => (e.id = id));
              this.$store.commit('SET_CANCEL_ORDER', this.orderList[index]);
              setTimeout(() => {
                this.orderList.splice(index, 1);
                this.$toast.clear();
                this.$toast.success('撤销成功');
              }, 300);
              return;
            }
            this.$toast.fail('撤销失败');
          });
        })
        .catch(() => {
          // on cancel
        });

      // setTimeout(() => {
      //   this.$toast('取消投注失败，请联系管理员');
      // }, 3000);
    },
  },
};
</script>
<style lang="scss" scoped>
.buycar {
  height: 100%;
}
.top {
  padding: 0 0.28rem 0 0.26667rem;
  width: 100%;
  height: 1.2rem;
  box-sizing: border-box;
  border-bottom: 0.02667rem solid #e1e1e1;

  .top-left {
    color: #58b7f6;
    font-size: 0.42667rem;
    .tablebet-play-icon {
      transform: rotate(90deg);
      margin-right: 4px;
    }
  }
  .title {
    color: #333;
    font-size: 0.42667rem;
  }
  .refresh {
    font-size: 0.37333rem;
    color: #68a6f7;
    .refresh_img {
      width: 0.32rem;
      height: 0.32rem;
    }
  }
}
.content {
  padding-left: 0.26667rem;
  padding-right: 0.26667rem;
  height: 11.13333rem;
  overflow-y: scroll;
  .cont_item {
    width: 100%;
    min-height: 2.53333rem;
    color: #333;
    background-color: #f1f2f9;
    margin-top: 0.26667rem;
    border-radius: 0.13333rem;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    .cont_item-top {
      padding-top: 0.4rem;
      padding-bottom: 0.2rem;
      .title {
        color: #000;
        font-weight: bold;
        font-size: 0.4rem;
      }
    }
    .game-title {
      border-bottom: 1px solid #ccccca;
      width: 100%;
      padding-bottom: 0.4rem;
    }
    .cont_item-info {
      height: 1.2rem;
      line-height: 1.2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .bet-money {
        width: 3.7rem;
      }
      .win-money {
        font-weight: bold;
        color: #000;
      }
      .lose {
        display: block;
        width: 100px;
        text-align: right;
        color: #6d7683;
      }

      .red {
        color: red;
      }
      .detali-btn {
        display: block;
        width: 60px;
        height: 24px;
        background: #fff;
        text-align: center;
        line-height: 24px;
        border-radius: 4px;
        color: #000;
        font-weight: bold;
      }
    }
  }
  .active-order {
    background-color: #eaf3ff !important;
  }
}
</style>
