<template>
  <div>
    <div class="top dflex-j-s">
      <div class="top-left dflex-f-j" @click="$emit('close')">
        <van-icon class="tablebet-play-icon" name="play" color="#58b7f6" />
        收起
      </div>
      <div class="top-select-play dlfex">
        <span :class="{ active: playActive == 0 }" @click="playActive = 0">热门玩法</span>
        <span :class="{ active: playActive == 1 }" @click="playActive = 1">数字玩法</span>
      </div>
      <div class="top-explain dlfex-c" @click="showDeskExplain = true">
        <van-icon class="icon_question" name="question" color="#8389a5" />
        桌投说明
      </div>
    </div>
    <div class="center" v-if="playActive == 0">
      <div v-for="(o, i) in hotPlayList" :key="i" :class="[o.types ? 'largespan' : 'smallspan']">
        <div @click="changeList(i)" :class="{ selected: hostSelectIndex.includes(i) }">
          <p class="p1">{{ o.txt }}</p>
          <p class="p2">
            <span v-if="!o.selfBetmoney">{{ o.ratio }}</span>
            <span v-else class="bluebg">{{ o.selfBetmoney }}</span>
          </p>
          <p class="p3 dflex-j-s">
            <span>
              <van-icon name="contact" :size="o.types ? 16 : 12" />
              {{ o.userBetPeople }}
            </span>
            <span>
              <van-icon name="gold-coin" :size="o.types ? 16 : 12" />
              {{ o.userBetMoney }}
            </span>
          </p>
        </div>
      </div>
    </div>
    <div class="center" v-if="playActive == 1">
      <div v-for="(o, i) in numberList" :key="i" :class="[o.types ? 'largespan' : 'smallspan']">
        <div @click="changeList(i, 1)" :class="{ selected: playSelectIndex.includes(i) }">
          <p class="p1">{{ o.txt }}</p>
          <p class="p2">
            <span v-if="!o.selfBetmoney">{{ o.ratio }}</span>
            <span v-else class="bluebg">{{ o.selfBetmoney }}</span>
          </p>
          <p class="p3 dflex-j-s">
            <span>
              <van-icon name="contact" />
              {{ o.userBetPeople }}
            </span>
            <span>
              <van-icon name="gold-coin" />
              {{ o.userBetMoney }}
            </span>
          </p>
        </div>
      </div>
    </div>

    <div class="bottom">
      <div class="moneylist dflex-j-s">
        <span class="select-money" @click="activeSelectMoney = i" :class="{ active: i == activeSelectMoney }" v-for="(i, index) in moneylist" :key="index"
          >¥
          {{ changeName(i) }}
        </span>
        <span class="select-money" @click="showMoneyListPop = true"><van-icon name="setting" /></span>
      </div>
      <div class="dflex-j-s" style="padding: 0 0.26667rem">
        <div class="betmessage">
          <span @click="showUserBetDetail()">
            已投 <i>{{ userBetList.length }}</i
            >单,共 <i>{{ sumOrderTotalMount }}</i
            >元 </span
          ><van-icon name="arrow" />
        </div>
        <van-button class="clean" size="normal" color="#ebecf5" type="default" @click="cleanEvent()">清空</van-button>
        <van-button class="confirm" size="normal" color="#58b7f6" type="default" @click="confirmWarge()">确认投注</van-button>
      </div>
    </div>
    <van-popup style="width: 100%" v-model="showDeskExplain">
      <explainVue @close="showDeskExplain = false" />
    </van-popup>
    <van-popup style="width: 100%" v-model="showMoneyListPop" position="right">
      <moneyListSetVue @close="showMoneyListPop = false" />
    </van-popup>
    <van-popup v-model="showFlowHistory" class="flowhistory">
      <betDetailVue :activeBetInfo="activeBetUserInfo" :key="showBetIndexNum" @close="showFlowHistory = false" />
    </van-popup>
  </div>
