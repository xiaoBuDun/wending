<template>
  <div class="betReecord">
    <div class="head_area dflex-j-s">
      <div class="leftImg" @click="$router.back()">
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAdCAYAAACjbey/AAACgklEQVRIS52UzWsTQRiHf++ktaVIixooiEIPHqTgQQIiCJpds7u1oqbZjT3Yk/SgB+tJPfhB0XpQFBRBRRQUQbH5KBSUbtJuoiCCUC/+AZ68SKtYRCRt5pVdaclu2k3qHmfm98y77zwzhP/6RgUwKt0orScfix3p6Iy2PScgycwfuFJJNg2Ix+Ptoi06CUBb2ZQx1hSgtze9oXubnCCi/kDFtxsCYrFYa9eWnnEQJX1h5m9LEHtDAel0OjK3IF8Q6HggPC+kUKanM5/DAELVrWcgDNWGGfhBkAnHzn8KOwVSdOsxEU4G/nkBIM2xMx+Xx1etQNXMBxB0yl82fjHLvlIx/752vA6gGuYdgM76d+bfkuhweSpbDnrjAyiGdYOA84FFf4irR2cKE8XVpFsBKEbqKkFcDiyqMChVsjOv1zLWA6i6eRFEY75uMxaJ5aBTzE+E6U6qbp0B4a7/XvCSZB4qF/KvGt0VUg3rJ4DO2oWS5XC5kH/SKOx5oBrWPIDNAVkmF+a+WLOzs4uNIBTXrRMCeAjCRn8POBftEoOZTKYa2gN3Mt6X7CGOvCPQ9sD5v3TsnKuy93iEHmPcSO8Q4LcAtgYgTx075yrNoQCvEt3cKUBlELp9ujI/minkXLXrIHUq708c29USaXUARH09IdwrTWVHQlVenkwcMndXJc0QsMkXYNxyCtlzvurWao5qJPcALQUAXYGeXHfs3KXlsdAXSdFS+4jEVN0RS1wpFbPXPJEaiaJo6QMk5BuAOgKyXSjZ2ZsNAW7ooD6gMSKTILTXQJgIp5sCuCFFM/tJUB5AWw3ke9OAf5WYSQkaJ0KrB2F8XRfAzahaagBC3PfyVTn8F5mSzLPPdrcaAAAAAElFTkSuQmCC"
          class="top_back"
        />
      </div>
      <span class="head_text">资金记录 </span>
      <span class="right_menu" @click="timeSelectPop = true">记录筛选</span>
    </div>
    <div class="top_total">
      <div class="item">
        <div class="text">收入金额</div>
        <div class="text2">{{ staticData.dec_total || '0.00' }}</div>
      </div>
      <div class="item">
        <div class="text">支出金额</div>
        <div class="text2">{{ staticData.inc_total || '0.00' }}</div>
      </div>
    </div>

    <div class="content">
      <div class="scroll_wrapper" v-if="orderList.length">
        <Scroll ref="scroll" class="contnet" :autoUpdate="true" :key="triggerUpdate" @pullingDown="onRefresh" @pullingUp="loadMore">
          <div>
            <div class="cent_table">
              <div class="result_content">
                <div class="order_item dflex-f-j dflex-f-c" v-for="(i, index) in orderList" :key="index" @click="goDetail(i)">
                  <div class="top border">
                    <div class="info">
                      <!-- <img src="" alt=""> -->
                      <div class="dflex-f-c left">
                        <span class="game-name">{{ i.balance_type_str }}</span>
                        <span class="time">{{ i.created_at }}</span>
                      </div>
                    </div>
                    <div class="right">
                      <span :class="[i.change_balance > 0 ? 'success' : 'fail']">{{ i.change_balance }}</span>
                    </div>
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
    <van-popup v-model="timeSelectPop" position="bottom" class="timeSelectPop">
      <timeSelectVue @confirmEvent="confirmEvent" />
    </van-popup>
    <van-popup v-model="showDetailPop" position="right" style="height: 100%; width: 100%">
      <detailVue :orderDetail="detailInfo" @close="showDetailPop = false" />
    </van-popup>
  </div>
