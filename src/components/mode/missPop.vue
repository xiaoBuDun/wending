<template>
  <div class="tipPop">
    <div class="top"></div>
    <div class="man_title">{{ textObj.title }}</div>
    <span class="text">{{ textObj.content }}</span>
    <div class="content dlfex-c" v-if="textObj.type == 1">
      <span class="normal">统计期数可去房间设置</span><span class="gotoEdit">前去修改</span
      ><img
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAeCAYAAAAsEj5rAAABs0lEQVRIS63WwSuDYRwH8O9vG95nM1L+CP+GUuNdDg6bkZJyEJFSLg524eKyRAkH1GyvXdRCzY2L5ODgoBSlnGQtZizv+/40M+1gvO/e57k9h9+np6fv8/s9FDrOtnp0ZQ1AkIFb06SpvaA4QZ2LIoeFOAiDVfUGM81rPcoiiNiuS5GjwguA5l8KDxob9OGdrpYnO2gJrH0Kxj0D/ZrqPbOK/g2WlQ9izCZUb8wKagWsOCk3i9G4Ss9/wXZAgHHjYjO8G2y+rIXaA8vKO5inkqpv4ze0HvDb4a1X3TuR7qVCNewABMB0RW5XKBFouq6gzsCykmemMU0V8dJGBlhmGStGXszIA79uADGpIICsVJAJOakggGWJIK0bL8qkDLBAoPFEj9iWEZtrdhkhLeC/chxsAuK6IsZSnZR3+vSKIJ5JdvtWZTSHO5gcTgZ9F47bFxP2xVtxZKuvLee0wepEmEsExJKVKfhfbB5ANJDsFqdW5kklNjXGKGcMNodSqv/RKlYB9wCEqopMMC90nHuj0SiZdrAvcCD93M4ez2bpKwLiGzbd05qqZOxCP8Gut7BmbGSDn7QDzzfmlhz7AAAAAElFTkSuQmCC"
        alt=""
        class="right_arrow"
      />
    </div>
    <div class="handle dlfex-j-c">
      <img v-if="!isSelect" class="no-check" @click="updateCheckPop" src="/static/img/game28/not-checked.png" alt="" />
      <img v-else class="checked" @click="updateCheckPop" src="/static/img/game28/checked.png" alt="" />
      <span class="nomore_text">不再弹窗</span>
    </div>
    <div class="iknow dlfex-j-c" @click="$emit('close')">我知道了</div>
  </div>
</template>
<script>
import { mapState, mapMutations } from 'vuex';
export default {
  props: {
    textObj: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      isSelect: false,
    };
  },
  mounted() {
    this.isSelect = false;
  },
  computed: {
    ...mapState(['codeHotPop', 'overduePop']),
  },
  methods: {
    updateCheckPop() {
      this.isSelect = !this.isSelect;
      if (!this.textObj.type) return;
      if (this.textObj.type == 1) {
        return this.$store.commit('SET_CODEHOT_POP', this.isSelect);
      }
      this.$store.commit('SET_OVERDUCE_POP', this.isSelect);
    },
  },
};
</script>
<style lang="scss" scoped>
.tipPop {
  .top {
    width: 3.73333rem;
    height: 0.16rem;
    background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
    background: linear-gradient(90deg, #01d1ff, #0aabff);
    border-radius: 0 0 0.05333rem 0.05333rem;
    margin: 0 auto;
  }
  .man_title {
    height: 0.4rem;
    font-size: 0.4rem;
    font-family: PingFang SC;
    font-weight: 800;
    color: #000;
    margin-top: 0.8rem;
    width: 100%;
    text-align: left;
    padding-left: 0.53333rem;
    box-sizing: border-box;
  }
  .text {
    margin-left: 0.53333rem;
    font-size: 0.32rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #000;
    line-height: 0.42667rem;
    margin-top: 0.37333rem;
    display: block;
  }
  .content {
    width: 100%;
    padding-left: 0.53333rem;
    margin-top: 0.53333rem;
    box-sizing: border-box;
    .gotoEdit {
      font-size: 0.32rem;
      font-family: PingFang SC;
      font-weight: 500;
      color: #68a6f7;
      margin-right: 0.21333rem;
      margin-left: 0.53333rem;
    }
    .right_arrow {
      width: 0.13333rem;
      height: 0.18667rem;
    }
  }
  .handle {
    width: 100%;
    height: 120px;
    padding-bottom: 40px;
    box-sizing: border-box;
    .nomore_text {
      font-size: 0.32rem;
      font-family: PingFang SC;
      font-weight: 500;
      color: #000;
      margin-left: 0.21333rem;
    }
    img {
      width: 0.4rem;
      height: 0.4rem;
    }
  }
  .iknow {
    position: fixed;
    bottom: 0;
    width: 100%;
    height: 1.2rem;
    font-size: 0.45333rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #000;
    border-top: 0.02667rem solid #cdd1df;
  }
}
</style>
