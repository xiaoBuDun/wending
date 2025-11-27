<template>
  <div class="GameRules">
    <div class="lstitle"></div>
    <div class="contentpop">
      <div class="contentpopinner">
        <div class="titleasd">{{ title }}</div>
        <div class="vanpopdiv" v-html="content"></div>
      </div>
    </div>
    <div class="closebtn dlfex-j-c" @click="$emit('close')">我知道了</div>
  </div>
</template>
<script>
export default {
  props: {
    content: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: '玩法说明：',
    },
  },
  data() {
    return {};
  },
  methods: {},
};
</script>
<style lang="scss" scoped>
.GameRules {
  .lstitle {
    float: left;
    width: 3.72rem;
    height: 0.16rem;
    background: -webkit-linear-gradient(left, #01d1ff, #0aabff);
    background: linear-gradient(90deg, #01d1ff, #0aabff);
    border-radius: 0 0 0.05333rem 0.05333rem;
    margin-left: 1.74667rem;
  }
  .contentpop {
    float: left;
    width: 100%;
    height: 10.54667rem;
    overflow-x: hidden;
    overflow-y: scroll;
    .contentpopinner {
      float: left;
      width: 100%;
      padding: 0 0.4rem;
      box-sizing: border-box;
      .titleasd {
        float: left;
        width: 100%;
        font-size: 0.4rem;
        font-weight: 800;
        color: #000;
        margin-top: 0.73333rem;
      }
      .vanpopdiv {
        float: left;
        width: 100%;
        font-size: 0.32rem;
        font-weight: 500;
        color: #000;
        line-height: 0.42667rem;
        text-align: left;
        margin-top: 0.26667rem;
        line-break: anywhere;
        white-space: pre-wrap;
      }
    }
  }
  .closebtn {
    float: left;
    width: 100%;
    height: 1.2rem;
    border-top: 0.02667rem solid #cdd1df;
    font-size: 0.45333rem;
    font-weight: 500;
    color: #000;
  }
}
</style>
