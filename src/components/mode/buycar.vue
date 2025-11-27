<template>
  <div class="buycar">
    <div class="top dflex-j-s">
      <div class="top-left dflex-f-j" @click="$emit('close')">
        <van-icon class="tablebet-play-icon" name="play" color="#58b7f6" />
        收起
      </div>
      <div class="title dlfex">购彩篮</div>
      <div style="font-size: 0.37333rem; color: #8d949e" @click="clearEvent()">清空</div>
    </div>
    <div class="content">
      <div class="cont_item dflex-j-s" v-for="(i, index) in allBetList" :key="index">
        <div>
          <p>{{ i.value }}</p>
        </div>
        <input type="number" v-model="i.count" pattern="\d*" class="input" />
        <van-icon name="delete" size="28" color="gray" @click="delEvent(index)" />
      </div>
    </div>
    <div class="flooter dflex-j-s">
      <div>
        <p>
          共 <i>{{ allBetList.length }}</i
          >单， 合计 <i>{{ totalMoney }}</i> 元
        </p>
        <p>
          余额: <i>{{ userInfo.balance }}</i>
        </p>
      </div>
      <button @click="betHandle">立即投注</button>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex';
export default {
  props: {
    betList: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  data() {
    return {
      allBetList: [],
    };
  },
  watch: {
    betList: {
      handler(newVal) {
        console.log('数组存在变化', newVal);
        if (newVal.length > 0) {
          const list = JSON.parse(JSON.stringify(newVal));
          this.allBetList = [...this.allBetList, ...list];

          const uniqueArr = [...new Map(this.allBetList.map(item => [item.uid, item])).values()];
          this.allBetList = uniqueArr;
        }
      },
      immediate: true,
      deep: true,
    },
  },
  computed: {
    ...mapState(['userInfo']),
    totalMoney() {
      return this.allBetList.reduce((s, v) => s + (Number(v.count) || 0), 0);
    },
  },
  methods: {
    betHandle() {
      if (this.totalMoney > this.userInfo.balance) {
        this.$toast('余额不足');
        return;
      }
      this.$emit('confirm');
      this.clearEvent();
    },
    clearEvent() {
      this.allBetList = [];
      this.$emit('clear');
      this.$emit('close');
    },
    delEvent(index) {
      this.allBetList.splice(index, 1);
      this.$emit('delEvent', this.allBetList);
    },
  },
};
</script>
<style lang="scss" scoped>
.top {
  padding: 0 0.28rem 0 0.26667rem;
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
.content {
  padding: 0.13333rem;
  padding-top: 0;
  height: 9.73333rem;
  overflow-y: scroll;
  .cont_item {
    width: 100%;
    height: 1.46667rem;
    border-bottom: 0.01333rem solid #e6e8ef;
    padding: 0 0.13333rem;
    box-sizing: border-box;
    div {
      width: 35%;
      text-align: left;
      padding-left: 0.13333rem;
    }
    .input {
      width: 2rem;
      height: 0.8rem;
      border-radius: 0.13333rem;
      background-color: #f1f2f9;
      border: 0.01333rem solid #cfd1e5;
      text-align: center;
      font-size: 0.4rem;
      margin-left: -2.26667rem;
    }
  }
}
.flooter {
  height: 1.89333rem;
  padding: 0.4rem;
  background: #f1f2f9;
  position: fixed;
  bottom: 0;
  width: 100%;
  box-sizing: border-box;
  div {
    font-size: 0.34667rem;
    p {
      margin: 0 0 !important;
      font-size: 14px;
      i {
        color: #e57461;
        font-style: normal;
      }
    }
  }
  button {
    width: 2.66667rem;
    height: 1.2rem;
    border: none;
    border-radius: 0.26667rem;
    color: #fff;
    font-size: 0.37333rem;
    background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
    background: linear-gradient(90deg, #01d1ff, #0aabff);
  }
}
</style>
