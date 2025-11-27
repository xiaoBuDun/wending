<template>
  <div class="user-detail">
    <div class="top dflex-j-s">
      <span class="userName">{{ userBetList.username }}投注详情</span>
      <span>{{ allpoint() }}元</span>
    </div>
    <div class="detail_list">
      <div class="item dflex-j-s" v-for="(i, index) in userBetList.list" :key="index">
        <span class="left">{{ i.filed }}</span>
        <div class="dlfex-c right">
          <span class="money">{{ i.value }}</span>
        </div>
      </div>
    </div>
    <div class="bottom dlfex-j-c" @click="$emit('close')">我知道了</div>
  </div>
</template>
<script>
export default {
  props: {
    userBetInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
    activeBetInfo: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {};
  },
  computed: {
    userBetList() {
      console.log('this.activeBetInfo详情', this.activeBetInfo.length);

      if (this.activeBetInfo != null && Object.keys(this.activeBetInfo).length > 0) {
        return this.activeBetInfo;
      }

      const src = this.userBetInfo;
      if (!src.number) return { list: [] };

      return {
        ...src, // 保留其它字段（period、number…）
        list: src.list
          .filter(item => item.jincai != null && item.points != null)
          .map(item => ({
            filed: item.jincai,
            value: Number(item.points),
          })),
      };
    },
  },
  methods: {
    allpoint() {
      const _price = this.userBetList.list.reduce((sum, item) => sum + parseInt(item.value), 0);

      return _price;
    },
  },
};
</script>
<style lang="scss" scoped>
.user-detail .top {
  padding-left: 0.26667rem;
  padding-right: 0.32rem;
  height: 1.2rem;
  .userName {
    font-weight: 800;
    font-size: 16px;
  }
}
.user-detail .detail_list {
  min-height: 5.46667rem;
  max-height: 12.8rem;
  overflow: scroll;
  padding-bottom: 1.2rem;
  .item {
    width: 6.93333rem;
    height: 0.93333rem;
    background: #ebecf5;
    border-radius: 0.13333rem;
    padding-left: 0.26667rem;
    padding-right: 0.26667rem;
    box-sizing: border-box;
    margin: 0 auto;
    margin-bottom: 0.1667rem;
    .left {
      height: 0.53333rem;
      line-height: 0.53333rem;
      background: -webkit-linear-gradient(315deg, #01d1ff, #0aabff);
      background: linear-gradient(135deg, #01d1ff, #0aabff);
      border-radius: 0.10667rem;
      padding-left: 0.13333rem;
      padding-right: 0.13333rem;
      font-size: 0.32rem;
      font-family: PingFang SC;
      font-weight: 700;
      color: #fff;
    }
    .money {
      font-size: 0.32rem;
    }
  }
}
.user-detail .bottom {
  height: 1.2rem;
  font-size: 0.45333rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #000;
  border-top: 0.02667rem solid #cdd1df;
  position: fixed;
  bottom: 0;
  z-index: 999;
  background-color: #fff;
  width: 100%;
}
</style>
