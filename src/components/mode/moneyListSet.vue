<template>
  <div class="moneylist-set">
    <div class="head">
      <van-nav-bar class="heade-bar" left-arrow @click-left="backEvent()">
        <template #title>
          <div class="head_title">设置筹码金额</div>
        </template>
        <template #left>
          <van-icon name="arrow-left" size="20" color="#fff" />
        </template>
        <template #right>
          <div class="head_right" @click="recoverEvent">恢复默认</div>
        </template>
      </van-nav-bar>
    </div>
    <p class="header-tip">
      <span>设置上场筹码{{ canSelect }}</span>
    </p>
    <div class="moneylist dlfex">
      <span v-for="(i, index) in setMoneyListObj.hasSet" :key="index" class="select-money">
        {{ changeName(i) }}
        <van-icon name="clear" color="#8389a5" @click="delEvent(index)" />
      </span>
    </div>
    <p style="padding-left: 10px">未上场筹码</p>
    <div class="moneylist dflex-f-w">
      <span v-for="(i, index) in setMoneyListObj.notSet" :key="index" @click="setIndexEvent(index)" class="select-money notset">
        {{ changeName(i) }}
      </span>
    </div>
  </div>
</template>
<script>
import { mapState } from 'vuex';
export default {
  data() {
    return {
      setMoneyListObj: {},
    };
  },
  computed: {
    ...mapState(['setChipAmountlistInfo']),
    canSelect() {
      const len = 6 - this.setMoneyListObj.hasSet.length;
      return `(可添加${len})`;
    },
  },
  watch: {
    setChipAmountlistInfo: {
      immediate: true,
      handler(val) {
        this.setMoneyListObj = JSON.parse(JSON.stringify(val));
      },
    },
  },
  methods: {
    changeName(price) {
      if (price === '梭哈') return '梭哈';
      return price >= 1000 ? price / 1000 + 'k' : price;
    },
    recoverEvent() {
      console.log('重置');
      this.$store.dispatch('changeSetChipAountlistInfo', '');
    },
    backEvent() {
      if (this.setMoneyListObj.hasSet.length < 6) {
        return this.$toast('上场筹码少于6个');
      }
      this.$emit('close');
    },
    delEvent(idx) {
      const { hasSet, notSet } = this.setMoneyListObj;
      notSet.push(hasSet.splice(idx, 1)[0]);
    },
    setIndexEvent(idx) {
      const { hasSet, notSet } = this.setMoneyListObj;
      if (hasSet.length >= 6) {
        return this.$toast('最多6个上场筹码');
      }
      hasSet.push(notSet.splice(idx, 1)[0]);
      this.$store.dispatch('changeSetChipAountlistInfo', this.setMoneyListObj);
    },
  },
};
</script>
<style lang="scss" scoped>
.moneylist-set {
  width: 100%;
  height: 100vh;
  background-color: #fff;
  overflow: hidden;
  .head {
    .heade-bar {
      width: 100%;
      background: linear-gradient(90deg, #4f8dfe, #34bcfe);
    }
    .head_title {
      font-size: 0.48rem;
      color: #fff;
      font-weight: 100;
    }
    .head_right {
      font-size: 0.37333rem;
      color: #fff;
    }
  }
  .header-tip {
    padding: 0.26667rem 0.26667rem;
    box-sizing: border-box;
  }
  .moneylist {
    padding: 0.26667rem 0 0.26667rem 0.26667rem;
    box-sizing: border-box;
    .select-money {
      position: relative;
      width: 1.46667rem;
      color: #333;
      height: 0.72rem;
      border-radius: 0.08rem;
      margin-bottom: 0.13333rem;
      line-height: 0.72rem;
      margin-right: 0.13333rem;
      text-align: center;
      background: #f1f2f9;
      border: 0.01333rem solid #e4e5f1;
      box-sizing: border-box;
      i {
        position: absolute;
        top: -0.18667rem;
        right: -0.13333rem;
        font-size: 0.37333rem;
      }
    }
    .notset {
      background: #fff;
      border: 0.01333rem solid #74adf8;
    }
  }
  p {
    margin: 0 0 !important;
  }
}
</style>
