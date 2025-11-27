<template>
  <div class="record">
    <div class="cent_title">
      <van-nav-bar style="width: 100%; background: #fff" title="追号记录" left-arrow right-text="" @click-left="back()" />
    </div>
    <div class="statusBox">
      <div class="statusInner dflex-j-s">
        <span :class="{ active: status == 0 }" @click="changeStatu(0)">全部</span>
        <span :class="{ active: status == 1 }" @click="changeStatu(1)">进行中</span>
        <span :class="{ active: status == 2 }" @click="changeStatu(2)">已结束</span>
      </div>
    </div>
    <div class="content" v-if="recordList.length">
      <van-pull-refresh v-model="isLoading" :disabled="true">
        <van-list offset="100" v-model="loading" :finished="finished" @load="onLoad" style="min-height: 500px; height: 85vh; overflow-y: auto">
          <div class="cent_table">
            <ul class="result_content">
              <li class="his_item dflex-f-c" v-for="(i, index) in recordList" :key="index">
                <div class="toptext dflex-j-s">
                  <div class="result dflex-j-s">
                    <span class="left_Text">加拿大28&gt;信用&gt;</span>
                    <span class="qihao">{{ i.periodnumber }}</span>
                  </div>
                </div>
                <div class="gameResult dflex-f-w">
                  <div class="result_item" v-for="(o, indexs) in i.list" :key="indexs">{{ o.jincai }}</div>
                </div>
                <div class="bottomtext">
                  <span class="left"
                    ><span class="normal_Text">进度</span><span class="num_Text">1/{{ i.list.length }}</span
                    ><span class="normal_Text">，注额</span><span class="num_Text">{{ i.totalMoney }}</span
                    ><span class="normal_Text">元</span></span
                  >
                  <span class="game_status">{{ i.state ? '已完成' : '已取消' }}</span>
                </div>
              </li>
            </ul>
          </div>
        </van-list>
      </van-pull-refresh>
    </div>
    <div class="content">
      <emptyVue />
    </div>
    <van-popup style="width: 100%; height: 100%" v-model="showDetail">
      <keepBetDetailVue @close="showDetail = false" :gameId="game_id" />
    </van-popup>
  </div>