</template>
<script>
import emptyVue from './mode/empty.vue';
import detailVue from './fundRecordDetail.vue'; //资金记录详情
import timeSelectVue from './timeSelect.vue';
export default {
  name: 'betRecord',
  data() {
    return {
      date: 1,
      orderList: [],
      detailInfo: {},
      showDetailPop: false,
      activePlatCode: '',
      activePlatName: '全平台',
      showDetailPop: false,
      timeSelectPop: false,
      pageData: {},
      staticData: {},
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
  computed: {},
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
    goDetail(raw) {
      this.detailInfo = raw;
      this.showDetailPop = true;
    },
    openOrclose() {
      this.show = !this.show;
    },
    confirmEvent(data) {
      this.page = 1;
      this.timeSelectPop = false;
      this.getData(data);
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
      const bs = this.$refs.scroll.scroll;
      this.page++;
      if (this.page > this.pageData.last_page) {
        this.loading = false;
        return;
      }
      this.getData()
        .then(() => {
          bs.finishPullUp ? bs.finishPullUp() : bs.trigger('pullingUp');
          this.triggerUpdate += 1;
        })
        .catch(() => {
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

    // 获取资金记录
    getData(data = {}) {
      return this.$apiFun
        .post('/api/user/balance_log', {
          ...data,
          date_type: data.date_type ? data.date_type : 1,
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
          this.staticData = {
            dec_total: data.statistics_dec_total,
            inc_total: data.statistics_inc_total,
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
    detailVue,
    timeSelectVue,
  },
};
</script>

<style lang="scss" scoped>
.betReecord {
  height: 100vh;
  background: #f1f2f9ba;
}
.head_area {
  height: 1.33333rem;
  background: #ffffffd6;
  display: flex;
  padding-left: 0.48rem;
  padding-right: 0.48rem;
  box-sizing: border-box;
  .leftImg {
    text-align: left;
    flex: 1;
    img {
      width: 0.21333rem;
      height: 0.37333rem;
    }
  }
  .head_text {
    font-size: 0.46667rem;
    font-family: PingFang SC;
    color: #000;
    font-weight: 600;
  }
  .right_menu {
    font-size: 0.37333rem;
    font-family: PingFang SC;
    color: #424653;
    flex: 1;
    text-align: right;
  }
}
.top_total {
  height: 1.6rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background: #ffffffd6;
  z-index: 99;
  overflow: hidden;
  .item {
    height: 100%;
    width: 50%;
    background: #ffffffd6;
    text-align: center;
    .text {
      font-size: 0.37333rem;
      font-family: PingFang SC;
      color: #7e88ad;
      font-weight: 500;
      color: #0b1029;
      margin-top: 0.21333rem;
      padding-bottom: 0.16rem;
      border-right: 0.02667rem solid #d7ddeb;
    }
    .text2 {
      font-size: 0.32rem;
      font-family: PingFang SC;
      font-weight: 500;
      color: #9231f5;
      border-right: 0.02667rem solid #d7ddeb;
    }
  }
  .item:last-child div {
    border: none;
  }
}
// .gameTypeList::-webkit-scrollbar {
//   width: 0; /* 隐藏并不占位 */
//   height: 2px;
//   background: transparent;
// }

.content {
  height: calc(100vh - 3.36rem);
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
  .scroll_wrapper {
    height: 100%;
  }
  .cent_table {
    padding-top: 3px;
    .result_content {
      padding-left: 0.26667rem;
      height: 100%;
      .order_item {
        padding-left: 0.26667rem;
        box-sizing: border-box;
        .top {
          min-height: 1.06667rem;
          display: flex;
          justify-content: space-between;
          .info {
            .left {
              .game-name {
                font-size: 0.45rem;
              }
              .time {
                margin-top: 6px;
                color: darkgray;
                font-size: 14px;
              }
            }
          }
          .right {
            position: relative;
            top: 2px;
            padding-right: 0.26667rem;
            .success {
              color: #228b22;
              font-size: 18px;
            }
            .fail {
              color: #ff0000a8;
              font-size: 18px;
            }
          }
          .game-win {
            color: #9e38e7 !important;
          }
        }
        .border {
          border-bottom: 0.02667rem solid #80808024;
          padding-top: 0.29rem;
          padding-bottom: 0.3rem;
        }
      }
    }
  }
}
.timeSelectPop {
  height: 100%;
  background: #f3f3f6;
}
</style>
