<template>
  <div style="background-color: #fff; min-height: 100vh">
    <van-nav-bar style="position: fixed; border-bottom: 0.02667rem solid #e1e1e1; top: 0; left: 0; width: 100%; background-color: #fff" title="玩法规则" left-arrow @click-left="$emit('close')" />
    <div style="height: 46px"></div>
    <div class="rule_content" v-html="rules"></div>
  </div>
</template>
<script>
import { PLAY_RULES } from '@/constants/betStaticList';
export default {
  props: {
    PopupOpen: {
      type: Boolean,
      default: false,
    },
    gameId: {
      type: String,
      default: '',
    },
  },

  data() {
    return {
      rules: '',
    };
  },
  watch: {
    PopupOpen: {
      handler(newVal) {
        if (newVal) {
          this.getRules();
        }
      },
      immediate: true, // 立即执行一次
    },
  },
  methods: {
    getRules() {
      this.$apiFun.post('/api/game/jnd28/guize', { game_id: this.gameId }).then(res => {
        console.log('res规则', res.data);
        this.rules = res.data;
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.rule_content {
  padding-left: 0.4rem;
  padding-right: 0.58667rem;
  padding-top: 0.56rem;
  padding-bottom: 0.8rem;
  box-sizing: border-box;
  font-size: 0.34667rem;
  font-family: PingFang SC;
  font-weight: 500;
  color: #424653;
  line-height: 0.398667rem;
  box-sizing: border-box;
  white-space: pre-wrap !important;
}
</style>
