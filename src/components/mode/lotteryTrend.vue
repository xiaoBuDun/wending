<template>
  <div class="LotteryTrend">
    <div class="cent_title">
      <van-nav-bar style="width: 100%; background: #fff" title="开奖结果" left-arrow @click-left="back()" />
    </div>
    <div class="tab_tittle dlfex-j-c">
      <div class="item item" :class="{ active: recordType == 0 }" @click="changeType(0)">历史记录</div>
      <div class="item item" :class="{ active: recordType == 1 }" @click="changeType(1)">开奖走势</div>
    </div>
    <div class="TimeShow dflex-j-s">
      <div class="left_area dflex-j-s">
        <div class="item dlfex-j-c" @click="changeDate('first')">
          <span class="date">{{ firstDay }}</span
          ><img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAyklEQVQoU5WQQQqCQBSG31MKqZvU3lu0yXCrdgoRkiEp6xRaa4OgW7jPmxhSzbyYwFDRrH83zPv+ed+gHyYxIFrwZwggRsYuI6HdUwCY/soTwFUthjpKgG3PE6FwWTDuKyCAXBVcZ56ZvWEZf59YQBj3wVyQvfEWBzn3geVhtTtFCGB3FUjPwDWc8r4Gf/MvPRmb3Vrh0p8rPMWKPwHlTyH00DOz6la1l7v8CdAK3PmxqdMKN/yjtWss2/6hE5b+XHtEajFwqp7VkhfaIVEZulZZ4wAAAABJRU5ErkJggg=="
            alt=""
            class="arrow"
          />
        </div>
        <span class="bteween_text">至</span>
        <div class="item dlfex-j-c" @click="changeDate('end')">
          <span class="date">{{ endDay }}</span
          ><img
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAKCAYAAABrGwT5AAAAyklEQVQoU5WQQQqCQBSG31MKqZvU3lu0yXCrdgoRkiEp6xRaa4OgW7jPmxhSzbyYwFDRrH83zPv+ed+gHyYxIFrwZwggRsYuI6HdUwCY/soTwFUthjpKgG3PE6FwWTDuKyCAXBVcZ56ZvWEZf59YQBj3wVyQvfEWBzn3geVhtTtFCGB3FUjPwDWc8r4Gf/MvPRmb3Vrh0p8rPMWKPwHlTyH00DOz6la1l7v8CdAK3PmxqdMKN/yjtWss2/6hE5b+XHtEajFwqp7VkhfaIVEZulZZ4wAAAABJRU5ErkJggg=="
            alt=""
            class="arrow"
          />
        </div>
      </div>
      <div class="right_area dlfex-j-c" @click="getList"><van-icon name="search" size="18" /><span class="search_text">搜索</span></div>
    </div>
    <div class="content">
      <div class="scroll_wrapper">
        <Scroll ref="scroll" class="contnet" :autoUpdate="true" :key="triggerUpdate" @pullingDown="onRefresh" @pullingUp="loadMore">
          <div v-if="recordType == 0">
            <div class="cent_table">
              <ul class="result_content">
                <li class="his_item dflex-f-j dflex-f-c" v-for="(i, index) in recordList" :key="index">
                  <div class="toptext dflex-j-s">
                    <div class="result dlfex-c">
                      <span class="ball">{{ i.nuberList[0] }}</span>
                      <span class="fuhao">+</span>
                      <span class="ball">{{ i.nuberList[1] }}</span>
                      <span class="fuhao">+</span>
                      <span class="ball">{{ i.nuberList[2] }}</span>
                      <span class="fuhao">=</span>
                      <span class="ball redball">{{ sumRsult(i) }}</span>
                    </div>
                    <span>{{ i.tema_dx }}{{ i.tema_ds }}/{{ i.lhb }}{{ isdui(i) }}</span>
                  </div>
                  <div class="bottomtext dflex-j-s">
                    <span>第{{ i.periodnumber }}期开奖</span><span>{{ i.resultTime }}</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div v-else>
            <div class="cent_table">
              <div class="table_th">
                <p class="thissue">期号</p>
                <p>和值</p>
                <p>大/小</p>
                <p>单/双</p>
                <p>大/小单</p>
                <p>大/小双</p>
              </div>
              <ul class="result_content content2">
                <li class="li_item dflex-j-s" v-for="(o, index) in recordList" :key="index">
                  <div class="inner inner_issue">
                    <span>{{ o.periodnumber }}</span>
                  </div>
                  <div class="inner">
                    <span class="gay">{{ sumRsult(o) }}</span>
                  </div>
                  <div class="inner">
                    <span :class="[o.tema_dx === '小' ? 'redtext' : 'bluetext']">{{ o.tema_dx }}</span>
                  </div>
                  <div class="inner">
                    <span :class="[o.tema_ds === '单' ? 'redtext' : 'bluetext']">{{ o.tema_ds }}</span>
                  </div>
                  <div class="inner">
                    <span :class="[o.tema_dx === '小' ? 'redtext' : 'bluetext']" v-if="o.tema_ds === '单'">{{ o.tema_dx }}{{ o.tema_ds }}</span>
                    <span class="gay" v-else>-</span>
                  </div>

                  <div class="inner">
                    <span :class="[o.tema_dx === '小' ? 'redtext' : 'bluetext']" v-if="o.tema_ds === '双'">{{ o.tema_dx }}{{ o.tema_ds }}</span>
                    <span class="gay" v-else>-</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </Scroll>
      </div>
    </div>

    <van-popup style="width: 100%" v-model="showTimePicker" position="bottom">
      <van-datetime-picker @cancel="showTimePicker = false" @confirm="confirmTime" v-model="currentDate" type="date" title="选择时间" :min-date="minDate" :max-date="maxDate" />
    </van-popup>
  </div>
