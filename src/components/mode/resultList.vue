<template>
  <div class="kj_pop">
    <div class="title dflex-j-s">
      <span>期号</span>
      <span>开奖时间</span>
      <span>开奖结果</span>
    </div>
    <div class="pop_centent">
      <ul class="" v-if="list.length > 0">
        <li class="dflex-j-s" v-for="(i, index) in list" :key="index">
          <span>{{ i.periodnumber }}</span
          ><span>{{ i.resultTime }}</span>
          <div class="game-result dlfex-j-c">
            <i>{{ i.numberList[0] }}</i
            >+ <i> {{ i.numberList[1] }}</i
            >+ <i>{{ i.numberList[2] }}</i
            >= <i>{{ sumRsult(i) }}</i> {{ i.tema_dx }}{{ i.tema_ds }}
          </div>
        </li>
      </ul>
      <div class="search_more" @click="$router.push('/LotteryTrend')">
        <van-icon name="search" size="18" />
        查看更多开奖记录
      </div>
    </div>
  </div>
</template>
<script>
export default {
  props: {
    list: Array,
    default: () => {
      return [{}];
    },
  },
  data() {
    return {};
  },
  methods: {
    sumRsult(item) {
      return item.numberList.reduce((a, b) => parseInt(a) + parseInt(b), 0);
    },
  },
};
</script>
<style lang="scss" scoped>
.kj_pop {
  width: 100%;
  max-height: 9.06667rem;
  background: #fff;
  .title {
    height: 0.8rem;
    background: #ebecf5;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    box-sizing: border-box;
  }
  .title span:first-child {
    width: 22%;
    text-align: center;
  }
  .title span:nth-child(2) {
    width: 25%;
    text-align: center;
  }
  .title span:last-child {
    flex: 1;
    text-align: center;
  }
}
.pop_centent ul {
  list-style: none;
  margin: 0;
  overflow-y: auto;
  height: 7.06667rem;
  padding: 0.26667rem 0.4rem;
  box-sizing: border-box;
  li {
    height: 0.8rem;
    span:first-child {
      color: #68a6f7;
      text-align: center;
      width: 22%;
    }
    span:nth-child(2) {
      text-align: center;
      width: 25%;
    }
    div {
      flex: 1;
      i {
        display: inline-block;
        margin: 0.08rem;
        width: 0.53333rem;
        height: 0.53333rem;
        line-height: 0.53333rem;
        text-align: center;
        color: #fff;
        border-radius: 50%;
        background: #0aabff;
        text-align: center;
        font-style: normal;
      }
    }
    div i:last-child {
      background: linear-gradient(180deg, #ee809b, #eb5358);
    }
  }
}
.pop_centent .search_more {
  height: 1.2rem;
  line-height: 1.2rem;
  text-align: center;
  color: #68a6f7;
  font-size: 0.37333rem;
  i {
    // font-size: 0.48rem;
    vertical-align: middle;
    margin-right: 0.18667rem;
  }
}
</style>
