<template>
  <div class="">
    <div class="bet transitionBody" style="height: 100%; overflow: hidden">
      <div class="bet-top">
        <div class="bet-head">
          <img @click="back()" src="/static/img/arrow-left.png" style="width: 11px; height: 20px" />
          <div class="bet-head-text">{{ gameTitle }}</div>
          <div class="bet-details dlfex-c">
            <div class="Coating">
              <img src="/static/img/show.png" v-if="!showCoating" @click="showCoating = !showCoating" />
              <img src="/static/img/close.png" v-else @click="showCoating = !showCoating" />
            </div>
            <div class="set" @click="showRoomSetting = true">
              <img
                style="margin-right: 0"
                src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAcCAYAAAAEN20fAAAAeUlEQVRYR+2XwRGAIAwEN11YlZahJWmF0kUcHs6gOJOf4XF8eXBscjkwd5+BA5jIWQVYzd3PRBH31ctQQhZgT6RSS7NZTlv0p0rIm4mIiEjkznF6RFnzrJWypuWhrPl08jj2jQbNX/siotCLeq2+4vWvaSgpa7qsuQCzAz06WS8XiQAAAABJRU5ErkJggg=="
              />
            </div>
          </div>
        </div>
        <div v-if="!showCoating">
          <div class="bet-game-day bg-c-fff dlfex-c">
            <div class="dlfex-c dflex-f-c w-50 border-r-gray">
              <span class="c-000 font-32em"
                >第 <span class="day"> {{ currentGameResult.periodnumber }} </span>期开奖
              </span>
              <span class="timeDiff">
                <van-count-down class="cutdown" @finish="finishTimeDown()" :time="currentGameResult.timeDiff" format="mm:ss" v-if="gameStatus == 0 && currentGameResult.timeDiff > 0" />
                <span v-else> {{ gameStatus == '1' ? '--' : gameStatus == 2 ? '已封盘' : '开奖中' }} </span>
              </span>
            </div>
            <div class="dlfex-c dflex-f-c w-50">
              <div>
                <span class="c-000 font-32em">账户余额</span>
              </div>
              <span class="userwalt c-red"> {{ userInfo.balance || '0.00' }}</span>
            </div>
          </div>
          <div class="active-game-reault dlfex-j-c bg-c-fff">
            <span class="c-000 font-32em" v-show="activeGameResult.periodnumber"
              >第 <span class="day"> {{ activeGameResult.periodnumber }} </span>期开奖
            </span>
            <div class="game-result-num" v-show="activeGameResult.periodnumber">
              <span class="blue-num">{{ activeGameResult.numberList[0] }}</span>
              <i class="c-000">+</i>
              <span class="blue-num">{{ activeGameResult.numberList[1] }}</span>
              <i class="c-000">+</i>
              <span class="blue-num">{{ activeGameResult.numberList[2] }}</span>
              <i class="c-000">=</i>
              <span class="resultNum">{{ sumNumResult }}</span>
              <i class="c-000" style="margin-left: 0">{{ activeGameResult.tema_dx }}{{ activeGameResult.tema_ds }}</i>
            </div>
            <div class="game-dropdown-menu" v-show="activeGameResult.periodnumber">
              <van-icon class="show-lottery-down" @click="showGameHistory = !showGameHistory" :class="{ 'show-lottery-top': showGameHistory }" size="18" name="play" color="#a9a9a9" />
            </div>
          </div>
          <div class="user-order" v-if="selfOrderList.length">
            <div style="width: 100%; max-height: 3rem; overflow-y: auto" v-show="showUserOrder">
              <div class="user-order-item dflex-j-s" v-for="(i, index) in selfOrderList" :key="index">
                <div style="width: 60px">
                  <span class="fild">{{ i.filed }}</span>
                </div>
                <span class="mount">{{ i.money }}</span>
                <span class="cancel-item" @click="cancelBet(i.id)"> <img src="/static/img/game28/icon-del.png" alt="" /> </span>
              </div>
            </div>
            <div class="user-order-total dflex-j-s" v-show="showUserOrder">
              <span style="width: 60px">下注合计</span>
              <span>{{ sumOrderTotalMount }}</span>
              <span class="cancel-btn" @click="cancelBet()">取消全部</span>
            </div>
            <div class="user-order-toggle" @click="showUserOrder = !showUserOrder">
              本期下注：
              <span>{{ selfOrderList.length }}</span>
              <van-icon class="show-lottery-down" :class="{ 'show-lottery-top': showUserOrder }" size="14" name="play" color="#fff" />
            </div>
          </div>
        </div>
        <div class="miswitchwindow" v-else>
          <div class="miswitchwindow_inner">
            <div class="topbox dflex-j-s">
              <div class="left_text dlfex-j-c">
                <span class="normal"> 第</span><span class="blue">{{ currentGameResult.periodnumber }}</span
                ><span class="normal">期开奖</span>
              </div>

              <div class="right_text dlfex-j-c">
                <span class="normal">第</span><span class="normal blue">{{ activeGameResult.periodnumber }}</span
                ><span class="normal">期开奖结果</span>
              </div>
            </div>
            <div class="bottom_text dlfex-j-c">
              <div class="left_box dflex-f-c dlfex-j-c">
                <span class="time">
                  <van-count-down class="cutdown" @finish="finishTimeDown()" :time="currentGameResult.timeDiff" format="mm:ss" v-if="gameStatus == 0 && currentGameResult.timeDiff > 0" />
                  <span v-else> {{ gameStatus == '1' ? '--' : gameStatus == 2 ? '已封盘' : '开奖中' }} </span> </span
                ><span class="refresh" @click="refreshResult">点击刷新</span>
              </div>
              <guaguaVue :cardObj="activeGameResult" ref="guaka" />
            </div>
          </div>
        </div>
      </div>
      <div class="bet-bottom">
        <div class="talkbet dflex-f-j">
          <van-field class="game_betinput" :disabled="betValueDisabled" :placeholder="betPlaceholder" v-model="betValue" label="" />
          <van-button @click="confirmBet" v-if="!betValueDisabled" class="game_betbutton" :disabled="!betValue" type="default">发送</van-button>
        </div>
        <div class="talkbottom dlfex-j-c">
          <div @click.stop="showCreditBet = true" :class="{ 'disabled-bottom': betValueDisabled }">
            <p>
              <img src="/static/img/game28/card.png" alt="" />
            </p>
            <p>信用</p>
          </div>
          <div @click="showtableBetDialog = true" :class="{ 'disabled-bottom': betValueDisabled }">
            <p>
              <img src="/static/img/game28/deskbet.png" alt="" />
            </p>
            <p>桌投</p>
          </div>
          <div @click="showQuickBet = true" :class="{ 'disabled-bottom': betValueDisabled }">
            <p>
              <img src="/static/img/game28/kt.png" alt="" />
            </p>
            <p>快投</p>
          </div>
          <div @click="showBottmMore = !showBottmMore">
            <p>
              <img src="/static/img/game28/more_select.png" v-if="showBottmMore" alt="" />
              <img src="/static/img/game28/more.png" v-else alt="" />
            </p>
            <p>更多</p>
          </div>
        </div>
        <moreSelectVue v-if="showBottmMore" @showEvent="showTypeEvent" :gameId="game_id" />
      </div>
      <div class="vue-slim-scroll">
        <div class="wrap-scroll" ref="listWrapper">
          <van-pull-refresh v-model="isLoading" success-text="刷新成功" @refresh="onRefresh">
            <van-list ref="vueChatList" class="vueChatList" offset v-model="loading" :finished="finished" @load="onLoad" style="min-height: 480px">
              <div v-for="(i, index) in chatList" :key="index">
                <div class="message message-left dflex-j-l" v-if="i.messageType == 'message'" :class="{ 'message-right': i.isSelf }">
                  <div class="message-left-head">
                    <div class="van_img" v-if="i.type == 'kf'">
                      <img src="/static/img/wdlogo.png" alt="" />
                    </div>
                    <div class="van_img" v-else>
                      <img :src="i.userAvar" v-if="i.userAvar" alt="" />
                      <img src="/static/img/game28/notUser.png" v-else alt="" />
                    </div>
                    <div class="vip" v-if="i.type != 'kf'">
                      <span>vip{{ i.vip }}</span>
                    </div>
                  </div>
                  <div class="message-details" :class="{ 'mr-14': i.isSelf }">
                    <div class="message-talk-ico" v-if="!i.isSelf">
                      <img src="/static/img/game28/zui.png" alt="" />
                    </div>
                    <div>
                      <div class="message-top">
                        <span> {{ i.userName }}</span>
                        <img v-if="i.type === 'kf'" style="margin-left: 4px" src="/static/img/game28/kf_logo.png" width="15" height="15" alt="" />
                        <span>{{ i.time }}</span>
                      </div>

                      <div class="message-center" style="padding: 0" v-if="i.type == 'kf' && i.list">
                        <div class="top-title">第{{ i.periodnumber }}期玩家投注账单</div>
                        <div class="message-list">
                          <p v-for="(o, indexs) in i.list" :key="indexs" class="dflex-j-s message-list-user" @click="showBetUserInfo(o)">
                            <span>{{ o.username }}</span>
                            <span>
                              <van-icon size="18" class="tablebet-play-icon" name="play" color="#58b7f6" />
                            </span>
                          </p>
                        </div>
                      </div>

                      <div class="message-center" style="padding: 0" :class="{ 'right-content0': i.isSelf }" v-else-if="i.type === 'kf' && i.numberList">
                        <div class="top-title">第{{ i.periodnumber }}期开奖结果</div>
                        <div class="message-bet-result dlfex-j-c">
                          <resultNumVue :result="i" />
                        </div>
                      </div>
                      <div class="message-center" style="min-height: 1.6rem" v-else-if="i.type === 'kf' && i.isrobot && !i.list">
                        <div class="isrobot-reply dflex-s-b">
                          <div class="date">
                            第<span>{{ currentGameResult.periodnumber }}</span
                            >期
                          </div>
                          <span>合计：{{ i.totalMount }}</span>
                        </div>
                        <div class="dflex-s-b message-reply-order" v-for="(users, nindex) in i.userNowOrder" :key="nindex">
                          <span>{{ users.jincai }}</span>
                          <span>{{ users.value }}</span>
                        </div>
                        <span class="reply-user">{{ `@${userInfo.username}` }}</span>
                      </div>
                      <div class="message-center" :class="{ 'right-content': i.isSelf }" v-else>
                        {{ i.content }}
                      </div>
                    </div>
                  </div>
                </div>
                <div class="message message-center-info" v-else>
                  <p v-html="i.content"></p>
                </div>
              </div>
              <div class="message message-left dflex-j-l" style="height: 180px; opacity: 0"></div>
            </van-list>
          </van-pull-refresh>
        </div>
      </div>
    </div>
    <van-popup style="width: 100%" v-model="showRoomSetting" position="right">
      <gameSettingVue @close="showRoomSetting = false" @showEvent="showTypeEvent" :gameId="game_id" />
    </van-popup>
    <van-popup class="tableBet" style="width: 100%" position="bottom" v-model="showtableBetDialog">
      <tableBetVue :selfOrderList="selfOrderList" :bet_spec="bet_spec" :gameStatus="gameStatus" :audioSwitch="audioSwitch" :OrderStatic="newOrderStatic" @close="showtableBetDialog = false" @betEvent="sendBetEvent" />
    </van-popup>
    <van-popup style="width: 100%" v-model="showQuickBet" position="bottom">
      <quickBetVue @close="showQuickBet = false" :bet_spec="bet_spec" @betEvent="sendBetEvent" />
    </van-popup>
    <van-popup style="width: 100%" v-model="showCreditBet" position="bottom">
      <creditBetVue :gameId="game_id" :gameTitle="gameTitle" :bet_spec="bet_spec" @close="showCreditBet = false" @betEvent="sendBetEvent" :hotCodeList="hotCodeList" :ignoreList="ignoreList" :currentGameResult="currentGameResult" :gameStatus="gameStatus" />
    </van-popup>
    <van-overlay class-name="gameHistory" :show="showGameHistory" @click="showGameHistory = false">
      <resultListVue @close="showGameHistory = false" :list="historyList" />
    </van-overlay>
    <van-popup v-model="showFlowHistory" class="flowhistory">
      <betDetailVue :userBetInfo="activeBetUserInfo" :key="showBetIndexNum" @close="showFlowHistory = false" />
    </van-popup>
    <van-popup style="width: 100%; height: 100%" v-model="showRules">
      <playRulesVue @close="showRules = false" :gameId="game_id" :PopupOpen="showRules" />
    </van-popup>
    <van-popup style="width: 100%" position="bottom" v-model="showTrendMap">
      <trendMapVue @close="showTrendMap = false" :gameId="game_id" />
    </van-popup>
    <van-overlay class-name="showWinPop" :show="showWinPop" @click="showWinPop = false">
      <div class="win-pop">
        <img class="win-img" src="/static/img/game28/win_img.png" alt="" />
        <span class="win-money">{{ winMoney }}</span>
      </div>
    </van-overlay>
  </div>
