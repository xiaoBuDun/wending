<template>
  <div class="game_room">
    <div class="top_bar dflex-j-s">
      <img @click="$emit('close')" src="/static/img/arrow-left.png" style="width: 11px; height: 20px" />
      <div class="head-text">{{ '房间设置' }}</div>
      <div></div>
    </div>
    <div class="room_content">
      <div class="room_memeber">
        <div class="room_member_title dflex-j-s">
          <span class="leftext"> 房间成员</span>
          <span class="rightext" @click="showRoomUserPop = true">
            查看更多成员
            <van-icon name="arrow" />
          </span>
        </div>
        <div class="room_memeber_warp dlfex">
          <div class="roomeUser" v-for="(i, indenx) in roomeUserList" :key="indenx">
            <div class="img">
              <img :src="i.pic" alt />
            </div>
            <span>{{ i.nickname }}</span>
            <i v-if="i.type">{{ '客服' }}</i>
          </div>
        </div>
      </div>
      <div class="room_app bg-c-fff">
        <div class="room_app_title">房间应用</div>
        <div class="room_app_content dflex-f-w">
          <div class="room_app_item dlfex-j-c dflex-f-c" v-for="(i, indenx) in roomAppList" :key="indenx" @click="goPath(i)">
            <img :src="i.icon" alt="" class="appImg" />
            <span>{{ i.name }}</span>
          </div>
        </div>
      </div>
      <div class="group_chat">
        <div class="chat_title">聊天设置</div>
        <div class="chat_content">
          <div class="chat_item dflex-j-s">
            <span class="title">游戏音乐</span>
            <van-switch v-model="musicSwitch" @click="changeMusic" active-color="#5bc7f6" size="34" />
          </div>
          <div class="chat_item dflex-j-s">
            <span class="title">冷热统计期数</span>
            <div class="dlfex-c t-center">
              <span :class="{ active: codeCount == 30 }" @click="changeCodecount(30)">30</span>
              <span :class="{ active: codeCount == 50 }" @click="changeCodecount(50)">50</span>
              <span :class="{ active: codeCount == 100 }" @click="changeCodecount(100)">100</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <van-popup style="width: 100%; height: 100%" v-model="showRoomUserPop">
      <roomUserVue @close="showRoomUserPop = false" :roomUser="roomUser" />
    </van-popup>
  </div>
