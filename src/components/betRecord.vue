<template>
  <div class="betReecord">
    <div class="head_area dflex-j-s">
      <div class="leftImg" @click="$router.back()">
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAdCAYAAACjbey/AAACgklEQVRIS52UzWsTQRiHf++ktaVIixooiEIPHqTgQQIiCJpds7u1oqbZjT3Yk/SgB+tJPfhB0XpQFBRBRRQUQbH5KBSUbtJuoiCCUC/+AZ68SKtYRCRt5pVdaclu2k3qHmfm98y77zwzhP/6RgUwKt0orScfix3p6Iy2PScgycwfuFJJNg2Ix+Ptoi06CUBb2ZQx1hSgtze9oXubnCCi/kDFtxsCYrFYa9eWnnEQJX1h5m9LEHtDAel0OjK3IF8Q6HggPC+kUKanM5/DAELVrWcgDNWGGfhBkAnHzn8KOwVSdOsxEU4G/nkBIM2xMx+Xx1etQNXMBxB0yl82fjHLvlIx/752vA6gGuYdgM76d+bfkuhweSpbDnrjAyiGdYOA84FFf4irR2cKE8XVpFsBKEbqKkFcDiyqMChVsjOv1zLWA6i6eRFEY75uMxaJ5aBTzE+E6U6qbp0B4a7/XvCSZB4qF/KvGt0VUg3rJ4DO2oWS5XC5kH/SKOx5oBrWPIDNAVkmF+a+WLOzs4uNIBTXrRMCeAjCRn8POBftEoOZTKYa2gN3Mt6X7CGOvCPQ9sD5v3TsnKuy93iEHmPcSO8Q4LcAtgYgTx075yrNoQCvEt3cKUBlELp9ujI/minkXLXrIHUq708c29USaXUARH09IdwrTWVHQlVenkwcMndXJc0QsMkXYNxyCtlzvurWao5qJPcALQUAXYGeXHfs3KXlsdAXSdFS+4jEVN0RS1wpFbPXPJEaiaJo6QMk5BuAOgKyXSjZ2ZsNAW7ooD6gMSKTILTXQJgIp5sCuCFFM/tJUB5AWw3ke9OAf5WYSQkaJ0KrB2F8XRfAzahaagBC3PfyVTn8F5mSzLPPdrcaAAAAAElFTkSuQmCC"
          class="top_back"
        />
      </div>
      <span class="head_text">投注记录 </span>
      <span class="right_menu"></span>
    </div>
    <div class="gameTypeList dlfex-c bg-c-fff">
      <div class="type_item" v-for="(i, index) in topGameList" @click="changeGameType(i.platname, i.name)" :key="index" :class="{ active: i.platname == activePlatCode }">
        {{ i.name }}
      </div>
    </div>
    <div class="gameVale_Text dflex-j-s" v-show="activePlatCode != ''">
      <div class="inner" @click="showGameChoose = true">
        {{ activePlatName }}
        <van-icon class="icon-down" size="16" name="play" color="gray" />
      </div>
    </div>
    <div class="btn_box_new">
      <span v-for="(i, index) in dateName" :key="index" :class="{ active: date == index + 1 }" @click="changtype(index)">{{ i }}</span>
    </div>
    <div class="content">
      <div class="scroll_wrapper" v-if="orderList.length">
        <Scroll ref="scroll" class="contnet" :autoUpdate="true" :key="triggerUpdate" @pullingDown="onRefresh" @pullingUp="loadMore">
          <div>
            <div class="cent_table">
              <div class="result_content">
                <div class="order_item dflex-f-j dflex-f-c" v-for="(i, index) in orderList" :key="index">
                  <div class="top border">
                    <div class="info">
                      <span class="mark"></span>
                      <span class="game-name">{{ i.platform_type }}</span>
                    </div>
                    <div :class="[i.win_loss > 0 ? 'game-win' : 'game-lose']">{{ i.win_loss > 0 ? `+${i.win_loss}` : `-${i.bet_amount}` }}</div>
                  </div>
                  <div class="order-id border dflex-j-s">
                    <span>订单号：</span>
                    <span>{{ i.bet_id }}</span>
                  </div>
                  <div class="game-statu dflex-j-s">
                    <span>状态：</span>
                    <span>{{ i.status == 1 ? '已完结' : '进行中' }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Scroll>
      </div>
      <emptyVue v-else />
    </div>

    <!-- 弹出层 -->
    <van-popup v-model="showGameChoose" position="bottom" style="height: 10rem">
      <van-picker title="选择游戏" value-key="name" show-toolbar :columns="gameList" @confirm="onConfirm" @cancel="showGameChoose = false" />
    </van-popup>
  </div>
</template>
<script>
import emptyVue from './mode/empty.vue';
export default {
  name: 'betRecord',
  data() {
    return {
      date: 1,
      orderList: [],
      activePlatCode: '',
      activePlatName: '全平台',
      showGameChoose: false,
      pageData: {},
      triggerUpdate: 0,
      isLastPage: true,
      page: 1,
      statuType: ['无效注单', '已结算', '未结算'],
      gameList: [],
      api_type: '',
      loading: false,
      name: '全平台',
      show: false,
      dateName: ['今日', '近7日', '近15日', '近30日'],
      popup: false,
      showXuan: 1, //1平台选择 2 日期选择
    };
  },
  created() {
    let that = this;
    that.getdogame();
    that.getData();
  },
  computed: {
    topGameList() {
      return this.gameList.slice(0, 6);
    },
  },
  methods: {
    changDogame(name, type) {
      let that = this;
      that.name = name;
      that.api_type = type;
      that.popup = false;
      that.page = 1;
      that.getData();
    },
    changtype(index) {
      const _index = parseInt(index + 1);
      if (this.date === _index) return;
      this.orderList = [];
      this.date = _index;
      this.page = 1;
      this.getData();
    },
    changeGameType(code, name) {
      if (this.activePlatCode == code) return;
      this.activePlatCode = code;
      this.activePlatName = name;
      this.page = 1;
      this.getData();
    },
    showPopup(val) {
      this.popup = true;
      this.showXuan = val;
    },
    openOrclose() {
      this.show = !this.show;
    },
    onConfirm(val) {
      this.activePlatName = val.name;
      this.activePlatCode = val.platname;
      this.showGameChoose = false;
      this.changeGameType(this.activePlatCode, this.activePlatName);
    },
    changtab() {
      let that = this;
      that.page = 1;
      that.orderList = [];
      that.pageData = {};
      that.getData();
    },
    onRefresh() {
      this.page = 1;
      this.isLastPage = false;
      this.getData()
        .then(() => {
          this.$toast('刷新成功');
        })
        .catch(() => {
          this.$toast('刷新失败');
        });
    },
    loadMore() {
      this.page++;
      this.getData(false)
        .then(() => {
          const bs = this.$refs.scroll.scroll;
          bs.finishPullUp ? bs.finishPullUp() : bs.trigger('pullingUp');
          this.triggerUpdate += 1;
        })
        .catch(() => {
          const bs = this.$refs.scroll.scroll;
          bs.finishPullUp ? bs.finishPullUp() : bs.trigger('pullingUp');
          this.triggerUpdate += 1;
        });
    },
    getdogame() {
      this.$apiFun.post('/api/balancelist', {}).then(res => {
        console.log(res);
        if (res.code != 200) {
          this.showTost(res.message);
        }
        if (res.code == 200) {
          this.gameList = res.data;
          this.gameList.unshift({ name: this.$store.state.appInfo.title, platname: 'OWN' });
          this.gameList.unshift({ name: '全平台', platname: '' });
          this.gameList = this.gameList.map((v, i) => (i === 1 ? this.gameList[4] : i === 4 ? this.gameList[1] : v));
        }
      });
    },

    // 获取交易记录
    getData() {
      if (this.page > this.pageData.last_page) {
        this.loading = false;
        return;
      }

      return this.$apiFun
        .post('/api/betrecord', {
          date: this.date,
          page: this.page,
          api_type: this.activePlatCode,
        })
        .then(res => {
          if (res.code != 200) {
            this.$parent.showTost(0, res.message);
            return Promise.reject(err);
          }

          const data = res.data;
          this.pageData = {
            total: data.total,
            last_page: data.last_page,
          };
          this.orderList = this.page === 1 ? data.data : [...this.orderList, ...data.data];
          this.loading = false;
          return Promise.resolve();
        })
        .catch(err => {
          this.loading = false;
          return Promise.reject(err);
        });
    },
  },
  mounted() {
    let that = this;
  },
  components: {
    emptyVue,
  },
};
</script>

<style lang="scss" scoped>
.head_area {
  height: 1.33333rem;
  background: #fff;
  display: flex;
  padding-left: 0.48rem;
  padding-right: 0.48rem;
  box-sizing: border-box;
  .leftImg {
    text-align: left;
    img {
      width: 0.21333rem;
      height: 0.37333rem;
    }
  }
  .head_text {
    font-size: 0.50667rem;
    font-family: PingFang SC;
    color: #424653;
    width: 45%;
    text-align: center;
  }
}
.gameTypeList {
  overflow-x: scroll;
  .type_item {
    flex-shrink: 0;
    height: 0.72rem;
    line-height: 0.72rem;
    padding-left: 0.26667rem;
    padding-right: 0.26667rem;
    font-size: 0.37333rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #424653;
    box-sizing: border-box;
  }
  .active {
    background: linear-gradient(90deg, #9e38e7, #bc67f9);
    border-radius: 0.34667rem;
    font-weight: 700;
    color: #fff;
  }
}
.gameTypeList::-webkit-scrollbar {
  width: 0; /* 隐藏并不占位 */
  height: 2px;
  background: transparent;
}
.gameVale_Text {
  width: 100%;
  background-color: #fff;
  padding-left: 0.4rem;
  padding-right: 0.4rem;
  box-sizing: border-box;
  .inner {
    position: relative;
    background: #f3f3f6;
    border-radius: 0.53333rem;
    flex: 1;
    font-size: 0.37333rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #424653;
    height: 1.06667rem;
    line-height: 1.06667rem;
    text-align: center;
    margin-bottom: 0.26667rem;
    margin-top: 0.26667rem;
    .icon-down {
      transform: rotate(90deg);
      position: absolute;
      right: 0.4rem;
      width: 0.26667rem;
      top: 8px;
    }
  }
}
.btn_box_new {
  flex-wrap: wrap;
  padding-left: 0.4rem;
  padding-right: 0.4rem;
  display: flex;
  align-content: center;
  justify-content: center;
  background-color: #fff;
  padding-top: 0.26667rem;
  padding-bottom: 0.13333rem;
  box-sizing: border-box;
  span {
    height: 0.72rem;
    line-height: 0.72rem;
    max-width: 2rem;
    padding: 0;
    flex: 1;
    text-align: center;
    background: rgba(243, 243, 246, 0);
    border: 0.02667rem solid #e1e1e1;
    border-radius: 0.34667rem;
    font-size: 0.32rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #424653;
    margin-left: 0.13333rem;
    margin-right: 0.13333rem;
  }
  .active {
    background: rgba(158, 56, 231, 0.18);
    font-weight: 700;
    color: #9e38e7;
    border: none !important;
  }
}
.content {
  height: calc(100vh - 3.36rem);
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
  .scroll_wrapper {
    height: 100%;
    background: #fff;
  }
  .cent_table {
    padding-top: 3px;
    .result_content {
      padding-left: 0.26667rem;
      padding-right: 0.26667rem;
      background-color: #fff;
      height: 100%;
      .order_item {
        background: #fff;
        box-shadow: 0 0 0.13333rem 0 rgba(156, 163, 191, 0.3);
        border-radius: 0.13333rem;
        padding-left: 0.26667rem;
        padding-right: 0.26667rem;
        box-sizing: border-box;
        margin-top: 0.45rem;
        .top {
          min-height: 1.06667rem;
          display: flex;
          justify-content: space-between;
          -ms-flex-align: center;
          align-items: center;
          .info {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            .mark {
              width: 0.13333rem;
              height: 0.48rem;
              background: linear-gradient(0deg, #9e38e7, #bc67f9);
              border-radius: 0.05333rem;
              margin-right: 0.26667rem;
            }
            .game-name {
              font-size: 0.37333rem;
              font-family: PingFang SC;
              font-weight: 500;
              color: #424653;
            }
          }
          .game-lose {
            font-size: 0.32rem;
            font-family: PingFang SC;
            font-weight: 500;
            color: #7e88ad;
          }
          .game-win {
            color: #9e38e7 !important;
          }
        }
        .border {
          border-bottom: 0.02667rem solid #eee;
          height: 1.06667rem;
        }
        .game-statu {
          height: 1.06667rem;
        }
      }
    }
  }
}
</style>
