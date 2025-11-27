<template>
  <div class="quickmoney">
    <div class="top dflex-j-s">
      <div class="top-left dflex-f-j" @click="closeEvent()">
        <van-icon class="tablebet-play-icon" name="play" color="#58b7f6" />
        收起
      </div>
      <div class="title dlfex">编辑快捷金额</div>
      <div></div>
    </div>
    <div class="quickMoneyList">
      <div class="itembox" v-for="(i, index) in quickMoneyList" :key="index">
        <div class="quickMoneyItem">
          <input type="number" v-model="i.amonut" @input="e => changeInput(e, index)" pattern="\d*" class="input" />
          <van-icon class="icon-clears" @click="delEvent(index)" v-show="i.amonut != ''" name="clear" size="18" color="#eb5358" />
        </div>
      </div>
    </div>
    <div class="bottomList">
      <div class="setback" @click="recoverEvent">恢复默认</div>
      <div class="save" @click.stop="saveEvent(1)">保存</div>
    </div>
    <div class="finish" @click="saveEvent()">完成</div>
    <van-popup class="saveSurePop" :overlay-class="'van-re-overlays'" v-model="showSurePop" get-container="#app">
      <div class="mark"></div>
      <div class="center_Text">
        <span>有修改的内容未保存</span>
        <span>确定离开吗？</span>
      </div>
      <div class="btnList dflex-s-b">
        <div class="item" @click="showSurePop = false">取消</div>
        <div class="item" @click="leaveEvent()">离开</div>
      </div>
    </van-popup>
  </div>
</template>
<script>
import { mapState } from 'vuex';
export default {
  data() {
    return {
      quickMoneyList: [],
      showSurePop: false,
      defaultAmontList: [10, 50, 100, 500],
    };
  },
  computed: {
    ...mapState(['creditQuickMoneyList']),
  },
  watch: {
    creditQuickMoneyList: {
      immediate: true,
      handler(val) {
        this.quickMoneyList = JSON.parse(JSON.stringify(val));
        this.quickMoneyList = this.quickMoneyList.map(e => {
          return {
            isSave: 1,
            amonut: e,
            defaultAmont: e,
          };
        });
        console.log('this.quickMoneyList', this.quickMoneyList);
      },
    },
  },
  methods: {
    delEvent(index) {
      this.$set(this.quickMoneyList[index], 'amonut', '');
      this.$set(this.quickMoneyList[index], 'isSave', 0);
    },
    changeInput(e, index) {
      this.$set(this.quickMoneyList[index], 'isSave', 0);
      console.log('改变索引', index);
    },
    closeEvent() {
      const list = this.quickMoneyList.filter(e => e.isSave === 0);
      if (list.length) {
        return (this.showSurePop = true);
      }
      this.$emit('close');
    },
    leaveEvent() {
      this.quickMoneyList = this.quickMoneyList.map(e => ({
        ...e,
        isSave: 1,
        amonut: e.defaultAmont,
      }));
      this.$emit('close');
      this.$nextTick(() => {
        this.showSurePop = false;
      });
    },
    recoverEvent() {
      const newList = this.quickMoneyList.map((item, idx) => ({
        ...item,
        amonut: this.defaultAmontList[idx], // 金额
        defaultAmont: this.defaultAmontList[idx],
        isSave: 0,
      }));

      this.quickMoneyList = newList;
      this.$store.dispatch('changeCreditQuickMoneyList', this.defaultAmontList);
      this.$toast('已恢复默认值');
    },
    saveEvent(isCommit) {
      this.quickMoneyList = this.quickMoneyList.map(e => ({
        ...e,
        isSave: 1,
      }));
      if (isCommit) {
        const list = this.quickMoneyList.map(e => e.amonut);
        this.$store.dispatch('changeCreditQuickMoneyList', list);
      }
      this.$emit('close');
    },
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
.quickMoneyList {
  display: flex;
  justify-content: space-around;
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
  .itembox {
    position: relative;
    .quickMoneyItem {
      width: 2.10667rem;
      height: 0.93333rem;
      line-height: 0.93333rem;
      background: #fff;
      font-size: 0.37333rem;
      font-family: PingFang SC;
      font-weight: 700;
      color: #000;
      text-align: center;
      padding: 0 !important;
      border: 0.02667rem solid #bcd9ff;
      box-shadow: 0 0.02667rem 0.08rem 0 rgba(66, 82, 90, 0.37);
      border-radius: 0.13333rem;
      input {
        text-align: center;
        font-size: 0.37333rem;
        font-family: PingFang SC;
        font-weight: 700;
        width: 2.10667rem;
        height: 0.93333rem;
        display: block;
        box-sizing: border-box;
        width: 100%;
        margin: 0;
        padding: 0;
        color: #323233;
        line-height: inherit;
        background-color: transparent;
        border: 0;
        resize: none;
      }
      .icon-clears {
        position: absolute;
        top: -5px;
        right: -2px;
      }
    }
  }
}
.bottomList {
  display: flex;
  justify-content: center;
  font-size: 0.42667rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #fff;
  line-height: 1.28rem;
  padding-bottom: 0.53333rem;
  text-align: center;
  .setback {
    width: 3.38667rem;
    height: 1.28rem;
    background: url(/static/img/game28/huifu.png) no-repeat;
    background-size: cover;
  }
  .save {
    width: 5.52rem;
    height: 1.28rem;
    margin-left: 0.26667rem;
    background: url(/static/img/game28/save-btn.png) no-repeat;
    background-size: cover;
  }
}
.finish {
  height: 1.17333rem;
  display: flex;
  justify-content: flex-end;
  background: #f0f1f2;
  text-align: center;
  font-size: 0.4rem;
  font-family: PingFang SC;
  font-weight: 700;
  color: #3478f6;
  align-items: center;
  padding-right: 0.4rem;
}
.saveSurePop {
  width: 7.2rem;
  background: #fff;
  border-radius: 0.24rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  .mark {
    width: 3.73333rem;
    height: 0.16rem;
    background: linear-gradient(90deg, #01d1ff, #0aabff);
    border-radius: 0 0 0.05333rem 0.05333rem;
  }
  .center_Text {
    font-family: PingFang SC;
    font-weight: 500;
    color: #000;
    line-height: 0.56rem;
    margin-top: 0.96rem;
    display: flex;
    flex-direction: column;
    margin-bottom: 0.93333rem;
    text-align: center;
    span {
      font-size: 0.37333rem;
    }
  }
  .btnList {
    border-top: 0.02667rem solid #cdd1df;
    width: 100%;
    .item {
      flex: 1;
      height: 1.2rem;
      font-size: 0.45333rem;
      font-family: PingFang SC;
      font-weight: 500;
      color: #000;
      text-align: center;
      line-height: 1.2rem;
    }
    .item:last-child {
      border-left: 0.02667rem solid #cdd1df;
      color: #68a6f7;
    }
  }
}
</style>
<style>
.van-re-overlays {
  background-color: rgba(0, 0, 0, 0.3) !important;
}
</style>
