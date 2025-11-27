<template>
  <div class="creditwrap">
    <div class="top dflex-j-s">
      <div class="top-left dflex-f-j" @click="$emit('close')">
        <van-icon class="tablebet-play-icon" name="play" color="#58b7f6" />
        收起
      </div>
      <div class="title dlfex">信用投注</div>
      <div></div>
    </div>
    <div class="center dflex-f-j">
      <div class="left">
        <div class="list" :class="{ active: activeType == 'lh' }" @click="changeList('lh')"><span>龙虎</span></div>
        <div class="list" :class="{ active: activeType == 'qw' }" @click="changeList('qw')"><span>趣味</span></div>
        <div class="list" :class="{ active: activeType == 'hz' }" @click="changeList('hz')"><span>和值</span></div>
        <div class="list" :class="{ active: activeType == 'lm' }" @click="changeList('lm')"><span>两面</span></div>
      </div>
      <div class="right">
        <div class="game-top dflex-s-b">
          <div class="game-top-left dflex-f-j" @click="showRulePop = true">
            玩法说明
            <van-icon class="icon_question" name="question" color="#8389a5" />
          </div>
          <div class="game-top-left">
            <span @click="changeAnalysis(1)" :class="{ disabled2: allDisabled, active: analysisArr.includes(1) && gameStatus == 0 }">冷热</span>
            <span @click="changeAnalysis(2)" :class="{ disabled2: allDisabled, active: analysisArr.includes(2) && gameStatus == 0 }">遗漏</span>
          </div>
        </div>
        <div class="game-center-out">
          <div class="game-center">
            <p class="p1">{{ ativeName }}</p>
            <creditbetChoose :list="activeList" :selected="selectedSet" :gameStatus="gameStatus" :tipList="analysisArr" @toggle="toggleEvent" />
          </div>
        </div>
      </div>
      <div class="game-bet-list" v-if="selectBetList.length">共 {{ selectBetList.length }} 单, {{ allOrderMoney }}元</div>
      <audio id="sound" preload="auto" src="/static/media/zhuotou.626d5968.mp3"></audio>
    </div>
    <div class="bottom">
      <div class="bottom1 dflex-f-j">
        <div class="bottom1-del" :class="{ disabled2: allDisabled }" @click="delEvent()">
          <img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAfCAYAAAD0ma06AAAB8UlEQVRIS+2XP2gTcRTHP++XSxqxYCcRdBVxULfiGEEHl7pVyGVx0MlJQi8OJ0dvMEl1c+tQqEmELOImKEQ3XUR0EJcu4uDg4B+kJt496fVajaTNEU8RuRt/v+99P/ce7737/YQxT3Vpde9MaDUVtYF9o+Sq+lGMuRN8saqeN/95N0sZB1yst9oiUh6n29yXruuUz08M9JorB3JaeANYyYCEQchh76q9tpN+1wgX650rInozeln1kVurnBpl5Dc7PVRLm3u65DqVhYmAfqP1HOREZCNSurZQfjwSeP12CWN68Ye9D9YHhzzvwvoorfiN9lNgNmHKEslUWRNBUS0iMoVSBIoIzzaAmsglJZH49VYPkTj/KbnuYKPQGyqaPxWt69jbnH8NqK9UjQdhQURuRZNG9a0i1ajN0RuIHAQ+qOplMH2R0AM5+nNWk0eodNyavTHS8BvtF8AxlIduzT4TrdXbDxBOAy9dxz4er7URhiZTBvyR/iylWdHE1ZC1RdYW/9MshSfBt+CiMfk8JrgvyH7gdWBknv6AnGV1gSMo71TN2TAcDHJWbhk4OdnvKaUTR/I+/AvAPpBPiROfi+m7NXtqy/OXM03nHuhcqkC06zqV7fvGENDzVmbMnvyyqMwhFH4PLF9RvVuQ6UuOc+7Tltd3oxzLx+1nyWYAAAAASUVORK5CYII="
          />
        </div>
        <div class="bottom1-select">
          <span @click="showEditQuicMoney = true"
            ><img
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAACGElEQVQ4T6XUz2sTURAH8O9k08bYimiR9upBevPk1YsePIgeWrpCkyKiEI0/I6ZZxE2f2YLdRorGHkykimW3Sjz4A3pRQf8Fr/44iRdRKJK026S7I5u2ktjsJsa97c57H96bmR3CfzyabgoAVwEk1FRkzqWoU+/mLTMTCEDd2O+A+ayqRB90DGpTRhlE2+sO5DBRrGMwoy/ECTzbcEvGr38CNX0hycwDjvUpKYRwMrp5gYDcJsqMybZBbcq8A8Ll2hWZDNv6eHIdNeIEmnbAuYlU9HobINOk/mSWwfH6AjKz4Vifa2j9d19QCBGQwvsKAE436wZm53ZaGUu2BY6MFKX9ByqPABrzbC3mS6oSvdcSFOJdUAp/MwA64YUx0XR6fDT1d3zLlfP5fNf3pd6nAIa8T4a7qhK50izeAF7M5UJ7rL5nxDjmeTLw/XQqes4r/gdMzBTDu6rV5wQc8VzM/PCGEjkDEPuC17LzPTtt6RUIh3wKYNhN2mRLDsf1uR29CC0S6KD3oODi4N7uUVmW7VbDhDK68ZZAh30Wvvj6pSQXCrFqK6w2vjTd9MkHLa6tBIeEkCvu4mx2vufnmtTtBW9bLa16gsx441iV40KcshKJmfDugf7HAIYBBHxSU24OEr+3l8tHhYgtu63Uv9L3kn2q3/CnaLr5AcAggND6JMFr21oaFuJ8yX3VdNNtcGNjUxeAoE8uf/wGjmPQkfIu1K8AAAAASUVORK5CYII="
            /><i>快捷</i></span
          >
          <span v-for="(money, index) in creditQuickMoneyList" @click="activeMoneyBlurEvent(money)" :key="index" class="moneyselectItem">{{ money }}</span>
        </div>
        <div class="setmoney">
          <van-field class="cred_betinput" @blur="activeMoneyBlurEvent()" v-model="activeBetMoney" label="" />
        </div>
      </div>
      <div class="bottom2 dlfex newGame-btn2">
        <div class="van-button1" @click="showRecentBetEvent">
          <p>近期</p>
          <p>投注</p>
        </div>
        <span class="van-popover__wrapper">
          <div class="van-button2" @click="showBuyCarPopEvent">
            <p>
              <van-icon name="cart" size="18" :color="buyCarList.length <= 0 ? '#acb1c4' : '#fe6464'" />
            </p>
            <p :class="{ disabled1: buyCarList.length <= 0 }">购彩篮</p>
            <i class="carList" v-if="buyCarList.length">{{ buyCarList.length }}</i>
          </div>
        </span>
        <van-popover :get-container="getTipContainer" v-model="showTipsPopver" trigger="click" placement="top" v-if="!selectvalue.length">
          <div class="tipPopver">至少选择一注</div>
          <template #reference>
            <div class="van-button2">
              <p>
                <img
                  src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAbCAYAAACN1PRVAAACAElEQVRIS72WO28TQRRGz2cHiSAhQUUR0SMk2/ADUDZkEBQgITpEGggVpOPVUdARoAMqUBoeHUKCgihrvBF/AK+VQI9SUBGBhJGwfdHasR0vMbsyyW65c++cOzPffYiE7+2HcP+uhp3LSdOCEnAQ2AP8BL4Iqg2z8u8xvTp9rPjtX9tp2KLv1w4wxm2wi8B4UlBAHbRAgzvOFb5uZb8lzK+EFxAPgX0pIHGTdcScmyw+jy/8BfOD8C5wcwRI3GXeecVbm38OwPygNg92YxtAG1vYPeeVeoH3YBtX9ywJZGZNSVUzK0nKJ9ljzLipzpW2YR0x2Oc0b2St1qkTx48sLr3/eFK53LtEGKzT0KFINB1YUHsEdiWFI84r9m8jCC2ND+ix8wpXFeXReJM1SyfvkWCCej3PhJaWa5dk9jRdhIwEi/Zuml1WOQhfGJzfaZjgpfzl2gpmh3cahrQqPwi/A3sHYFJL1jo77ZXepA2ia1cOqmdMudeY5WK+PyJYA4jnyyfnFVOfNh6QH4QrwKB/lJ/ZniyrN4PVzNRokRoXK9XZvPQkrRBGqyBg0my7guxuspayQY6Y1Fb/lddEtrUx86rfBnZGgR3oZ80ZN3W038+64sisU/eAlep9pGtp1TnUTnrgJgvXh84gfeB/TlfGXHcUSIT1RZPB3Lg5mu2ciP8APBcjNGXZcdkAAAAASUVORK5CYII="
                />
              </p>
              <p>添加选号</p>
            </div>
          </template>
        </van-popover>
        <div class="van-popover__wrapper" v-else>
          <div class="van-button2" @click="setBuycar">
            <p>
              <img
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABsAAAAbCAYAAACN1PRVAAADaklEQVRIS6WWu2/TUBjFz+coNEmDSFkqgdihS/8IBh5tHYeXKGEBBJVKN14bAxsFNsqGkKAEJKA0aXgUKPAvdKCwIwYmIoiSqqnvQdeOHSdp7RS8RIqv7+97nO/cK4h4KuWRgXQifgQi+0kOC2QPFVIgaiS/g1iGjaUaGnOZ0Ve/wraTzV7ygzloG8Z1gZyhQtJZR4AM/uo//P/qVHiwTnUjnS393GjfDWHrn3J5Ae5CIeNsHg0ClRuEABUFmUpmXz7uBHbB7M/WTSi56ke8BVArS0LI6cTR0rUgsA1mf8xNA7jyvyCv1ABvpY6VrnpAH+aUjpjtAWQTWIbCMBVien0wIx/U7KWheDp5suSU1IFpMahY7FsvPRLhwfih4mKjnD1g2/I2DATdR6BCxb3pU6WfDsz+bM3AlslexNA3Mu9XY3XeopsJfZX6cOWplBDwXv+phYui52h7atuPHuWNvtEWrP7SciidpdMZeUE0y1xf/23vFn7MnbUV7vcq74QZgM1lm5kF+tYB8gIxFM6JvZQrkBiPGFh/jhLZFqz2Iss2gWwC0kAhn4j9IfeFxFCIM/ggvXHCCsCeuzDn2xBQM6AVWX9vVUnpD6oKhFKglThcXIjyzs73vwujY4Yy5kkYbb0EqtJ4l2tFp9+6kX7tG5kf2irIW//n0dgKKfs6Z1Aai15mbaaqSFqJsX/I7OHomMDNrKNaVWm81T3jUJtAmqa60cCmjhX9Oas+0T1rC7J7DJqjIcSKrL2xCiDGfYGEgDQ8dTwAK5iBFrSOn42CFKAga69zZ0nedxZEgHRA/ScCsMemP2ddg9017Oqc4yBJxF0HiTBVLe/+ky3Yn9n2zEJ8so54bJdT/9WSNQNiMspUdfTp8QDsUSuz0G/JmYGJ8pQDqxbNwTiMb0ohE+119sF0/tVi9WH2gAId1w8FAZU1qe0dPL/kur5+6sVcHraajTJVErYQyySGSfc829T5CRhAfsfEQsE/zzzg6pw5rZS0TupoCwoFEby1c6LcfVJ7wNoz8zYpl3rwulCQAHcyEwuXN72D+CV9auYV5C4VM92nQXSPCE7tvFCOvl15wGrBHKSie28kktFzhDqhHmyT2I30+S3cG4OpV+6NDBhp44gQ+0nRotgDMkXnRozvhhYLsISGmstMht+I/wIU+aV6JVS6sAAAAABJRU5ErkJggg=="
              />
            </p>
            <p>添加选号</p>
          </div>
        </div>
        <div class="van-button3 dlfex-j-c dflex-f-c" @click="gobetEvent()" :class="{ disabled2: !selectBetList.length }">
          <p class="t_Text">立即投注</p>
          <p class="b_Text" style="line-height: 20px">¥ 0.00</p>
        </div>
        <div class="van-button1" :class="{ disabled2: gameStatus }" @click="keepBetEvent" style="margin-right: 0px; line-height: 0.85rem"><span>追号</span></div>
      </div>
    </div>
    <van-popup class="gameRulesPop" v-model="showRulePop">
      <gameRulePopVue @close="showRulePop = false" :content="typeRules[activeType]" />
    </van-popup>
    <van-popup class="betConfirmPop" v-model="showConfirmPop">
      <betConfirmPopVue @del="delBetItem" @close="closeConfirm" @confirm="ConfirmEvent" :orderList="selectBetList" />
    </van-popup>
    <van-popup class="missPop" v-model="showMissPop">
      <missPopVue :textObj="analysisObj" @close="showMissPop = false" />
    </van-popup>
    <van-popup class="keepBetPop" v-model="showKeepBetPop" position="bottom">
      <keepBettingVue :currentIusuNumber="currentGameResult.periodnumber" :gameId="gameId" :orderList="selectBetList" @close="showKeepBetPop = false" />
    </van-popup>
    <van-popup class="buycarPop" v-model="showBuyCarPop" position="bottom">
      <buycarVue :betList="buyCarList" @close="showBuyCarPop = false" @clear="clearListEvent" @delEvent="delBuyCarList" @confirm="buyCarconfirmEvent" />
    </van-popup>
    <van-popup overlay-class="van-re-overlay" class="showRecentBetPop" v-model="showRecentBetPop" position="bottom">
      <recentBetVue :typeList="typeList" :showRecentBetnNum="showRecentBetnNum" @close="showRecentBetPop = false" />
    </van-popup>
    <van-popup style="width: 100%" v-model="showRoomSetting" position="right">
      <gameSettingVue @close="showRoomSetting = false" @showEvent="showTypeEvent" :gameId="gameId" />
    </van-popup>
    <van-popup style="width: 100%" v-model="showEditQuicMoney" position="bottom">
      <editQuicMoneyVue @close="showEditQuicMoney = false" />
    </van-popup>
  </div>