</template>
<script>
import roomUserVue from './roomUser.vue';
import { mapState } from 'vuex';
export default {
  props: {
    gmeStatu: {
      type: Number,
      default: 0,
    },
    gameId: {
      type: String,
      default: '',
    },
  },
  name: 'gameSetting',
  data() {
    return {
      musicSwitch: true,
      showRoomUserPop: false,
      showCreditBet: false,
      roomUser: [],
      isRequest: false,
      codeCount: 30,
      roomAppList: [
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
          icon: '/static/img/game28/Rule.png',
          name: '玩法规则',
          link: '',
          type: 'showRules',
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
      ],
    };
  },
  mounted() {
    this.musicSwitch = this.audioSwitch;
    this.codeCount = this.hotCodeDateCount;
    this.getRoomList();
    console.log('this', this.roomUser);
  },
  computed: {
    ...mapState(['audioSwitch', 'hotCodeDateCount']),
    roomeUserList() {
      const newItem = {
        pic: 'https://cgres2.mydfqz.com/uploads/site_2394_oss/icon/20250721/bf9ca4858b45cc0c6c542b63da2cb7bb.png',
        nickname: '乐娱客服(旺旺3333399)',
        type: '1',
      };
      return [newItem, ...this.roomUser.slice(0, 4)];
    },
  },
  methods: {
    changeMusic() {
      this.musicSwitch = !this.musicSwitch;
      this.$store.commit('CHANGE_AUDIO_SWITCH', this.musicSwitch);
    },
    getRoomList() {
      this.$apiFun.post('/api/game/jnd28/roomList', { game_id: this.gameId }).then(res => {
        this.roomUser = res.data;
      });
    },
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
    changeCodecount(count) {
      if (this.codeCount == count) return;
      this.codeCount = count;
      this.changeCodeActive();
    },
    changeCodeActive() {
      //改变激活的冷热期'
      if (this.isRequest) return;
      let that = this;
      that.$apiFun.post('/api/gameinit', { count: this.codeCount }).then(res => {
        this.$store.dispatch('changeHotCodeDateCount', this.codeCount);
        this.isRequest = false;
      });
    },
    getRoomUser() {},
  },
  components: {
    roomUserVue,
  },
};
</script>
<style lang="scss" scoped>
.game_room {
  width: 100%;
  height: 100vh;
  background: #f1f2f9;
}
.game_room .top_bar {
  height: 1.333rem;
  background: linear-gradient(90deg, #01d1ff, #0aabff);
  padding: 0 0.46667rem;
  border-bottom: 0.02667rem solid #eceff6;
  color: #fff;
}
.top_bar .head-text {
  flex: 1;
  text-align: center;
  font-size: 0.45333rem;
  font-weight: 700;
  color: #fff;
}
.room_content {
  width: 100%;
  height: calc(100vh - 1.36rem);
}
.room_content .room_memeber {
  height: 4.21333rem;
  padding-top: 0.13333rem;
  border-bottom: 0.26667rem solid #f1f2f9;
  background: #fff;
  .room_member_title {
    height: 1.2rem;
    margin: 0.26667rem 0;
    padding: 0 0.4rem;
    .leftext {
      font-size: 0.42667rem;
    }
    .rightext {
      font-size: 0.37333rem;
      color: #878b97;
      i {
        vertical-align: middle;
        margin-left: 0.13333rem;
      }
    }
  }
}
.room_memeber_warp {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}
.room_memeber_warp .roomeUser {
  display: grid;
  place-items: center;

  padding: 6px 8px;
  position: relative;
  .img {
    width: 1.06667rem;
    height: 1.06667rem;
    overflow: hidden;
    background: #aaa;
    border-radius: 50%;
    img {
      width: 100%;
      height: 100%;
    }
  }
  span {
    margin-top: 0.13333rem;
    margin-left: 0.26667rem;
    width: 1.2rem;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  i {
    position: absolute;
    top: 0.72rem;
    right: 0.05333rem;
    padding: 0 0.08rem;
    border-radius: 0.08rem;
    color: #fff;
    font-style: normal;
    background: #f0647d;
  }
}
.room_app {
  .room_app_title {
    padding: 0.4rem 0 0.26667rem 0.4rem;
    font-size: 0.42667rem;
    font-weight: 700;
  }
  .room_app_content {
    margin-bottom: 0.26667rem;
    .room_app_item {
      margin: 0.26667rem 0;
      width: 20%;
      .appImg {
        width: 0.66667rem;
        height: 0.66667rem;
      }
      span {
        margin-top: 0.18667rem;
      }
    }
  }
}
.group_chat {
  .chat_title {
    height: 1.06667rem;
    line-height: 1.06667rem;
    padding-left: 0.4rem;
    font-size: 0.37333rem;
    background: #f1f2f9;
  }
  .chat_content {
    background: #fff;
    padding: 0 0.4rem;
    font-size: 0.42667rem;
    .chat_item {
      height: 1.46667rem;
      border-bottom: 0.02667rem solid #eee;
      .title {
        font-size: 0.42667rem;
      }
      .active {
        color: #fff;
        border: none;
        background: #58b7f6;
      }
    }
    .chat_item:last-child div span {
      width: 1.33333rem;
      height: 0.8rem;
      line-height: 0.8rem;
      margin-left: 0.13333rem;
      border-radius: 0.13333rem;
      border: 0.02667rem solid #d7d8e9;
      font-size: 0.42667rem;
    }
  }
  .chatCell {
    padding: 10px 16px;
  }
}
</style>