</template>
<script>
import { HOT_ODDS_STATIC, NUMBER_ODDS_STATIC } from '@/utils';
import explainVue from './tableBet_explain.vue';
import betDetailVue from './betdetail.vue';
import { mapState } from 'vuex';
import { Toast } from 'vant';
import moneyListSetVue from './moneyListSet.vue';
export default {
  props: {
    audioSwitch: {
      type: Boolean,
      default: true,
    },
    OrderStatic: {
      type: Array,
      default: () => {
        return [];
      },
    },
    selfOrderList: {
      type: Array,
      default: () => {
        return [];
      },
    },
    gameStatus: {
      type: [String, Number],
    },
    bet_spec: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      playActive: 0,
      showBetIndexNum: 0,
      betContentValue: '',
      hostSelectIndex: [],
      playSelectIndex: [],
      activeBetUserInfo: {},
      showFlowHistory: false,
      showMoneyListPop: false,
      showDeskExplain: false,
      activeSelectMoney: 5,
      moneylist: [],
      userBetList: [],
      hotPlayList: HOT_ODDS_STATIC.map(item => ({
        ...item,
        userBetPeople: 0,
        selfBetmoney: 0,
        userBetMoney: 0,
        checked: false,
        // 若还需状态继续加字段
      })),
      numberList: NUMBER_ODDS_STATIC.map(item => ({
        ...item,
        userBetPeople: 0,
        selfBetmoney: 0,
        userBetMoney: 0,
        checked: false,
        // 如果还需要状态继续往这里加
      })),
    };
  },
  computed: {
    ...mapState(['betStatus', 'setChipAmountlistInfo', 'userInfo']),
    sumOrderTotalMount() {
      return this.userBetList.reduce(
        (sum, item) => sum + parseInt(item.money || 0), // 把 money 转数字累加
        0,
      );
    },
  },
  watch: {
    betStatus(val) {
      if (val) {
        this.betContentValue = '';
        this.hotPlayList = this.hotPlayList.map(e => ({
          ...e,
          selfBetmoney: 0,
        }));
      }
    },
    selfOrderList: {
      handler(newVal) {
        if (newVal.length > 0) {
          console.log('监听到我的订单');
          const list = JSON.parse(JSON.stringify(newVal));
          this.userBetList = list;
          this.playSelectIndex = [];
          this.hostSelectIndex = [];
        } else {
          this.userBetList = [];
          this.hostSelectIndex = [];
        }
      },
      immediate: true,
      deep: true,
    },
    OrderStatic: {
      handler(newVal) {
        if (newVal.length > 0) {
          const list = JSON.parse(JSON.stringify(newVal));

          this.hotPlayList.forEach(element => {
            list.forEach(item => {
              if (item.label === element.txt) {
                element.userBetMoney = parseInt(item.userBetMoney);
                element.userBetPeople = parseInt(item.userBetPeople);
              }
            });
          });
        }
      },
      immediate: true,
      deep: true,
    },
    gameStatus: {
      handler(newVal) {
        if (newVal === 0) {
          console.log('重置游戏状态');
          this.hostSelectIndex = [];
          this.userBetList = [];
          this.hotPlayList = this.hotPlayList.map(e => ({
            ...e,
            userBetPeople: 0,
            selfBetmoney: 0,
            userBetMoney: 0,
            checked: false,
          }));
        }
      },
      deep: true,
    },
    setChipAmountlistInfo: {
      immediate: true,
      handler(val) {
        this.moneylist = JSON.parse(JSON.stringify(val)).hasSet;
      },
    },
  },
  mounted() {
    console.log('优先执行');
    //处理numberList,将bet_spec中的value替换到numberList中的ratio
    for(let item of this.numberList){
      if(this.bet_spec[item.txt]){
        item.ratio = '1:'+this.bet_spec[item.txt]
      }
    }
    //处理hotPlayList,将bet_spec中的value替换到hotPlayList中的ratio
    for(let item of this.hotPlayList){
      if(this.bet_spec[item.txt]){
        item.ratio = '1:'+this.bet_spec[item.txt]
      }
    }
    // console.log(this.bet_spec,'bet_specbet_specbet_specbet_spec')
    // console.log(this.numberList,'numberListnumberListnumberListnumberList')
    // console.log(this.hotPlayList,'hotPlayListhotPlayListhotPlayListhotPlayList')

  },
  methods: {
    changeList(index, isNew) {
      const listKey = isNew ? 'numberList' : 'hotPlayList';
      const selectKey = isNew ? 'playSelectIndex' : 'hostSelectIndex';
      const target = this[listKey][index];
      const selectArr = this[selectKey];

      target.selfBetmoney += this.activeSelectMoney;
      if (!selectArr.includes(index)) selectArr.push(index);
      target.checked = true;
      if (this.audioSwitch) this.$audio.play('wargeBg');
      this.betContentValue = this[listKey]
        .filter(i => i.checked)
        .map(e => `${e.txt}:${e.selfBetmoney}`)
        .join('|');
    },
    cleanEvent() {
      console.log('清空列表');
      this.betContentValue = '';
      if (this.playActive === 0) {
        this.hostSelectIndex = [];
        return (this.hotPlayList = this.hotPlayList.map(e => ({
          ...e,
          selfBetmoney: 0,
          checked: false,
        })));
      }

      this.playSelectIndex = [];
      this.numberList = this.numberList.map(e => ({
        ...e,
        selfBetmoney: 0,
        checked: false,
      }));
    },

    showUserBetDetail() {
      if (!this.userBetList.length) return;
      this.showBetIndexNum += 1;
      this.activeBetUserInfo = {
        username: this.userInfo.username,
        list: this.userBetList.map(e => ({
          ...e,
          value: e.money,
        })),
      };
      console.log('this.activeBetUserInfo', this.activeBetUserInfo);

      this.showFlowHistory = true;
    },
    appendEvent(txt) {
      const pre = this.betContentValue ? `${this.betContentValue}|` : '';
      this.betContentValue = `${pre}${txt}`;
    },
    changeName(price) {
      if (price === '梭哈') return '梭哈';
      return price >= 1000 ? price / 1000 + 'k' : price;
    },
    confirmWarge() {
      if (!this.betContentValue) return Toast('请选择注数');
      // const obj = { content: this.betContentValue, gameRoomId: '3', betMode: '3' };
      this.$emit('betEvent', { content: this.betContentValue, betType: 3 });
    },
  },
  components: {
    explainVue,
    moneyListSetVue,
    betDetailVue,
  },
};
</script>
<style lang="scss" scoped>
.top {
  padding: 0 0.26667rem;
  width: 100%;
  height: 1.2rem;
  box-sizing: border-box;
  .top-left {
    color: #58b7f6;
    font-size: 0.42667rem;
    .tablebet-play-icon {
      transform: rotate(90deg);
      margin-right: 4px;
    }
  }
  .top-select-play {
    font-size: 0.32rem;
    color: #a2a6ba;
    margin: 0.13333rem 0;
    height: 0.93333rem;
    background: #f3f3f6;
    box-shadow: inset 0.05333rem 0.05333rem 0.10667rem #e1e2ea;
    border-radius: 0.08rem;
    span {
      width: 1.92rem;
      height: 0.8rem;
      margin-top: 0.08rem;
      margin-left: 0.08rem;
      display: inline-block;
      line-height: 0.8rem;
      text-align: center;
    }
    .active {
      box-shadow: 0.05333rem 0.05333rem 0.10667rem #dadbe3;
      color: #469afe;
      background: linear-gradient(180deg, #fff, #f1f2f6);
    }
  }
  .top-explain {
    color: #333;
    i {
      font-size: 0.48rem;
      color: #8389a5;
    }
  }
}

.center {
  height: 9rem;
  overflow-y: auto;
  background: #ebecf5;
  padding-bottom: 0.13333rem;
  text-align: center;
  font-size: 0.26667rem;
  box-sizing: border-box;
  .largespan {
    width: 4.66667rem;
    height: 2rem;
    display: inline-block;
    margin-left: 0.13333rem;
    margin-top: 0.13333rem;
    border: 0.02667rem solid #fff;
    background: linear-gradient(180deg, #fefefe, #e8e9f0);
    box-shadow: 0 0.02667rem 0.05333rem 0 rgba(162, 166, 186, 0.5);
    border-radius: 0.13333rem;
    .p1 {
      margin-top: 0.32rem;
      height: 0.53333rem;
      font-weight: 600;
      font-size: 0.4rem;
    }
    .p3 {
      padding: 0 0.13333rem;
      color: #6d7683;
    }
  }
  .smallspan {
    width: 2.26667rem;
    height: 1.86667rem;
    display: inline-block;
    margin-left: 0.13333rem;
    margin-top: 0.13333rem;
    border: 0.02667rem solid #fff;
    background: linear-gradient(180deg, #fefefe, #e8e9f0);
    box-shadow: 0 0.02667rem 0.05333rem 0 rgba(162, 166, 186, 0.5);
    border-radius: 0.08rem;
    .p1 {
      font-weight: 600;
      font-size: 0.34667rem;
      // padding-top: 0.32rem;
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    .p2 {
      line-height: 0.53333rem;
      height: 0.53333rem;
    }
    .p3 {
      padding: 0 0.05333rem;
      color: #6d7683;
    }
  }
  .selected {
    border: 0.02667rem solid #58b7f6;
    border-radius: 0.13333rem;
    background: #fff;
    height: 101%;
  }
  .bluebg {
    background: #469afe;
    color: #fff;
    border-radius: 0.08rem;
    padding: 0 0.13333rem;
  }
}
.bottom {
  width: 100%;
  height: 2.66667rem;
  background: #fff;
  box-shadow: 0 0 0.4rem 0 rgba(97, 108, 144, 0.3);
  overflow-x: hidden;
  position: fixed;
  left: 0;
  bottom: 0;
  .moneylist {
    height: 1.2rem;
    padding: 0 0.26667rem;
    .select-money {
      width: 1.28rem;
      height: 0.8rem;
      line-height: 0.8rem;
      color: #fff;
      text-align: center;
      color: #68a6f7;
      border: 0.01333rem solid #c0c2dd;
      border-radius: 0.08rem;
    }
    .active {
      background: #58b7f6;
      border: none;
      color: #fff;
    }
    .select-money:last-child {
      width: 0.98667rem;
      height: 0.8rem;
      line-height: 0.8rem;
      text-align: center;
      color: #8389a5;
    }
  }
  .betmessage {
    border-radius: 0.08rem;
    width: 5.33333rem;
    line-height: 1.06667rem;
    padding: 0 0.13333rem;
    height: 1.06667rem;
    border: 0.01333rem solid #c0c2dd;
    background: #ebecf5;
    i {
      font-style: normal;
      color: #fe6464;
    }
  }
  .clean {
    width: 1.46667rem;
    padding: 0 0;
    border: 0.01333rem solid #c0c2dd !important;
    border-radius: 0.13333rem;
    background: #ebecf5;
    color: #323233 !important;
  }
  .confirm {
    border-radius: 0.13333rem;
    // line-height: .8rem;
    background: #58b7f6;
    // color: #fff;
  }
}
.flowhistory {
  width: 7.46667rem;
  background: #fff;
  border-radius: 0.24rem;
}
</style>
