<template>
  <div class="quickbet">
    <div class="top">
      <div class="betContent dlfex-j-c">
        <van-field type="textarea" rows="1" :autosize="{ maxHeight: 100, minHeight: 28 }" class="betInput" disabled :style="{ minHeight: '30px' }" v-model="betContentValue" label="" placeholder="请编辑下注内容">
          <template #right-icon>
            <!-- <van-icon name="warning-o" size="20" color="#ee0a24" /> -->
            <van-icon name="clear" size="21" color="#adb4be" @click="clearEvent()" />
          </template>
        </van-field>
      </div>
    </div>
    <div class="top-nums dlfex">
      <div class="prev dlfex-j-c" @click="swiperChange('prev')">
        <img src="/static/img/game28/arrow-left.png" alt="" />
      </div>
      <van-swipe class="top-nums-swipe" ref="vantSwiper" :autoplay="0" indicator-color="white">
        <van-swipe-item class="top-nums-swipe-list dlfex" style="width: 315px" v-for="(i, index) in numList" :key="index">
          <div v-for="(o, s) in i.swiperList" :key="s" @click="setSwiperNum(o.txt)">
            <p class="txt-label">{{ o.txt }}</p>
            <p>{{ o.radio }}</p>
          </div>
        </van-swipe-item>
      </van-swipe>
      <div class="next dlfex-j-c" @click="swiperChange('next')">
        <img src="/static/img/game28/arrow-right.png" alt="" />
      </div>
    </div>
    <div class="bet-text dflex-j-s">
      <div class="bet-button-1 cancel oth-btn">取消下注</div>
      <div class="bet-button-2 textchange" @click="changeBetContent(0, '豹子')">
        <p>豹子</p>
        <p>{{ bet_spec['豹子'] }}</p>
      </div>
      <div class="bet-button-2 textchange" @click="changeBetContent(0, '顺子')">
        <p>顺子</p>
        <p>{{ bet_spec['顺子'] }}</p>
      </div>
      <div class="bet-button-2 textchange" @click="changeBetContent(0, '对子')">
        <p>对子</p>
        <p>{{ bet_spec['对子'] }}</p>
      </div>
      <div class="bet-button-1 oth-btn" style="line-height: 42px" @click="delEvent()">
        <img src="/static/img/game28/kt_del.png" style="margin-top: 10px" />
      </div>
    </div>
    <div class="bet-text dflex-j-s">
      <div class="bet-content dflex-f-w">
        <div v-for="(i, index) in compositeList" :key="index" :class="{ onlyNum: !i.radio }" @click="changeBetContent(index, i.text)">
          {{ i.radio ? '' : i.text }}
          <p v-if="i.radio">{{ i.text }}</p>
          <p v-if="i.radio">{{ i.radio }}</p>
        </div>
      </div>
    </div>
    <div class="bet-text dflex-j-s">
      <div class="bet-button-1 oth-btn lineHeight20" @click="appendSpace()">
        空格
        <img src="/static/img/game28/space.png" style="position: absolute; margin-top: 25px; left: 29px" />
      </div>
      <div class="bet-button-2 textchange" @click="changeBetContent(0, '龙')">
        <p>龙</p>
        <p>{{ bet_spec['龙'] }}</p>
      </div>
      <div class="bet-button-2 textchange" @click="changeBetContent(0, '虎')">
        <p>虎</p>
        <p>{{ bet_spec['虎'] }}</p>
      </div>
      <div class="bet-button-2 textchange" @click="changeBetContent(0, '豹')">
        <p>豹</p>
        <p>{{ bet_spec['豹'] }}</p>
      </div>
      <div class="bet-button-1 bet-confirm" @click="platBet()">确认下注</div>
    </div>
  </div>