</template>
<script>
import transferVue from '../transfer.vue';
import emptyVue from './empty.vue';
import keepBetDetailVue from './keepBetDetail.vue';
export default {
  data() {
    return {
      status: 0,
      isLoading: false,
      showDetail: false,
      finished: true,
      isRequest: false,
      loading: false,
      game_id: null,
      recordList: [
        // {
        //   awardnumbers: '8,3,0',
        //   awardtime: '2025-11-12 22:49:30',
        //   created_at: '2025-11-13 06:49:56',
        //   game: 'jnd2825',
        //   id: 28681,
        //   lhb: '龙',
        //   number: '8,3,0',
        //   periodnumber: '3358965',
        //   nuberList: [1, 2, 3],
        //   q3: '杂六',
        //   tema: 11,
        //   tema_ds: '单',
        //   tema_dx: '小',
        //   time: 1762958970,
        //   updated_at: '2025-11-13 06:49:56',
        //   zx: '庄',
        // },
      ],
      firstDay: '',
      endDay: '',
      pageObj: {
        page: 0,
        pagesize: 10,
      },
    };
  },
  mounted() {
    this.game_id = this.$route.params.game_id;
    this.getList();
  },
  methods: {
    back() {
      window.history.go(-1);
    },
    onLoad() {
      if (this.isRequest) return;
      this.isRequest = true;
      this.pageObj.page++;
      setTimeout(() => {
        this.getList();
      }, 1000);
    },
    changeStatu(status) {
      if (this.status == status) return;
      this.status = status;
      this.finished = false;
      this.isRequest = false;
      this.recordList = [];
      this.pageObj = {
        page: 1,
        pagesize: 10,
      };
      this.getList();
    },
    getList() {
      this.$apiFun
        .get('/api/game/jnd28/zhList', {
          ...this.pageObj,
          game_id: this.game_id,
          status: this.status,
          startTime: this.firstDay,
          endTime: this.endDay,
        })
        .then(res => {
          if (res.code == 200) {
            const recordList = this.transferArray(res.data);
            const _recordList = recordList.map(e => ({
              ...e,
            }));
            if (_recordList.length <= 0) {
              this.loading = false;
              this.isRequest = false;
              this.finished = true;
            }
            this.recordList = [...this.recordList, ..._recordList];
            this.loading = false;
            this.isRequest = false;

            if (this.recordList.length < this.pageObj.pagesize || _recordList.length < this.pageObj.pagesize) {
              this.finished = true;

              if (this.pageObj.page >= 2) {
                this.$toast('没有更多了');
              }
            }
          }
        });
    },
    transferArray(obj) {
      const result = [];
      Object.keys(obj).forEach(key => {
        const items = obj[key];
        result.push({
          key: key,
          totalMoney: items.list.reduce(
            (sum, item) => sum + parseInt(item.points || 0), // 把 money 转数字累加
            0,
          ),
          ...items,
        });
      });
      return result;
    },
  },
  components: {
    keepBetDetailVue,
    emptyVue,
  },
};
</script>
<style lang="scss" scoped>
.record {
  width: 100%;
  height: 100vh;
  background-color: #f3f3f6;
  overflow: hidden;
  .statusBox {
    background-color: #fff;
    height: 1.33333rem;
    padding-top: 0.21333rem;
    box-sizing: border-box;
    .statusInner {
      background-color: #f3f3f6;
      padding-left: 0.13333rem;
      padding-right: 0.13333rem;
      border-radius: 0.05333rem;
      width: 5.78667rem;
      height: 0.93333rem;
      margin: 0 auto;
      box-sizing: border-box;
      span {
        width: 72px;
        font-size: 0.34667rem;
        font-family: PingFang SC;
        color: #7e88ad;
        font-size: 0.36667rem;
        border: none;
        line-height: 27px;
        text-align: center;
        margin-left: 2px;
      }
      .active {
        border: 1px solid #f6f7f9;
        background: linear-gradient(90deg, #f7f8fa, #f6f7f9);
        color: #424653;
        box-shadow: 0 2px 6px -1px rgba(120, 130, 150, 0.18), 0 1px 3px -1px rgba(0, 0, 0, 0.06);
      }
    }
  }
}
.cent_table .result_content {
  padding-left: 0.4rem;
  padding-right: 0.4rem;
  height: 100%;
  .his_item {
    width: 9.2rem;
    min-height: 3.54667rem;
    background: #fff;
    box-shadow: 0 0 0.16rem 0 rgba(156, 163, 191, 0.35);
    border-radius: 0.21333rem;
    margin: 0 auto;
    margin-top: 0.26667rem;
    box-sizing: border-box;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    .toptext {
      height: 1.333rem;
      .result {
        width: 100%;
        .left_Text {
          font-size: 0.32rem;
          font-family: PingFang SC;
          color: #7e88ad;
        }
        .qihao {
          font-size: 0.32rem;
          font-family: DIN;
          font-weight: 500;
          color: #7e88ad;
        }
      }
    }
    .gameResult {
      .result_item {
        height: 0.74667rem;
        line-height: 0.74667rem;
        margin-right: 0.26667rem;
        font-size: 0.37333rem;
        font-family: DIN;
        font-weight: 500;
        color: #fff;
        background: #4f8dfe;
        border-radius: 0.13333rem;
        padding-left: 0.26667rem;
        padding-right: 0.26667rem;
        margin-bottom: 0.26667rem;
        box-sizing: border-box;
      }
    }
    .bottomtext {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 1rem;
      .normal_Text {
        font-size: 0.37333rem;
        font-family: PingFang SC;
        font-weight: 500;
        color: #424653;
      }
      .num_Text {
        font-size: 0.37333rem;
        font-family: PingFang SC;
        font-weight: 500;
        color: #ff8439;
      }
      .game_status {
        font-size: 0.37333rem;
        font-family: PingFang SC;
        font-weight: 700;
        color: #7e88ad;
      }
    }
  }
}
.record .content {
  height: calc(100vh - 2.36rem);
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
}
</style>
