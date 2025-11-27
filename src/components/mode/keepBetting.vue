<template>
  <div class="keeptBet">
    <div class="top dflex-j-s">
      <div class="top-left dflex-f-j" @click="$emit('close')">
        <van-icon class="keep-bet-icon" name="play" color="#58b7f6" />
        收起
      </div>
      <div class="title dlfex">追号</div>
      <div></div>
    </div>
    <div class="content">
      <div class="cont_top" style="display: block">
        <div class="start_on dflex-j-s">
          <span>起始期号</span><span class="currentIssue"><i>当前期</i></span
          ><span>
            {{ currentIusuNumber }}
            <van-icon class="showMore-icon" name="play" size="16" color="gray" />
          </span>
        </div>
        <div class="period_num">
          <div class="dflex-j-s" style="height: 1.4rem">
            <span>追号期数</span>
            <van-stepper class="dlfex-c" @change="keepBetNumberChange" max="300" v-model="keepBetNumber" input-width="40px" button-size="32px" />
          </div>
          <div class="select_period dflex-j-e">
            <span @click="changeIssUseList(i)" v-for="(i, index) in issueNumberList" :key="index" :class="{ active: i == activeIssueNumber }"> {{ i }}期 </span>
          </div>
        </div>
        <div class="after_type dflex-j-s">
          <span>追号类型</span>
          <div class="type_right"><span @click="keepBetTypeChange()" :class="{ active: keepBetType == '0' }">平倍追号</span><span @click="keepBetTypeChange(1)" :class="{ active: keepBetType == '1' }">翻倍追号</span></div>
        </div>
        <div class="start_bet dflex-j-s">
          <span>起始倍数</span>
          <div class="van-stepper">
            <van-stepper @change="muliperChange" max="1000000" v-model="keepBetMuliper" input-width="40px" button-size="32px" />
          </div>
        </div>
        <!---->
        <div class="checkbox dlfex-c">
          <img v-show="!isSelect" @click="isSelect = true" src="/static/img/game28/not-checked.png" alt="" />
          <img v-show="isSelect" @click="isSelect = !isSelect" src="/static/img/game28/checked.png" alt="" />
          中奖即停
        </div>
      </div>
      <div class="after_detail">
        <div class="detail_title" @click="showKeepBetDetail = !showKeepBetDetail">
          追号详情
          <van-icon class="bet-detail-icon" name="play" color="#58b7f6" />
        </div>
        <div class="detail_column dflex-j-s" v-show="showKeepBetDetail"><span style="width: 18%">期数</span><span style="width: 35%">期号</span><span style="width: 18%">倍数</span><span style="width: 29%">投注金额（元）</span></div>
        <div class="detail_content" v-show="showKeepBetDetail">
          <div class="content_item dflex-j-s" v-for="(i, index) in betInfoList" :key="index">
            <span style="width: 18%">{{ i.numcode }}</span>
            <span style="width: 35%">{{ i.issue }}</span>
            <span style="width: 18%" class="number"> {{ i.multiple }} </span>
            <span style="width: 29%">{{ i.money }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="flooter dflex-j-s">
      <div>
        <p>
          共 <i>{{ betInfoList.length }}</i
          >单， 合计 <i>{{ totalMoney }}</i
          >元
        </p>
        <p>
          余额: <i>{{ this.userInfo.balance }}</i>
        </p>
      </div>
      <div class="btn"><button @click="showKeepBetconfirm = true">追号确认</button></div>
    </div>
    <van-popup v-model="showKeepBetconfirm" class="keepBetConfirm">
      <keepBetConfirmPopVue @close="showKeepBetconfirm = false" @confirm="confirmBetEvent" :orderList="orderList" :betInfoList="betInfoList" :currentIusuNumber="currentIusuNumber" />
    </van-popup>
  </div>
</template>
<script>
import keepBetConfirmPopVue from './keepBetConfirmPop.vue';
import { mapState } from 'vuex';
export default {
  props: {
    currentIusuNumber: {
      type: [String, Number],
      default: '',
    },
    gameId: {
      type: String,
    },
    orderList: {
      type: Array,
      required: true,
    },
  },

  data() {
    return {
      issueNumberList: [5, 10, 15, 20],
      isSelect: false,
      activeIssueNumber: 5,
      keepBetNumber: 5,
      keepBetMuliper: 1,
      showKeepBetDetail: true,
      keepBetType: '0',
      betInfoList: [],
      showKeepBetconfirm: false,
    };
  },
  created() {
    this.setList(this.activeIssueNumber);
  },
  computed: {
    ...mapState(['userInfo']),
    totalMoney() {
      return this.betInfoList.reduce((s, v) => s + (Number(v.money) || 0), 0);
    },
    firstBetMoney() {
      return this.orderList.reduce((s, v) => s + (Number(v.count) || 0), 0);
    },
  },
  methods: {
    changeIssUseList(i) {
      if (i == this.activeIssueNumber) return;
      this.activeIssueNumber = i;
      this.keepBetNumber = i;
      this.setList(i);
    },
    keepBetNumberChange() {
      this.setList(this.keepBetNumber);
    },
    setList(n) {
      if (n === this.betInfoList.length) return this.muliperChange();

      let base = this.keepBetMuliper;
      let IusuNumber = this.currentIusuNumber;
      this.betInfoList = Array.from({ length: n }, (_, idx) => {
        if (idx !== 0 && this.keepBetType === 1) base *= 2;
        if (idx !== 0) IusuNumber += 1;
        return {
          numcode: `第${idx + 1}期`,
          issue: IusuNumber,
          multiple: base,
          money: this.keepBetMuliper * this.firstBetMoney,
        };
      });
    },
    muliperChange() {
      let base = this.keepBetMuliper;
      this.betInfoList = this.betInfoList.map((e, idx) => {
        if (idx !== 0 && this.keepBetType === 1) base *= 2; // 累乘
        return {
          ...e,
          multiple: base,
          money: base * this.firstBetMoney,
        };
      });
    },
    keepBetTypeChange(type = 0) {
      this.keepBetType = type;
      this.muliperChange();
    },
    confirmBetEvent() {
      const content = this.orderList.map(e => `${e.value}:${e.count}`).join('|'); // 结果： 1:20|2:20|3:20
      console.log('content', content);
      const data = {
        type: 'sayBatch',
        issue: this.betInfoList,
        betType: 2,
        game_id: this.gameId,
        client_name: this.userInfo.username,
        api_token: this.userInfo.api_token,
        win_stop: this.isSelect ? 1 : 0,
        content,
      };
      this.$store.dispatch('sendSocketMessage', data);
    },
  },
  components: {
    keepBetConfirmPopVue,
  },
};
</script>
<style lang="scss" scoped>
.top {
  padding: 0 1.58rem 0 0.26667rem;
  width: 100%;
  height: 1.2rem;
  box-sizing: border-box;
  .top-left {
    color: #58b7f6;
    font-size: 0.42667rem;
    .keep-bet-icon {
      transform: rotate(90deg);
      margin-right: 4px;
    }
  }
  .title {
    color: #333;
    font-size: 0.42667rem;
  }
}
.keeptBet .content {
  max-height: 11.86667rem;
  overflow-y: auto;
  .cont_top {
    padding: 0 0.4rem;
    border-bottom: 0.26667rem solid #f1f2f9;
    border-top: 0.01333rem solid #e1e1e1;
    .start_on {
      height: 1.333rem;
      font-size: 0.37333rem;
      .currentIssue {
        flex: 1;
        margin-right: 0.26667rem;
        text-align: end;
        i {
          font-size: 0.26667rem;
          color: #68a6f7;
          padding: 0.08rem 0.13333rem;
          border-radius: 0.08rem;
          border: 0.01333rem solid #68a6f7;
          background-color: #eaf3ff;
          font-style: normal;
        }
      }
      .showMore-icon {
        transform: rotate(270deg);
      }
    }
    .period_num {
      width: 100%;
      height: 2.4rem;
      .select_period {
        span {
          width: 1.33333rem;
          height: 0.66667rem;
          margin-left: 0.13333rem;
          text-align: center;
          line-height: 0.66667rem;
          border: 0.02667rem solid #c0c2dd;
          border-radius: 0.10667rem;
          font-size: 0.37333rem;
          color: #6d7683;
        }
        .active {
          order: none;
          background: #58b7f6;
          color: #fff;
        }
      }
      div {
        height: 1.2rem;
      }
    }
    .after_type {
      width: 100%;
      .type_right {
        span {
          padding: 0.08rem 0.16rem;
          margin-left: 0.13333rem;
          text-align: center;
          line-height: 0.66667rem;
          border: 0.02667rem solid #c0c2dd;
          border-radius: 0.10667rem;
          font-size: 0.37333rem;
          color: #6d7683;
        }
        .active {
          border: none;
          background: #58b7f6;
          color: #fff;
        }
      }
    }
    .checkbox img {
      width: 0.6rem;
      height: 0.6rem;
    }
  }
  .cont_top > div {
    border-bottom: 0.02667rem solid #e1e1e1;
    height: 1.2rem;
  }
  .after_detail {
    padding: 0 0.4rem;
    box-sizing: border-box;
    .detail_title {
      height: 1.2rem;
      line-height: 1.2rem;
      font-size: 0.37333rem;
      margin-right: 0.26667rem;
      color: #68a6f7;
      text-align: center;
    }
    .detail_column {
      height: 0.93333rem;
      border-radius: 0.13333rem;
      background: #f1f2f9;
      span {
        text-align: center;
      }
    }
    .detail_content {
      .content_item {
        height: 1.2rem;
        border-bottom: 0.02667rem solid #eee;
        span {
          text-align: center;
        }
      }
    }
  }
}
.keeptBet .flooter {
  width: 100%;
  height: 1.89333rem;
  padding: 0.4rem;
  background: #f1f2f9;
  box-sizing: border-box;
  div p i {
    color: #e57461;
    font-style: normal;
  }
  .btn {
    button {
      width: 2.66667rem;
      height: 1.2rem;
      border: none;
      border-radius: 0.26667rem;
      color: #fff;
      background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
      background: linear-gradient(90deg, #01d1ff, #0aabff);
      font-size: 0.37333rem;
    }
  }
}
.keepBetConfirm {
  width: 7.46667rem;
  max-height: 12.73333rem;
  border-radius: 0.21333rem;
  background-color: #fff;
}
</style>