</template>
<script>
import { localToday, formatDate } from '@/utils/util';
export default {
  data() {
    const now = new Date();
    return {
      isLoading: false,
      finished: false,
      showTimePicker: false,
      loading: false,
      list: [],
      recordType: 0,
      dateType: 'left',
      firstDay: '',
      endDay: '',
      isRequest: false,
      currentDate: now,
      minDate: new Date(2020, 10, 1),
      maxDate: now, // 今天
      isLastPage: true,
      triggerUpdate: 0,
      pageObj: {
        page: 1,
        pagesize: 10,
      },
      recordList: [],
    };
  },
  mounted() {
    const d = new Date(); //
    this.firstDay = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
    this.endDay = localToday();
    console.log('endDay', this.endDay);

    this.getList();
    console.log('this.$refs.scroll', this.$refs.scroll);
  },
  methods: {
    back() {
      window.history.go(-1);
    },
    changeDate(dateType) {
      this.dateType = dateType;
      if (this.dateType == 'first') {
        this.currentDate = new Date(...this.firstDay.split('-').map((v, i) => +v - (i === 1 ? 1 : 0)));
      } else {
        this.currentDate = new Date(...this.endDay.split('-').map((v, i) => +v - (i === 1 ? 1 : 0)));
      }
      this.showTimePicker = true;
    },
    changeType(type) {
      if (type == this.recordType) return;
      this.recordType = type;
      this.isRequest = false;
      this.recordList = [];
      if (this.recordType == 1) {
        this.pageObj.pagesize = 20;
      } else {
        this.pageObj.pagesize = 10;
      }
      this.pageObj.page = 1;
      this.getList();
    },
    confirmTime(e) {
      this.showTimePicker = false;
      if (this.dateType == 'first') {
        return (this.firstDay = formatDate(e));
      }
      this.endDay = formatDate(e);
    },
    getList() {
      return this.$apiFun
        .post('/api/trend', {
          ...this.pageObj,
          startTime: this.firstDay,
          endTime: this.endDay,
        })
        .then(res => {
          if (res.code === 200) {
            const { data } = res.data;
            const _recordList = data.map(e => ({
              ...e,
              nuberList: e.number.split(',').map(Number),
              resultTime: e.awardtime.slice(5),
            }));
            if (this.pageObj.page == 1) {
              this.recordList = _recordList;
            } else {
              this.recordList = [...this.recordList, ..._recordList];
            }
          }
          // 成功要resolve，失败 reject
          return Promise.resolve();
        })
        .catch(err => {
          // 网络或业务错误走这里
          return Promise.reject(err);
        })
        .finally(() => {
          this.loading = false;
          this.isRequest = false;
        });
    },
    onRefresh() {
      this.pageObj.page = 1;
      this.isLastPage = false;
      this.getList()
        .then(() => {
          this.$toast('刷新成功');
        })
        .catch(() => {
          this.$toast('刷新失败');
        });
    },
    loadMore() {
      this.pageObj.page++;
      this.getList(false)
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
    sumRsult(item) {
      return item.nuberList.reduce((a, b) => a + b, 0);
    },
    isdui(item) {
      const isnum = this.hasTwoSame(item.nuberList);
      if (isnum) {
        return `/对子`;
      }
    },
    hasTwoSame(arr) {
      if (arr.length !== 3) return false;

      const [a, b, c] = arr.map(Number); //

      return (a === b && a !== c) || (a === c && a !== b) || (b === c && b !== a);
    },
  },
};
</script>
<style lang="scss" scoped>
.LotteryTrend {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: scroll;
  background-color: #fff;
}
.LotteryTrend .tab_tittle {
  overflow: hidden;
  .item {
    width: 2.93333rem;
    background-color: #fff;
    border: 0.02667rem solid #007aff;
    flex: none;
    height: 0.93333rem;
    text-align: center;
    line-height: 0.93333rem;
    font-weight: 500;
  }
  .active {
    background-color: #007aff !important;
    color: #fff !important;
  }
  .item:first-child {
    border-right: none;
  }
}
.LotteryTrend .TimeShow {
  height: 1.2rem;
  width: 100%;
  padding-left: 0.4rem;
  padding-right: 0.4rem;
  margin: 0 auto;
  box-sizing: border-box;
  .left_area {
    width: 6.93333rem;
    .item {
      flex: 1;
      .date {
        font-size: 0.32rem;
        font-family: DIN;
        font-weight: 500;
        color: #424653;
        margin-right: 0.24rem;
      }
      .arrow {
        width: 0.18333rem;
        height: 0.1533rem;
      }
    }
    .bteween_text {
      width: 0.8rem;
      text-align: center;
      font-size: 0.29333rem;
      font-family: PingFang SC;
      font-weight: 700;
      color: #424653;
      -webkit-box-pack: center;
    }
  }
  .right_area {
    flex: 1;
  }
}
.LotteryTrend .content {
  height: calc(100vh - 3.36rem);
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  position: relative;
}
.content .scroll_wrapper {
  height: 100%;
  background: rgb(239, 239, 244);
}
.content .cent_table {
  padding-top: 3px;
}
.cent_table .result_content {
  padding-left: 0.26667rem;
  padding-right: 0.26667rem;
  background-color: #efeff4;
  height: 100%;
  .his_item {
    width: 100%;
    height: 2.53333rem;
    color: #999;
    background-color: #fff;
    margin-top: 0.26667rem;
    border-radius: 0.13333rem;
    padding-left: 0.4rem;
    padding-right: 0.4rem;
    box-sizing: border-box;
    .toptext {
      height: 1.2rem;
      .result {
        .ball {
          width: 0.8rem;
          height: 0.8rem;
          border-radius: 50%;
          background-color: #4a8ef9;
          justify-content: center;
          display: flex;
          font-size: 0.37333rem;
          color: #fff;
          align-items: center;
        }
        .fuhao {
          font-size: 0.42667rem;
          color: #333;
          margin-left: 0.13333rem;
          margin-right: 0.13333rem;
        }
        .redball {
          background-color: #f85959;
        }
      }
    }
    .bottomtext {
      display: flex;
      justify-content: space-between;
      font-size: 0.32rem;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #7e88ad;
      height: 1.33rem;
    }
  }
}
.cent_table .table_th {
  width: 100%;
  height: 1.2rem;
  color: #424653;
  font-size: 0.29333rem;
  display: flex;
  align-items: center;
  background-color: #f5f5fd;
  .thissue {
    width: 3.2rem !important;
    flex: auto;
    text-align: center;
  }
  p {
    flex: 20%;
    padding-left: 0;
    padding-right: 0;
    text-align: center;
  }
}
.cent_table .content2 {
  padding-left: 0 !important;
  padding-right: 0 !important;
}
.cent_table .li_item {
  width: 100%;
  border-bottom: 0.01333rem solid #e1e1e1;
  color: #424653;
  background-color: #fff;
  height: 1.33333rem;
  .inner_issue {
    width: 0.93rem !important;
    flex: auto !important;
  }
  .inner {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    span {
      border-radius: 0.13333rem;
      width: 1.2rem;
      height: 0.8rem;
      display: flex;
      justify-content: center;
      align-items: center;
      flex: none;
    }
    .redtext {
      background-color: #f74c32;
      color: #fff;
    }
    .gay {
      background: #eee;
    }
    .bluetext {
      background-color: #4a8ef9;
      color: #fff;
    }
  }
}
</style>
<style>
.LotteryTrend .content {
  height: calc(100vh - 3.36rem);
}
</style>
