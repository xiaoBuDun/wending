<template>
  <div style="background-color: #fff; min-height: 100vh">
    <van-nav-bar style="position: fixed; top: 0; left: 0; width: 100%; background-color: #fff" title="桌投说明" left-arrow @click-left="$emit('close')" />
    <div style="height: 46px"></div>
    <div class="content t-center">
      <img src="/static/img/game28/ztbg.jpg" class="img" alt="" />
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
};
</script>
<style lang="scss" scoped>
.content {
  width: 100%;
  .img {
    width: 100%;
  }
}
</style>