</template>
<script>
import creditbetChoose from './creditbet_choose.vue';
import buycarVue from './buycar.vue';
import missPopVue from './missPop.vue';
import { mapState } from 'vuex';
import { LONGHU_LIST, QUWEI_LIST, HEZHI_LIST, LIMIAN_LIST, LH_RULES, QW_RULES, HZ_RULES, LM_RULES } from '@/constants/betStaticList';
import gameRulePopVue from './gameRulePop.vue';
import betConfirmPopVue from './betConfirmPop.vue';
import { Toast } from 'vant';
import keepBettingVue from './keepBetting.vue';
import recentBetVue from './recentBets.vue';
import gameSettingVue from './gameSetting.vue';
import editQuicMoneyVue from './editQuicMoney.vue';
export default {
  props: {
    gameStatus: {
      type: Number,
      default: 0,
    },
    gameId: {
      type: String,
    },
    bet_spec: {
      type: Object,
      default: () => {
        return {};
      },
    },
    currentGameResult: Object,
    ignoreList: Object,
    hotCodeList: Object,
  },
  data() {
    return {
      buyCarList: [],
      showRulePop: false,
      showEditQuicMoney: false,
      showMissPop: false,
      showTipsPopver: false,
      showRoomSetting: false,
      showRecentBetnNum: 0,
      showRecentBetPop: false,
      showKeepBetPop: false,
      showBuyCarPop: false,
      selectBetList: [],
      showConfirmPop: false,
      activeType: 'lh',
      activeBetMoney: '',
      analysisArr: [],
      longhuList: LONGHU_LIST,
      quweiList: QUWEI_LIST,
      hezhiList: HEZHI_LIST,
      limianList: LIMIAN_LIST,
      analysisObj: {
        title: '',
        type: '',
        content: '',
      },
      selectedSet: new Set(), // 多选集合
      selectvalue: [],
      typeName: {
        lh: '龙虎',
        qw: '趣味',
        hz: '和值',
        lm: '两面',
      },
      typeList: {
        lh: LONGHU_LIST,
        qw: QUWEI_LIST,
        hz: HEZHI_LIST,
        lm: LIMIAN_LIST,
      },
      typeRules: {
        lh: LH_RULES,
        qw: QW_RULES,
        hz: HZ_RULES,
        lm: LM_RULES,
      },
    };
  },
  created() {
    this.activeBetMoney = this.historyBetMoney;
    document.addEventListener('visibilitychange', this.handleVisible);
    const mapCfg = {
      lm: '384',
      hz: '387',
      lh: '385',
      qw: '386',
    };

    Object.entries(mapCfg).forEach(([listKey, codeKey]) => {
      this.typeList[listKey] = this.typeList[listKey].map((item, idx) => ({
        ...item,
        code: this.hotCodeList[codeKey][idx],
      }));
    });

    Object.entries(mapCfg).forEach(([listKey, ignoreKey]) => {
      this.typeList[listKey] = this.typeList[listKey].map((item, idx) => ({
        ...item,
        ignore: this.ignoreList[ignoreKey][idx],
      }));
    });
    //处理longhuList,将bet_spec中的value替换到longhuList中的ratio
    for (let item of this.longhuList) {
      if (this.bet_spec[item.label]) {
        item.ratio = '1:' + this.bet_spec[item.label];
        item.radio = '1:' + this.bet_spec[item.label];
      }
    }
    //处理quweiList,将bet_spec中的value替换到quweiList中的ratio
    for (let item of this.quweiList) {
      if (this.bet_spec[item.label]) {
        item.ratio = '1:' + this.bet_spec[item.label];
        item.radio = '1:' + this.bet_spec[item.label];
      }
    }
    //处理hezhiList,将bet_spec中的value替换到hezhiList中的ratio
    for (let item of this.hezhiList) {
      if (this.bet_spec[item.label]) {
        item.ratio = '1:' + this.bet_spec[item.label];
        item.radio = '1:' + this.bet_spec[item.label];
      }
    }
    //处理limianList,将bet_spec中的value替换到limianList中的ratio
    for (let item of this.limianList) {
      if (this.bet_spec[item.label]) {
        item.ratio = '1:' + this.bet_spec[item.label];
        item.radio = '1:' + this.bet_spec[item.label];
      }
    }

    this.typeList.lh = this.longhuList;
    this.typeList.qw = this.quweiList;
    this.typeList.hz = this.hezhiList;
    this.typeList.lm = this.limianList;

    console.log('longhuList', this.typeList['lh']);
  },
  computed: {
    ...mapState(['historyBetMoney', 'hotCodeDateCount', 'betSurePop', 'creditQuickMoneyList', 'audioSwitch', 'codeHotPop', 'overduePop', 'betStatus']),
    ativeName() {
      return this.typeName[this.activeType];
    },
    activeList() {
      return this.typeList[this.activeType];
    },
    allOrderMoney() {
      return this.selectvalue.length * this.activeBetMoney;
    },
    allDisabled() {
      return this.gameStatus != 0;
    },
  },
  watch: {
    betStatus(val) {
      if (val) {
        this.showConfirmPop = false;
        this.showKeepBetPop = false;
        this.selectBetList = [];
        this.selectedSet = new Set();
        this.$emit('close');
        if (this.buyCarList.length) this.buyCarList = [];
      }
    },
  },
  mounted() {},
  methods: {
    toggleEvent(idx) {
      if (this.selectedSet.has(idx)) {
        this.selectedSet.delete(idx);
      } else {
        this.selectedSet.add(idx);
        if (this.audioSwitch) {
          this.$audio.play('wargeBg');
        }
      }

      // Vue2 对 Set 不追踪，需触发更新
      this.selectedSet = new Set(this.selectedSet);
      this.selectvalue = Array.from(this.selectedSet);
      this.selectBetList = this.selectvalue.map(e => {
        return {
          name: this.ativeName,
          count: this.activeBetMoney,
          value: e,
        };
      });
      // this.selectedOrderList = Array.from(this.selectedSet)
    },
    setBuycar() {
      console.log('加入购物车执行');

      var list = JSON.parse(JSON.stringify(this.selectBetList));
      const uid = `${Date.now()}${~~(Math.random() * 1e3)}`;
      const _list = list.map(e => ({
        ...e,
        uid,
      }));
      this.buyCarList = [...this.buyCarList, ..._list];
      this.selectedSet = new Set();
      this.selectvalue = [];
      this.selectBetList = [];
    },
    clearListEvent() {
      this.buyCarList = [];
      console.log('清空');
    },
    buyCarconfirmEvent() {
      this.ConfirmEvent(this.buyCarList);
    },
    changeList(type) {
      // if (this.activeType == type) return;
      this.activeType = type;
      this.selectedSet = new Set();
      this.selectvalue = [];
      this.selectBetList = [];
    },
    keepBetEvent() {
      if (this.selectBetList.length <= 0) return Toast('请选择追号注数');
      this.showKeepBetPop = true;
    },
    delEvent() {
      if (this.selectBetList.length <= 0) return Toast('选号盘无选号');
      this.changeList(this.activeType);
    },
    delBuyCarList(data) {
      this.buyCarList = JSON.parse(JSON.stringify(data));
    },
    showTypeEvent(type) {
      this[type] = true;
    },
    changeAnalysis(num) {
      //1:冷热  2：遗漏
      const idx = this.analysisArr.indexOf(num);
      ~idx
        ? this.analysisArr.splice(idx, 1) // 存在则删除
        : this.analysisArr.push(num); // 不存在则添加
      if (this.analysisArr.includes(1) && num == 1) {
        this.analysisObj = {
          title: '冷热说明',
          type: num,
          content: `最近${this.hotCodeDateCount}期开奖结果中，出现每个选项的次数 每个选项右上角数字为冷热统计`,
        };
        if (!this.codeHotPop) {
          return (this.showMissPop = true);
        }
      }
      if (this.analysisArr.includes(2) && num == 2) {
        this.analysisObj = {
          title: '遗漏说明',
          type: num,
          content: '距离上次出现后，统计有多少期再没有出现',
        };
        if (!this.overduePop) {
          return (this.showMissPop = true);
        }
      }
      this.analysisObj = {
        title: '',
        type: '',
        content: '',
      };
    },
    showRecentBetEvent() {
      console.log('显示投注');

      this.showRecentBetnNum++;
      this.showRecentBetPop = true;
    },
    activeMoneyBlurEvent(val) {
      if (val) this.activeBetMoney = val;
      this.selectBetList = this.selectBetList.map(e => ({
        ...e,
        count: this.activeBetMoney,
      }));
      this.$store.dispatch('changeHistoryBetMoney', val ? val : this.activeBetMoney);
    },
    closeConfirm(val) {
      if (val) {
        this.$store.commit('changeBetSurePop', val);
      }
      this.showConfirmPop = false;
    },
    delBetItem(index) {
      this.selectBetList.splice(index, 1);
    },
    ConfirmEvent(list) {
      let content;

      if (Array.isArray(list)) {
        const merged = list.reduce((acc, { value, count }) => {
          const idx = acc.findIndex(e => e.value === value);
          const num = Number(count) || 0;
          if (idx >= 0) {
            acc[idx].count += num;
          } else {
            acc.push({ value, count: num });
          }
          return acc;
        }, []);
        content = merged.map(e => `${e.value}:${e.count}`).join('|');
      } else {
        content = this.selectBetList.map(e => `${e.value}:${e.count}`).join('|');
      }

      this.$emit('betEvent', { content, betType: 2 });
    },
    gobetEvent() {
      if (!this.betSurePop) {
        return (this.showConfirmPop = true);
      }
      this.ConfirmEvent();
    },
    getTipContainer() {
      return document.querySelector('.newGame-btn2');
    },
    showBuyCarPopEvent() {
      if (!this.buyCarList.length) return;
      this.showBuyCarPop = true;
    },
  },
  components: {
    gameRulePopVue,
    creditbetChoose,
    betConfirmPopVue,
    missPopVue,
    keepBettingVue,
    buycarVue,
    recentBetVue,
    gameSettingVue,
    editQuicMoneyVue,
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
    .tablebet-play-icon {
      transform: rotate(90deg);
      margin-right: 4px;
    }
  }
  .title {
    color: #333;
    font-size: 0.42667rem;
  }
}
.center {
  height: 8.88rem;
  background: #f1f2f9;
  .left {
    width: 1.70667rem;
    background: #fff;
    border-radius: 0 0.53333rem 0.53333rem 0;
    margin: 0.26667rem 0;
    box-shadow: 0.05333rem 0 0.16rem #e6e5eb;
    overflow: hidden;

    .list {
      height: 1.33333rem;
      font-size: 0.34667rem;
      color: #6d7683;
      line-height: 1.33333rem;
      border-bottom: 0.02667rem solid #dfe0ee;
      text-align: center;
    }
    .active {
      color: #58b7f6;
      background: #eff5fd;
      span {
        width: 100%;
        margin-top: 0.4rem;
        border-left: 0.08rem solid #58b7f6;
        line-height: 0.53333rem;
        display: inline-block;
      }
    }
  }
  .right {
    margin-left: 0.16rem;
    flex: 1;
    .game-top {
      height: 1.2rem;
      border-bottom: 0.02667rem solid #dfe0ee;
      .game-top-left {
        padding-top: 0.45333rem;
        color: #6d7683;
        span {
          font-size: 0.34667rem;
          margin-top: -0.16rem;
          color: #68a6f7;
          width: 1.33333rem;
          height: 0.66667rem;
          display: inline-block;
          margin-right: 0.26667rem;
          border: 0.02667rem solid #c0c2dd;
          border-radius: 0.10667rem;
          text-align: center;
          line-height: 0.72rem;
          background: #fff;
        }
        .active {
          background: #09aeff;
          color: #fff;
        }
      }
    }
    .game-center-out {
      max-height: 7.46667rem;
      overflow: scroll;
      overflow-x: hidden;
    }
    .game-center .p1 {
      color: #000;
      font-size: 0.32rem;
      line-height: 1.06667rem;
    }
  }
  .game-bet-list {
    width: 3.33333rem;
    color: #fff;
    text-align: center;
    line-height: 0.66667rem;
    height: 0.66667rem;
    background: #fe6464;
    box-shadow: 0 0 0.4rem 0 rgba(97, 108, 144, 0.15);
    border-radius: 0.34667rem;
    position: absolute;
    bottom: 3.06667rem;
  }
}
.bottom {
  height: 2.8rem;
  background: #fff;
  padding: 0.26667rem 0.26667rem;
  box-sizing: border-box;
  .disabled1 {
    font-size: 0.29333rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #acb1c4 !important;
  }
  .bottom1 {
    .bottom1-del {
      width: 1.04rem;
      height: 0.8rem;
      background: url(data:image/png;base64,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)
        no-repeat 50%;
      background-size: cover;
      img {
        width: 0.37333rem;
        height: 0.4rem;
        position: relative;
        top: 0.18667rem;
        margin-left: 0.32rem;
      }
    }
    .bottom1-select {
      height: 0.8rem;
      margin-left: 0.13333rem;
      width: 6.58667rem;
      background: url(/static/img/game28/longbutton.png) no-repeat 50%;
      background-size: cover;
      display: flex;
      .moneyselectItem {
        flex: 1;
      }
      .moneyselectItem:active {
        background: #58b7f6;
        color: #fff;
      }
      span {
        width: 1.33333rem;
        height: 0.8rem;
        line-height: 0.8rem;
        text-align: center;
        border-right: 0.02667rem solid #e0e1ee;
        img {
          width: 0.26667rem;
          height: 0.26667rem;
          margin-right: 0.13333rem;
        }
        i {
          font-style: normal;
        }
      }
    }
    .setmoney {
      width: 1.54667rem;
      height: 0.8rem;
      border: 0.02667rem solid #68a6f7;
      margin-left: 0.13333rem;
      border-radius: 0.13333rem;
      padding: 0 0.13333rem;
      padding-top: 4px;
      box-sizing: border-box;
      .van-cell {
        padding: 0;
      }
    }
  }
  .bottom2 {
    font-size: 0.29333rem;
    margin-top: 0.26667rem;
    .van-button1 {
      width: 1.49333rem;
      height: 1.25333rem;
      text-align: center;
      padding: 0.21333rem 0;
      box-sizing: border-box;
      margin-right: 0.16rem;
      background: url(data:image/png;base64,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)
        no-repeat 50%;
      background-size: cover;
    }
    .van-button2 {
      width: 1.73333rem;
      height: 1.25333rem;
      text-align: center;
      padding: 0.21333rem 0;
      margin-right: 0.16rem;
      background: url(data:image/png;base64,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)
        no-repeat 50%;
      background-size: cover;
      box-sizing: border-box;
      img {
        width: 0.4rem;
        height: 0.37333rem;
      }
      .carList {
        display: inline-block;
        line-height: 0.53333rem;
        left: 0.8rem;
        width: 0.53333rem;
        height: 0.53333rem;
        color: #fff;
        background: #fe6464;
        position: relative;
        top: -1.06667rem;
        border-radius: 0.8rem;
        font-style: normal;
      }
    }
    .van-button3 {
      height: 1.17333rem;
      padding: 0;
      width: 2.66667rem;
      margin-top: 0.08rem;
      margin-right: 0.13333rem;
      background: url(/static/img/game28/gobet.png);
      background-size: 100% 1.17333rem !important;
      color: #fff;
    }
    p {
      margin: 0 !important;
      padding: 0 !important;
    }
  }
}
.creditwrap {
  overflow: hidden;
  .disabled2 {
    background: #ebeef8 !important;
    border-radius: 0.08rem !important;
    box-shadow: 0 0 0.13333rem 0 rgba(97, 108, 144, 0.15) !important;
    font-size: 0.29333rem !important;
    font-family: PingFang SC !important;
    font-weight: 500 !important;
    color: #acb1c4 !important;
    pointer-events: none;
  }
}
.newGame-btn2 {
  .tipPopver {
    width: auto;
    padding: 0.08rem 0.08rem;
    height: auto;
    font-size: 0.26667rem !important;
  }
}
.gameRulesPop {
  float: left;
  width: 7.2rem;
  height: 11.92rem;
  background: #fff;
  border-radius: 0.24rem;
}
.betConfirmPop {
  width: 7.46667rem;
  height: 10.8rem;
  border-radius: 0.21333rem;
  background-color: #fff;
  overflow: hidden;
}
.missPop {
  width: 7.2rem;
  min-height: 5.52rem;
  background: #fff;
  border-radius: 0.24rem;
}
.keepBetPop {
  max-height: 14.96rem;
  border-radius: 0.42667rem 0.42667rem 0 0;
}
.buycarPop {
  width: 100%;
  min-height: 12.88rem;
  border-radius: 0.24rem 0.24rem 0 0;
}
.showRecentBetPop {
  width: 100%;
  height: 12.88rem;
  overflow: hidden;
  border-radius: 0.24rem 0.24rem 0 0;
}
</style>
<style>
.setmoney .van-field__control {
  text-align: center;
  color: #68a6f7;
  font-size: 14px;
}
.newGame-btn2 .van-popover__arrow {
  color: #58b7f6 !important;
}
.newGame-btn2 .van-popover--light .van-popover__content {
  background: #58b7f6 !important;
  color: #fff !important;
  font-size: 0.26667rem !important;
}
</style>