</template>
<script>
import { compositeList } from '@/constants/betStaticList';
import { Toast } from 'vant';
import { mapState } from 'vuex';
export default {
  props: {
    bet_spec: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      betContentValue: '',
      activeNum: '-1',
      activeSwiperNum: -1,
      compositeList,
      numList: [
        {
          swiperList: [
            { txt: 0, radio: '300.00' },
            { txt: 1, radio: '100.00' },
            { txt: 2, radio: '80.00' },
            { txt: 3, radio: '50.00' },
            { txt: 4, radio: '40.00' },
            { txt: 5, radio: '30.00' },
          ],
          type: 1,
        },
        {
          swiperList: [
            { txt: 6, radio: '20.00' },
            { txt: 7, radio: '300.00' },
            { txt: 8, radio: '100.00' },
            { txt: 9, radio: '50.00' },
            { txt: 10, radio: '40.00' },
            { txt: 11, radio: '30.00' },
          ],
          type: 2,
        },
        {
          swiperList: [
            { txt: 12, radio: '20.00' },
            { txt: 13, radio: '300.00' },
            { txt: 14, radio: '100.00' },
            { txt: 15, radio: '50.00' },
            { txt: 16, radio: '40.00' },
            { txt: 17, radio: '30.00' },
          ],
          type: 3,
        },
        {
          swiperList: [
            { txt: 18, radio: '20.00' },
            { txt: 19, radio: '300.00' },
            { txt: 20, radio: '100.00' },
            { txt: 21, radio: '50.00' },
            { txt: 22, radio: '40.00' },
            { txt: 23, radio: '30.00' },
          ],
          type: 4,
        },
        {
          swiperList: [
            { txt: 24, radio: '50.00' },
            { txt: 25, radio: '50.00' },
            { txt: 26, radio: '100.00' },
            { txt: 27, radio: '300.00' },
          ],
          type: 4,
        },
      ],
    };
  },
  created() {
    console.log('bet_spec', this.bet_spec);
    this.numList.forEach(item => {
      item.swiperList.forEach(item2 => {
        if (this.bet_spec[item2.txt]) {
          item2.radio = this.bet_spec[item2.txt];
        }
      })
    })
    this.compositeList.forEach(item => {
      if (this.bet_spec[item.text] && item.radio != undefined) {
        item.radio = this.bet_spec[item.text];
      }
    })
    
  },
  computed: {
    ...mapState(['betStatus']),
  },
  watch: {
    betStatus(val) {
      if (val) {
        console.log('用户投注成功清理输入框,关闭快投', val);
        this.clearEvent();
        this.$emit('close');
      }
    },
  },
  methods: {
    changeBetContent(index, val) {
      if (typeof val === 'number') {
        return (this.betContentValue = `${this.betContentValue}${val}`);
      }
      this.appendEvent(`${val}:`);
    },
    clearEvent() {
      this.betContentValue = '';
    },
    delEvent() {
      this.betContentValue = this.betContentValue.slice(0, -1);
    },
    swiperChange(type) {
      this.$refs.vantSwiper[type]();
      return;
    },
    setSwiperNum(num) {
      this.appendEvent(`${num}点`);
    },
    appendEvent(txt) {
      const pre = this.betContentValue ? `${this.betContentValue}|` : '';
      this.betContentValue = `${pre}${txt}`;
    },
    appendSpace() {
      this.betContentValue += ' '; // 直接拼空格
    },
    platBet() {
      let that = this;
      if (!that.betContentValue) return Toast('请输入文字');
      this.$emit('betEvent', { content: that.betContentValue, betType: 4 });
      // that.$apiFun
      //   .post('/api/platBet', {
      //     content: this.betContentValue,
      //     gameRoomId: '3',
      //     betMode: '3',
      //   })
      //   .then(res => {
      //     if (res.code !== 200) {
      //       that.$parent.showTost(0, res.message);
      //     }
      //     if (res.code === 200) {
      //       that.balancelist = res.data;
      //       let balancelist = res.data;
      //       that.balancelist = balancelist;
      //     }
      //   })
      //   .catch(res => {
      //     that.$parent.showTost(0, res.message);
      //   });
    },
  },
};
</script>
<style lang="scss" scoped>
.quickbet {
  padding-bottom: 0.10667rem;
  background: #d5d7dd;
  p {
    margin: 0 0;
  }
}
.top {
  padding: 0.26667rem 0.26667rem;
  background: #ebecf5;
  .betContent {
    border-radius: 0.50667rem;
    overflow: hidden;
    .betInput {
      // width: 8rem;
      // border-radius: 0.53333rem;
      // padding: 0.18667rem 0.32rem;
      min-height: 40px;
    }
  }
}
.top-nums {
  background: #d5d7dd;
  height: 1.25333rem;
  width: 10rem;
  overflow: hidden;
  .prev,
  .next {
    width: 0.85333rem;
    margin: 0;
    padding: 0;
    img {
      width: 0.21333rem;
      height: 0.32rem;
    }
  }
  .top-nums-swipe {
    width: 8.4rem;
    margin: 0 auto;
    .top-nums-swipe-list {
      div {
        width: 1.33333rem;
        margin-top: 0.13333rem;
        height: 0.96rem;
        border-radius: 0.13333rem;
        margin-right: 0.13333rem;
        background: #fff;
        border-bottom: 0.05333rem solid #8c8b8e;
        text-align: center;
      }
      div:active {
        background: #adb4be;
      }

      p {
        font-size: 0.26667rem;
        color: #6d7683;
        line-height: 0.26667rem;
      }
    }
    .top-nums-swipe-list p:first-child {
      font-size: 0.34667rem;
      color: #000;
      line-height: 0.38667rem;
    }
  }
}

