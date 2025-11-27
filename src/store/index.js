import Vue from 'vue'
import Vuex from 'vuex'
import SocketClient from '@/utils/websocket'
import { loadFromStorage ,saveToStorage} from "@/utils/storage";

Vue.use(Vuex)
let userInfo = JSON.parse(localStorage.getItem('userInfo')) || {};
let token = sessionStorage.getItem("token") || '';
let appInfo = JSON.parse(localStorage.getItem('appInfo')) || {};
let messageNum = token ? localStorage.getItem("messageNum") || 0 : 0;
let betSurePop = loadFromStorage("betSurePop") == true
let historyBetMoney = loadFromStorage('historyBetMoney') || 10
let hotCodeDateCount = loadFromStorage('hotCodeDateCount') || 30
let setChipAmountlistInfo = loadFromStorage('setChipAmountlistInfo') || {
        hasSet: [1, 5, 10, 50, 100, 500],
        notSet: [1000, 2000, 3000, 5000, 10000, 50000]
}
let creditQuickMoneyList = loadFromStorage('creditQuickMoneyList') || [
  10,50,100,500
]

  //筹码金额设置obj
export default new Vuex.Store({
  //state存放状态,
  state: {
    userInfo,
    token,
    messageNum,
    appInfo,
    codeHotPop:false,
    overduePop:false,
    loginStatus:false,
    historyBetMoney,
    betSurePop,
    setChipAmountlistInfo,
    creditQuickMoneyList,
    audioSwitch:true,
    hotCodeDateCount,
    bannerList: [],
    realbetList: [],
    jokerList: [],
    gamingList: [],
    sportList: [],
    lotteryList: [],
    conciseList: [],
    socket: null,          // SocketClient 实例
    socketReady: false ,    // 是否已连接
    clientId:null,
    socketData:{},
    cancelOrder:{},
    betStatus:false,
    currentGameInfo:{}
  },
  //getter为state的计算属性
  getters: {

  },
  //mutations可更改状态的逻辑，同步操作
  mutations: {
    changGameList(state) {
      let bannerList = localStorage.getItem('bannerList') ? JSON.parse(localStorage.getItem('bannerList')) : [];
      state.bannerList = bannerList;
      let realbetList = localStorage.getItem('realbetList') ? JSON.parse(localStorage.getItem('realbetList')) : [];
      state.realbetList = realbetList;
      let jokerList = localStorage.getItem('jokerList') ? JSON.parse(localStorage.getItem('jokerList')) : [];
      state.jokerList = jokerList;
      let gamingList = localStorage.getItem('gamingList') ? JSON.parse(localStorage.getItem('gamingList')) : [];
      state.gamingList = gamingList;
      let sportList = localStorage.getItem('sportList') ? JSON.parse(localStorage.getItem('sportList')) : [];
      state.sportList = sportList;
      let lotteryList = localStorage.getItem('lotteryList') ? JSON.parse(localStorage.getItem('lotteryList')) : [];
      state.lotteryList = lotteryList;
      let conciseList = localStorage.getItem('conciseList') ? JSON.parse(localStorage.getItem('conciseList')) : [];
      state.conciseList = conciseList;

    },
    changUserInfo(state) {
      let userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : {};
      state.userInfo = userInfo;
    },
    changToken(state) {
      state.token = sessionStorage.getItem('token') || '';
    }
    , changMessageNum(state) {
      let show = localStorage.getItem('show');
      state.messageNum = show ? 0 : localStorage.getItem('messageNum');
    }
    , changappInfo(state) {
      let appInfo = JSON.parse(localStorage.getItem('appInfo'))
      state.appInfo = appInfo;
    },
    CHANGE_AUDIO_SWITCH(state,data){
      state.audioSwitch = data
    },
    CHANGEBETMONEY(state,data){
      state.historyBetMoney = data
    },
    CHANGE_BET_SURE_POP(state, data) {
    state.betSurePop = data
    },
    SET_SOCKET(state, instance) {
      state.socket = instance
    },
    SET_SOCKET_READY(state, flag) {
      state.socketReady = flag
    },
    SET_CLIENT_ID(state, id) { 
      state.clientId = id 
    },
    SET_SOCKET_DATA(state, data){
      state.socketData = data
    },
    SET_LOGIN_STATUS(state, data){
      state.loginStatus =data
    },
    SET_CODEHOT_POP(state, data){
      state.codeHotPop =data
    },
     SET_OVERDUCE_POP(state, data){
      state.overduePop =data
    },
    SET_HOTCODEDATE_COUNT(state,data){
      state.hotCodeDateCount = data
    },
    SET_BET_STATUS(state,data){
      state.betStatus = data
    },
    SET_CHIPAMOUNTLIST_INFO(state,data){
      state.setChipAmountlistInfo = data
    },
    SET_CANCEL_ORDER(state,data){
      state.cancelOrder = data
    },
    SET_CURRENT_GAME_INFO(state,data){
      state.currentGameInfo = data
    },
    SET_CREDICTQUICK_MONEY(state,data){
      state.creditQuickMoneyList = data
    }
    
  },
  //提交mutation，异步操作
  actions: {
    /* 初始化 WebSocket 并注册全局事件 */
    initSocket({ commit, dispatch }, url) {
      const instance = SocketClient.getInstance(url, {
        reconnectMax: 5,
        reconnectGap: 3000,
        heartbeatGap: 30000
      })
      console.log("instance",instance);
      

      // 监听一次即可，后续所有页面通过 vuex 复用
      instance.on('open', () => {
        commit('SET_SOCKET_READY', true)
        console.log('[Store] WebSocket 已连接')
      })
      instance.on('close', () => {
        commit('SET_SOCKET_READY', false)
        console.log('[Store] WebSocket 已断开')
      })
      instance.on('message', payload => {
        // 可以统一分发到 Vuex 的 mutation，也可以 bus 抛给组件
        dispatch('onSocketMessage', payload)
      })

      commit('SET_SOCKET', instance)
      return instance.connect() // 返回 Promise，方便外部 .then
    },

    /* 统一收消息入口 */
    onSocketMessage:({ commit,state }, raw) =>{
      let data
      try { data = JSON.parse(raw) } catch (e) { data = raw }
   
      // console.log("data接受socket",data);
       /*  保存 clientId */
      if (data.type === 'welcome' && data.client_id) {
       return  commit('SET_CLIENT_ID', data.client_id)
      }
      if(data.type === 'pong' || data.type === 'login_success') return
     commit('SET_SOCKET_DATA',data)
      // 每秒几千条数据再使用$bus 直接抛全局事件，组件内可监听
      // Vue.prototype.$bus.$emit('socket:message', data) 
    },

    /* 向 socket 发送数据（组件内直接调用） */
    sendSocketMessage({ state }, data) {
      if (!state.socketReady) {
        console.warn('[Store] 尚未连接，发送失败')
        return false
      }
      return state.socket.send({...data,client_id:state.clientId})
    },

    /* 手动关闭 */
    closeSocket({ state, commit }) {
      state.socket && state.socket.close()
      commit('SET_SOCKET_READY', false)
    },
    changeBetSurePop({ commit }, data) {
      localStorage.setItem('betSurePop', data ? true: false)
      commit('CHANGE_BET_SURE_POP', data)
    },
    changeHistoryBetMoney({ commit }, data) {
      localStorage.setItem('historyBetMoney', data)
      commit('CHANGEBETMONEY',data)
    },
    changeHotCodeDateCount({ commit },data) {
      localStorage.setItem('hotCodeDateCount', data)
      commit('SET_HOTCODEDATE_COUNT',data)
    },
    changeSetChipAountlistInfo({ commit },data) {
      const _data = data ? data : {
        hasSet: [1, 5, 10, 50, 100, 500],
        notSet: [1000, 2000, 3000, 5000, 10000, 50000],
      }
      saveToStorage("setChipAmountlistInfo",_data)
      commit('SET_CHIPAMOUNTLIST_INFO',_data)
    },
    changeCreditQuickMoneyList({ commit },data){
      saveToStorage("creditQuickMoneyList",data)
      commit('SET_CREDICTQUICK_MONEY',data)
    }

  },
  // 将store模块化
  modules: {
  },
  
})