</template>
<script>
import moreSelectVue from './moreSelect.vue';
import gameSettingVue from './gameSetting.vue';
import resultNumVue from './resultNum.vue';
import playRulesVue from './playRules.vue';
import betDetailVue from './betdetail.vue';
import { mapState } from 'vuex';
import { Toast } from 'vant';
import tableBetVue from './tableBet.vue';
import quickBetVue from './quickBet.vue';
import creditBetVue from './creditBet.vue';
import resultListVue from './resultList.vue';
import guaguaVue from './guagua.vue';
import { Dialog } from 'vant';
import { ref } from 'vue';
import trendMapVue from './trendMap.vue';
const sleep = ms => new Promise(r => setTimeout(r, ms));
export default {
  name: 'jnd28',
  data() {
    return {
      not_balance: '',
      showBottmMore: false,
      loadingStatus: false,
      showWinPop: false,
      showTrendMap: false,
      showUserOrder: true,
      winMoney: 0,
      activeBetUserInfo: {},
      showGameHistory: false,
      showFlowHistory: false,
      showRules: false,
      finished: false,
      showtableBetDialog: false,
      showRoomSetting: false,
      showQuickBet: false,
      showCreditBet: false,
      chatList: [], //聊天列表
      newOrderStatic: [], //最新订单统计数据
      selfOrderList: [],
      hotCodeList: {},
      ignoreList: {},
      count: 0,
      gameStatus: 1,
      balance: '0.00',
      timeDiff: 0,
      isLoading: false,
      loading: false,
      betValue: '',
      gameTitle: '',
      gameOnlineCount: '',
      companyTitle: '问鼎娱乐',
      showCoating: false,
      historyList: [],
      roomUserManList: [],
      currentGameResult: {
        periodnumber: '',
      },
      activeGameResult: {
        periodnumber: '',
        numberList: [],
        tema_ds: '',
        tema_dx: '',
      },
      game_id: 0,
      claimPrize: false,
      socketMessageList: [],
      showBetIndexNum: 0,
      bet_spec: {},
    };
  },

  created() {
    console.log('uerinfo', this.userInfo);
    this.showLoading();
    this.init();
    // document.addEventListener('visibilitychange', this.handleVisible);
  },
  watch: {
    $route: {
      handler(newVal, oldVal) {
        console.log('路由变化', newVal, oldVal);
        this.game_id = newVal.params.game_id;
        // ws加入房间
      },
      immediate: true,
    },
    socketData: {
      handler(newVal) {
        this.addChatList(newVal);
      },
      deep: true,
    },
    cancelOrder: {
      handler(newVal) {
        console.log('收到取消订单消息', newVal);
        const index = this.selfOrderList.findIndex(e => e.id == newVal.id);
        this.selfOrderList.splice(index, 1);

        this.addChatList({ type: 'kf', messageType: `tip`, content: `@${this.userInfo.username}<br/>本期下注：${newVal.jincai}，已取消` });
      },
      deep: true,
    },
    socketReady(newVal, oldVal) {
      console.log('socketReady', newVal, oldVal);
      if (newVal) {
        setTimeout(() => {
          console.log(this.loginStatus, 'loginStatus');
          if (this.loginStatus) {
            this.$store.dispatch('sendSocketMessage', { type: 'login', client_name: this.userInfo.username, user_id: this.userInfo.user_id });
            this.joinGame();
          }
        }, 1000);
      }
    },
  },
  computed: {
    ...mapState(['audioSwitch', 'cancelOrder', 'socketData', 'loginStatus', 'token', 'userInfo', 'socketReady']),
    betValueDisabled() {
      return this.gameStatus === 0 ? false : true;
    },
    betPlaceholder() {
      if (this.betValueDisabled) {
        return '封盘中禁止下注';
      }
      return '输入文字指令下注';
    },
    sumNumResult() {
      return this.activeGameResult.numberList.reduce((a, b) => parseInt(a) + parseInt(b), 0);
    },
    sumOrderTotalMount() {
      return this.selfOrderList.reduce(
        (sum, item) => sum + parseInt(item.money || 0), // 把 money 转数字累加
        0,
      );
    },
  },
  methods: {
    back() {
      window.history.go(-1);
    },
    go(s) {
      this.$router.push(s);
    },
    async getGameSpec() {
      try {
        const { code, data } = await this.$apiFun.get('/api/game/spec');
        if (code !== 200) return;

        const item = data.jnd28game ? data.jnd28game.find(g => g.game_id == this.game_id) : null;
        if (!item) return;

        this.gameTitle = `${item.game_name}(${item.online_count})`;
        this.$store.commit('SET_CURRENT_GAME_INFO', item);
      } catch (e) {
        console.error('[getGameSpec] 获取游戏配置失败', e);
      }
    },
    init() {
      let that = this;
      that.$apiFun
        .post('/api/gameinit', {
          game_id: this.game_id,
        })
        .then(res => {
          if (res.code == 200) {
            console.log(res.data, 'get初始化信息');
            const { balance, current, history, coldHot, ignore, my_list, bet_spec } = res.data;
            that.loadingStatus = true;
            that.selfOrderList = [];
            that.timeDiff = current.time;
            that.hotCodeList = coldHot;
            that.ignoreList = ignore;
            that.bet_spec = bet_spec;
            that.historyList = history.map(e => ({
              ...e,
              numberList: e.number.split(',').map(Number),
              resultTime: e.awardtime.slice(5),
            }));
            if (my_list) {
              this.selfOrderList = my_list.map(e => ({
                ...e,
                filed: e.jincai,
                money: e.points,
                id: e.order_id,
              }));
            }
            that.currentGameResult.periodnumber = current.periodnumber;
            that.currentGameResult.timeDiff = current.time;
            if (that.currentGameResult.timeDiff > 0) {
              that.gameStatus = 0;
            } else {
              that.gameStatus = 2;
            }

            that.activeGameResult.periodnumber = that.historyList[0].periodnumber;
            that.activeGameResult.numberList = that.historyList[0].numberList;
            that.activeGameResult.tema_dx = that.historyList[0].tema_dx;
            that.activeGameResult.tema_ds = that.historyList[0].tema_ds;
            setTimeout(() => {
              this.claimPrize = false;
            }, 8000);
          }
        });
    },
    onRefresh() {
      setTimeout(() => {
        this.isLoading = false;
        this.count++;
      }, 1000);
    },
    onLoad() {
      // 异步更新数据
      setTimeout(() => {
        // 加载状态结束
        this.finished = true;
        // this.loading = false;
        // 数据全部加载完成
        if (this.chatList.length >= 40) {
          this.finished = true;
        }
      }, 1000);
    },
    showBetUserInfo(item) {
      this.showBetIndexNum += 1;
      this.activeBetUserInfo = item;
      this.showFlowHistory = true;
    },
    joinGame() {
      this.$store.dispatch('sendSocketMessage', { type: 'join_game', user_id: this.userInfo.user_id, game_id: this.game_id });
    },
    showLoading() {
      Toast.loading({
        message: '进入房间中...',
        forbidClick: true,
      });
    },
    refreshResult() {
      this.$refs.guaka.reset();
    },
    confirmBet() {
      const content = this.betValue.trim();
      if (!content) return Toast('请填写下注内容');
      this.sendBetEvent({ content, betType: 1 });
    },
    sendBetEvent(data) {
      if (Object.keys(data).length <= 0) return;

      this.$store.dispatch('sendSocketMessage', { ...data, type: 'say', client_name: this.userInfo.username, api_token: this.token, game_id: this.game_id });
    },
    addChatList(raw) {
      let that = this;
      const socketObj = {
        gameType: raw.type,
        data: raw.data,
      };

      if (this.isDuplicated(raw)) return;
      this.socketMessageList.push(socketObj);
      // const fmt = ts => dayjs(ts).format('YYYY-MM-DD HH:mm:ss');

      if (raw.type == 'online_count' || raw.type === 'points') return;
      if (raw.type == 'beterror') return this.$toast(raw.message);
      if (raw.type == 'win_notice') {
        if (this.claimPrize) return;
        this.claimPrize = true; //当前期已领奖
        this.winMoney = raw.points;
        if (this.audioSwitch) this.$audio.play('addMoney');
        this.showWinPop = true;
        setTimeout(() => {
          this.showWinPop = false;
          this.winMoney = 0;
        }, 2000);
        return;
      }
      if (raw.type == 'kf' && raw.status === 'stop' && raw.messageType === 'tip') return Toast(raw.content);
      if (raw.type === 'kf') {
        if (raw.gameinit) this.handleGameInit();
        if (raw.list) this.gameStatus = 3;
        if (raw.balance != null && raw.balance !== this.balance) {
          this.showQuickBet = false;
          this.balance = raw.balance;
        }
      }
      if (raw.type === 'bet_notice') {
        this.setOrderList(raw);
      }
      if (raw.type === 'bet_stat') {
        if (raw.list.length) {
          this.newOrderStatic = raw.list;
        }
        return;
      }
      const map = {
        bet_success: () => ({ ...raw, userName: '问鼎娱乐机器人', isrobot: 1, type: 'kf', userNowOrder: this.tranOrder(raw), totalMount: this.totalMount(raw) }),
        bet_notice: () => ({ ...raw, userName: raw.from_client_name, isSelf: this.userInfo.username === raw.from_client_name }),
        kf: () => ({ ...raw, userName: raw.from_client_name, periodnumber: raw.periodnumber || this.currentGameResult.periodnumber, list: raw.list ? raw.list.filter(e => e.list.length) : '' }),
      };
      const fn = map[raw.type];
      const item = fn ? fn() : raw;
      if (item.isSelf) {
        this.betChange();
      }
      //添加新消息
      this.chatList.push(item);

      if (this.chatList.length > 70) {
        this.chatList.splice(0, 30); // 删除 30 条
      }
      this.$nextTick(() => {
        const el = this.$refs.listWrapper;
        el.scrollTop = el.scrollHeight;
      });
    },
    betChange() {
      Toast.success('投注成功');
      this.$store.commit('SET_BET_STATUS', true);
      setTimeout(() => {
        this.$store.commit('SET_BET_STATUS', false);
      }, 1000);
    },
    handleGameInit() {
      this.init();
      if (this.audioSwitch) this.$audio.play('betTip');
      setTimeout(() => (this.gameStatus = 0), 3000);
    },
    isDuplicated(raw) {
      const { type, messageNo } = raw;
      return !isNaN(messageNo) && this.socketMessageList.some(i => i.gameType === type && i.messageNo == messageNo);
    },
    setOrderList(raw) {
      this.newOrderStatic = [];
      const arr = raw.my_list.map(e => ({
        ...e,
        filed: e.jincai,
        money: e.points,
        id: e.order_id,
        content: raw.content,
      }));
      if (this.userInfo.username === raw.from_client_name) {
        this.selfOrderList = arr;
      }
    },
    totalMount(raw) {
      const list = this.tranOrder(raw);
      const total = list.reduce((sum, item) => sum + parseInt(item.value || 0), 0);
      return total;
    },
    tranOrder(raw) {
      const arr = raw.content.split('|').map(item => {
        const [jincai, value] = item.split(':'); // 按冒号拆
        return { jincai, value };
      });
      return arr;
    },
    handleVisible() {
      console.log('执行可见');

      if (!document.hidden) {
        this.showLoading();
        this.joinGame();
        if (this.chatList.length <= 0) {
          this.init();
        }
      } else {
        this.chatList = [];
      }
    },
    async finishTimeDown() {
      await sleep(1000);
      this.gameStatus = 1;
      await sleep(2000);
      this.gameStatus = 2;
    },
    getDropContainer() {
      return document.querySelector('.game-dropdown-menu');
    },
    showTypeEvent(type) {
      this[type] = true;
    },
    cancelBet(id) {
      let delAll = false;
      let order_id = '';
      if (!id) {
        order_id = this.selfOrderList.map(e => e.id);
        delAll = true;
      } else {
        order_id = [id];
      }
      Dialog.confirm({
        title: `${this.companyTitle}提示`,
        message: '是否确定撤销订单？',
      })
        .then(() => {
          Toast.loading({
            message: '撤销中...',
            forbidClick: true,
          });
          this.$apiFun.post('/api/game/jnd28/order/cancel', { order_id }).then(res => {
            if (res.code === 200) {
              if (delAll) {
                this.selfOrderList.forEach(item => {
                  this.addChatList({ type: 'kf', messageType: `tip`, content: `@${this.userInfo.username}<br/>本期下注：${item.content}，已取消` });
                });
                this.selfOrderList = [];
              } else {
                const index = this.selfOrderList.findIndex(e => (e.id = id));
                this.addChatList({ type: 'kf', messageType: `tip`, content: `@${this.userInfo.username}<br/>本期下注：${this.selfOrderList[index].content}，已取消` });
                this.selfOrderList.splice(index, 1);
              }
              Toast.clear();
              this.$toast('撤销成功');
              return;
            }
            this.$toast(`撤销失败，${res.message}`);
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
  mounted() {
    let that = this;
    this.joinGame();
    that.getGameSpec();
  },
  updated() {},
  beforeDestroy() {
    document.removeEventListener('visibilitychange', this.handleVisible);
    this.$store.dispatch('sendSocketMessage', { type: 'leave_game', user_id: this.userInfo.user_id, game_id: this.game_id });
  },
  components: {
    gameSettingVue,
    tableBetVue,
    quickBetVue,
    creditBetVue,
    guaguaVue,
    resultListVue,
    resultNumVue,
    betDetailVue,
    moreSelectVue,
    playRulesVue,
    trendMapVue,
  },
};
</script>

<style scoped lang="scss">
.bet {
  width: 100%;
  color: #1d2548;
  background-color: #f3f3f6;
}

.bet-top {
  width: 100%;
}
.bet-bottom {
  position: fixed;
  width: 100%;
  bottom: 0;
  z-index: 100;
  background: #ebecf5;
  .talkbet {
    background: #ebecf5;
    z-index: 100;
    padding-left: 0.26667rem;
    padding-right: 0.26667rem;
    box-sizing: border-box;

    .game_betinput {
      margin: 0.18667rem 0.26667rem;
      margin-left: 0;
      margin-right: 0;
      flex: 1;
      height: 1.01333rem;
      line-height: 0.48rem;
      border-radius: 0.50667rem;
      padding: 0.26667rem 0.42667rem;
    }
    .game_betbutton {
      background: #00cafc;
      color: #fff;
      border-radius: 0.50667rem;
      width: 1.6rem;
      height: 1.01333rem;
      margin-top: 0.18667rem;
      margin-left: 0.13333rem;
      text-align: center;
      padding: 0;
    }
  }
  .talkbottom {
    div {
      width: 25%;
      text-align: center;
      color: #878b97;
      font-size: 0.26667rem;
      img {
        width: 0.53333rem;
      }
    }
  }
  .disabled-bottom {
    pointer-events: none !important;
    background-color: #ebecf5 !important;
    opacity: 0.8;
  }
}

.bet .bet-scroll {
  overflow: scroll;
}

.bet .bet-scroll,
.bet .bet-scroll .topArea {
  background-color: #fff;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
}

.bet .bet-scroll .topArea {
  border-radius: 0.13333rem;
  box-sizing: border-box;
  padding-top: 0.42667rem;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  color: #fff;
}

.bet .card_top {
  height: 1.6rem;
}

.bet .card_top,
.bet .card_top .card_top_left {
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.bet .card_top .card_top_left {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  font-size: 0.37333rem;
}

.bet .card_top .card_top_left img {
  height: 0.42667rem;
  width: 0.42667rem;
  box-sizing: border-box;
}

.bet .card_top .card_top_left span {
  margin-left: 0.18667rem;
}

.bet .card_bottom {
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  -ms-flex-pack: justify;
  justify-content: space-between;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
  height: 2.02667rem;
}

.bet .card_bottom,
.bet .card_bottom .account_money {
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
}

.bet .card_bottom .account_money {
  -webkit-box-orient: vertical;
  -webkit-box-direction: normal;
  -webkit-flex-direction: column;
  -ms-flex-direction: column;
  flex-direction: column;
}

.bet .card_bottom .account_money span {
  font-size: 0.42667rem;
  font-weight: 500;
}

.bet .card_bottom .take_back {
  width: 2.26667rem;
  height: 0.64rem;
  background: hsla(0, 0%, 100%, 0.3);
  border-radius: 2.66667rem;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  -webkit-align-items: center;
  -ms-flex-align: center;
  align-items: center;
}

.bet .card_bottom .take_back img {
  width: 0.4rem;
  height: 0.4rem;
  margin-right: 0.05333rem;
}

.bet .bet-head {
  height: 1.333rem;
  // line-height: 1.333rem;
  background: linear-gradient(90deg, #01d1ff, #0aabff);
  padding: 0 0.46667rem;
  color: #fff;
  display: flex;
  -webkit-box-pack: justify;
  -webkit-justify-content: space-between;
  justify-content: space-between;
  -ms-flex-align: center;
  align-items: center;
}

.bet .bet-head img {
  height: 0.88rem;
  border-radius: 0.53333rem;
  margin-top: 0.13333rem;
}
.bet .bet-details img {
  width: 0.45333rem;
  margin-right: 0.37333rem;
  height: 100%;
  border-radius: 0;
}

.bet .bet-head .bet-head-text {
  font-size: 0.48rem;
  margin-left: 0.26667rem;
  color: #fff;
}

.bet .bet-head .bet-details {
  font-size: 0.4rem;
  color: #1d2548;
}
.bet .bet-game-day {
  height: 1.85333rem;
  font-size: 0.32rem;
  border-bottom: 0.02667rem solid #cdd1df;
  display: -webkit-box;
  display: -webkit-flex;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-pack: center;
  -webkit-justify-content: center;
  -ms-flex-pack: center;
  justify-content: center;
}
.bet .day {
  color: #68a6f7;
}
.bet-game-day .timeDiff {
  font-size: 0.37333rem;
  height: 0.58667rem;
  line-height: 0.58667rem;
  background: #545974;
  border-radius: 0.10667rem;
  color: #fff;
  padding: 0.04133rem 0.27333rem;
  margin-top: 4px;
}
.timeDiff .cutdown {
  line-height: 0.58667rem;
  color: #fff;
}
.bet-game-day .userwalt {
  padding: 4px 0;
  margin-top: 4px;
  font-size: 14px;
}
.bet-top .active-game-reault {
  height: 60px;
  min-height: 1.3333rem;
  position: relative;
  .show-lottery-down {
    width: 0.29333rem;
    margin-left: 0.93333rem;
    transform: rotate(90deg);
    position: relative;
    bottom: 6px;
  }
  .show-lottery-top {
    transform: rotate(270deg);
    bottom: -4px;
  }
}
.bet-top .user-order {
  background: #fff;
  border-top: 0.02667rem solid #cdd1df;
  position: absolute;
  width: 100%;
  z-index: 100;
  .user-order-item {
    min-height: 40px;
    line-height: 40px;
    display: flex;
    justify-content: space-between;
    padding: 0 0.4rem;
    .fild {
      background: #00bfff;
      color: #fff;
      width: 0.633333rem;
      height: 0.43333rem;
      text-align: center;
      padding: 0.05 0.2rem;
      padding: 0.1rem;
      border-radius: 5px;
    }
    .mount {
      color: #f5455a;
    }
    .cancel-item {
      width: 60px;
      text-align: right;
      line-height: 1;
      img {
        width: 0.4rem;
        height: 0.4rem;
      }
    }
  }
  .user-order-total {
    padding: 0 0.4rem;
    height: 50px;
    border-top: 0.02667rem solid #cdd1df;
    .cancel-btn {
      color: #00bfff;
      font-size: 14px;
      font-weight: bold;
      width: 60px;
    }
  }
  .user-order-toggle {
    position: absolute;
    bottom: -0.74667rem;
    left: 50%;
    width: 2.66667rem;
    height: 0.74667rem;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    background: #08b0fe;
    border-radius: 0 0 0.16rem 0.16rem;
    transform: translateX(-50%);
  }
}
.active-game-reault .game-result-num {
  color: #fff;
  display: flex;
  line-height: 1;
  padding-left: 10px;
  span {
    width: 0.53333rem;
    height: 0.53333rem;
    display: block;
    line-height: 0.53333rem;
    border-radius: 9999px;
    text-align: center;
    font-size: 14px;
  }
  i {
    margin: 0 0.13333rem;
    font-style: normal;
    line-height: 0.53333rem;
  }
}
.game-result-num .blue-num {
  background-color: #00bfff;
}
.game-result-num .resultNum {
  background-color: #f5455a;
  margin-right: 0.4rem;
}

.bet .new-bet-nums {
  font-size: 0.37333rem;
  text-align: left;
  color: #1d2548;
  line-height: 0.37333rem;
  height: 0.37333rem;
  margin-left: 0.42667rem;
  box-sizing: border-box;
  font-weight: 500;
}

.bet .new-bet-nums img {
  width: 0.37333rem;
  height: 0.37333rem;
}

.mask:after {
  content: '';
  background: hsla(0, 0%, 100%, 0.5);
  position: absolute;
}

.vue-slim-scroll {
  width: 100%;
  height: 100%;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
  .wrap-scroll {
    height: calc(100vh - 190px);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    border: 1px solid #eee;
  }
}

.wrap-scroll .message-left {
  position: relative;
  margin: 0.45333rem 0.37333rem;
}
.wrap-scroll .message-center-info {
  color: #545974;
  text-align: center;
  padding: 0.26667rem 0;
}
.wrap-scroll .message-right {
  justify-content: end !important;
  flex-direction: row-reverse;
}
.message-left-head {
  position: relative;
  .van_img {
    width: 1.06rem;
    height: 1.06rem;
    background: #999db2;
    overflow: hidden;
    border-radius: 50%;
    img {
      width: 100%;
      height: 100%;
    }
  }
}
.message-left-head .vip {
  position: absolute;
  top: 36px;
  z-index: 99;
  span {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 44px;
    height: 18px;
    background: burlywood;
    border-radius: 6px;
    color: #fff;
    font-size: 14px;
    letter-spacing: 3px;
  }
}
.message-details {
  margin-left: 14px;
}
.mr-14 {
  margin-right: 14px;
}
.message-details .message-talk-ico {
  width: 0.26667rem;
  height: 1px;
  img {
    width: 0.16rem;
    margin-left: -8px;
    top: 0.6rem;
    position: relative;
  }
  .right-zui {
    top: 1rem;
    left: 4.95rem;
    margin-left: -14px;
    transform: rotate(180deg);
  }
}
.message-details .message-center {
  font-size: 0.37333rem;
  padding: 0.26667rem 0.26667rem;
  background: #fff;
  border-radius: 0.26667rem;
  font-family: PingFang-SC-Medium;
  word-wrap: break-word;
  display: block;
  float: left;
  .top-title {
    height: 0.85333rem;
    background: #09b0ff;
    border-radius: 0.13333rem 0.26667rem 0 0;
    padding-left: 0.26667rem;
    font-size: 0.37333rem;
    font-family: PingFang SC-Medium, PingFang SC;
    font-weight: 500;
    color: #fff;
    line-height: 0.85333rem;
  }
  .message-list {
    border-radius: 0.13333rem;
    width: 6.58667rem;
    padding-bottom: 0.13333rem;
    min-height: 50px;
    p {
      margin: 0;
      margin-top: 0.26667rem;
      margin-bottom: 0.26667rem;
      padding-left: 0.26667rem;
      padding-right: 0.26667rem;
    }
  }
  .message-bet-result {
    height: 1.68rem;
    background: #fff;
    border-radius: 0 0 0.26667rem 0.26667rem;
    position: relative;
    width: 6.58667rem;
  }
  .isrobot-reply {
    width: 6.5rem;
    height: 0.8rem;
    line-height: 0.8rem;
    .date {
      font-size: 14px;
      span {
        color: #01d1ff;
        padding: 0 4px;
      }
    }
    span {
      font-size: 14px;
    }
  }
  .reply-user {
    color: #01d1ff;
    font-size: 14px;
    padding-top: 0.3rem;
    display: flex;
  }
  .message-reply-order {
    height: 0.7rem;
    line-height: 0.7rem;
    padding: 0 0.2rem;
    span {
      font-size: 14px;
    }
  }
}
.message-details .right-content {
  float: inline-end;
  width: 4rem;
  background: #0aabff;
  color: #fff;
  overflow: hidden;
}
.right-content::before {
  content: '';
  position: absolute;
  right: 50px;
  top: 26px;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 6px 8px 6px 0;
  border-color: transparent #0aabff transparent transparent;
  transform: rotate(48deg);
}

.message-top {
  line-height: 0rem;
  margin-bottom: 0.3233rem;
  position: relative;
  span {
    position: relative;
    top: -0.05333rem;
    color: #878b97;
    margin-left: 0.21333rem;
  }
}

.fadeIn {
  display: block;
}

.down {
  bottom: -50%;
}

.tableBet {
  height: 13.2rem;
}
.miswitchwindow {
  width: 100%;
  position: relative;
  min-height: 3.4rem;
  z-index: 100;
  background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
  background: linear-gradient(90deg, #01d1ff, #0aabff);
  .miswitchwindow_inner {
    margin: 0 auto;
    width: 9.46667rem;
    height: 2.93333rem;
    background: #fff;
    border-radius: 0.21333rem;
    padding-top: 0.4rem;
    padding-right: 0.56rem;
    box-sizing: border-box;
    .topbox {
      .left_text {
        width: 3.70667rem;
      }
      .right_text {
        flex: 1;
      }
      .normal {
        font-size: 0.32rem;
        font-family: PingFang SC;
        font-weight: 500;
        color: #000;
      }
      .blue {
        color: #68a6f7;
      }
    }
    .bottom_text {
      margin-top: 0.34667rem;
      .left_box {
        width: 3.70667rem;
        .time {
          font-size: 0.37333rem;
          height: 0.58667rem;
          line-height: 0.58667rem;
          background: #545974;
          border-radius: 0.10667rem;
          color: #fff;
          padding: 0.04133rem 0.27333rem;
          box-sizing: inherit;
        }
        .cutdown {
          line-height: 0.58667rem;
          color: #fff;
        }
        .refresh {
          font-size: 0.32rem;
          font-family: PingFang SC;
          color: #68a6f7;
          margin-top: 0.4rem;
        }
      }
      .guaguaCtBox {
        width: 5.46667rem;
        height: 1.6rem;
        background: #ecebf3;
        border: 0.02667rem solid #c3c1d1;
        border-radius: 0.13333rem;
        font-size: 0.32rem;
        font-family: PingFang SC;
        font-weight: 500;
        color: #b7bace;
      }
    }
  }
}
.flowhistory {
  width: 7.46667rem;
  background: #fff;
  border-radius: 0.24rem;
}
.gameHistory {
  position: absolute;
  top: 4.8rem;
  background: rgba(0, 0, 0, 0.3) !important;
  z-index: 999;
}
.showWinPop {
  position: absolute;
  top: 0rem;
  background: rgba(0, 0, 0, 0.3) !important;
  z-index: 9999;
  .win-pop {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    .win-img {
      width: 100%;
      height: 10rem;
      position: relative;
    }
    .win-money {
      position: absolute;
      margin-top: 0.85rem;
      color: red;
      font-size: 24px;
    }
  }
}
</style>

<style>
.game_betinput ::placeholder {
  text-align: center;
}
.game_betinput .van-field__control {
  font-size: 14px;
}
.game_betbutton .van-button__text {
  font-size: 14px;
}
</style>