.bet-text {
  background: #d0d3dc;
  padding: 0 0.10667rem;
  text-align: center;
  .bet-button-1 {
    width: 1.86667rem;
    display: inline-block;
    line-height: 0.96rem;
    height: 0.96rem;
    border-radius: 0.13333rem;
    font-size: 0.29333rem;
    background: #adb4be;
    border-bottom: 0.05333rem solid #8c8b8e;
    color: #343a52;
    img {
      width: 0.53333rem;
    }
  }
  .bet-button-2 {
    width: 1.86667rem;
    display: inline-block;
    height: 0.96rem;
    border-radius: 0.13333rem;
    background: #fff;
    border-bottom: 0.05333rem solid #8c8b8e;
  }
  .bet-button-2 p:last-child {
    font-size: 0.26667rem;
    color: #6d717c;
    line-height: 0.26667rem;
  }
  .bet-button-2 p:first-child {
    line-height: 0.38667rem;
  }
  .bet-content {
    margin-top: 0.08rem;
    border-radius: 0.13333rem;
    overflow: hidden;
    div {
      height: 1.01333rem;
      width: 1.86667rem;
      border-radius: 0.13333rem;
      line-height: 1.01333rem;
      background: #fff;
      border-bottom: 0.02667rem solid #979ead;
      margin-bottom: 0.05333rem;
      margin-right: 0.10667rem;
      p {
        font-size: 0.26667rem;
        color: #6d717c;
        line-height: 0.26667rem;
      }
      .txt-label {
        font-family: PingFang SC !important;
        color: #000 !important;
        font-size: 0.34667rem !important;
      }
    }
    div:active {
      background: #adb4be;
      opacity: 0.8;
      color: #fff !important;
    }
    div:nth-child(5n) {
      margin-right: 0;
    }
    .onlyNum {
      color: #68a6f7;
      font-size: 0.61333rem;
    }
  }
  .bet-confirm {
    background: #58b7f6;
    color: #fff;
  }
  .bet-confirm:active {
    background: #fff;
    color: #000;
    font-weight: 700;
    // border: 0.01333rem solid #c0c2dd;
  }
  .oth-btn:active {
    background: #ebecf5;
  }
  .textchange:active {
    background: #adb4be;
  }
}

.bet-text p:first-child {
  font-family: PingFang SC;
  color: #000 !important;
  font-size: 0.34667rem !important;
}
</style>
<style>
.betInput .van-field__control {
  font-size: 0.37333rem;
}
</style>
