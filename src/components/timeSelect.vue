<template>
  <div class="time-order-select">
    <div class="head_area dflex-j-s">
      <div class="leftImg" @click="$router.back()">
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAdCAYAAACjbey/AAACgklEQVRIS52UzWsTQRiHf++ktaVIixooiEIPHqTgQQIiCJpds7u1oqbZjT3Yk/SgB+tJPfhB0XpQFBRBRRQUQbH5KBSUbtJuoiCCUC/+AZ68SKtYRCRt5pVdaclu2k3qHmfm98y77zwzhP/6RgUwKt0orScfix3p6Iy2PScgycwfuFJJNg2Ix+Ptoi06CUBb2ZQx1hSgtze9oXubnCCi/kDFtxsCYrFYa9eWnnEQJX1h5m9LEHtDAel0OjK3IF8Q6HggPC+kUKanM5/DAELVrWcgDNWGGfhBkAnHzn8KOwVSdOsxEU4G/nkBIM2xMx+Xx1etQNXMBxB0yl82fjHLvlIx/752vA6gGuYdgM76d+bfkuhweSpbDnrjAyiGdYOA84FFf4irR2cKE8XVpFsBKEbqKkFcDiyqMChVsjOv1zLWA6i6eRFEY75uMxaJ5aBTzE+E6U6qbp0B4a7/XvCSZB4qF/KvGt0VUg3rJ4DO2oWS5XC5kH/SKOx5oBrWPIDNAVkmF+a+WLOzs4uNIBTXrRMCeAjCRn8POBftEoOZTKYa2gN3Mt6X7CGOvCPQ9sD5v3TsnKuy93iEHmPcSO8Q4LcAtgYgTx075yrNoQCvEt3cKUBlELp9ujI/minkXLXrIHUq708c29USaXUARH09IdwrTWVHQlVenkwcMndXJc0QsMkXYNxyCtlzvurWao5qJPcALQUAXYGeXHfs3KXlsdAXSdFS+4jEVN0RS1wpFbPXPJEaiaJo6QMk5BuAOgKyXSjZ2ZsNAW7ooD6gMSKTILTXQJgIp5sCuCFFM/tJUB5AWw3ke9OAf5WYSQkaJ0KrB2F8XRfAzahaagBC3PfyVTn8F5mSzLPPdrcaAAAAAElFTkSuQmCC"
          class="top_back"
        />
      </div>
      <span class="head_text"> 记录筛选</span>
      <span class="right_menu" @click.stop="confirmEvent">确认查询</span>
    </div>
    <div class="searchContent">
      <div class="btn_box">
        <span class="btn_item" @click="changeType(index + 1)" v-for="(i, index) in dateList" :key="index" :class="{ active: dateType == index + 1 }">
          {{ i }}
        </span>
      </div>
      <div class="tip">*当前系统支持查询最近36日的记录</div>
      <div class="date_box" v-show="dateType == 5">
        <div class="date_box_item dflex-j-s">
          <span class="text">开始时间</span>
          <div class="right" @click="changeDate('first')">
            <span class="date">{{ startTime }}</span>
            <van-icon name="arrow" size="14" />
          </div>
        </div>
        <div class="date_box_item dflex-j-s">
          <span class="text">结束时间</span>
          <div class="right" @click="changeDate('end')">
            <span class="date">{{ endTime }}</span>
            <van-icon name="arrow" size="14" />
          </div>
        </div>
      </div>
      <!-- <div class="type_box">
        <div class="date_box_item dflex-j-s">
          <span class="text">类型选择</span>
          <div class="right">
            <span class="date">全部</span>
            <van-icon name="arrow" size="14" />
          </div>
        </div>
      </div> -->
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
      dateList: ['今日', '昨日', '近7日', '近30日', '自定义'],
      dateType: '1',
      startTime: '',
      endTime: '',
      timeType: '',
      currentDate: now,
      showTimePicker: false,
      minDate: new Date(2020, 10, 1),
      maxDate: now, // 今天
    };
  },
  mounted() {
    const d = new Date(); //
    this.startTime = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
    this.endTime = localToday();
  },
  methods: {
    changeType(index) {
      if (this.dateType == index) return;
      this.dateType = index;
    },
    changeDate(type) {
      this.timeType = type;
      if (type == 'first') {
        this.currentDate = new Date(...this.startTime.split('-').map((v, i) => +v - (i === 1 ? 1 : 0)));
      } else {
        this.currentDate = new Date(...this.endTime.split('-').map((v, i) => +v - (i === 1 ? 1 : 0)));
      }
      this.showTimePicker = true;
    },
    confirmTime(e) {
      this.showTimePicker = false;
      if (this.timeType == 'first') {
        return (this.startTime = formatDate(e));
      }
      this.endTime = formatDate(e);
    },
    confirmEvent() {
      this.$emit('confirmEvent', { start_time: this.startTime, end_time: this.endTime, date_type: this.dateType });
    },
  },
};
</script>
<style lang="scss" scoped>
.head_area {
  height: 1.33333rem;
  background: #ffffffd6;
  display: flex;
  padding-left: 0.48rem;
  padding-right: 0.48rem;
  box-sizing: border-box;
  border-bottom: 0.02667rem solid #e1e1e1;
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
.searchContent {
  background-color: #fff;
  padding-top: 0.4rem;
  .btn_box {
    display: flex;
    flex-wrap: wrap;
    padding-left: 0.13333rem;
    padding-right: 0.13333rem;
    .btn_item {
      height: 1.06667rem;
      line-height: 1.06667rem;
      width: 2rem;
      text-align: center;
      background: #f3f4fa;
      border: 0.02667rem solid #e1e1e1;
      border-radius: 0.13333rem;
      color: #424653;
      margin-left: 0.26667rem;
      padding: 0;
      margin-bottom: 0.26667rem;
      border: none;
      font-size: 0.37333rem;
      font-family: PingFang SC;
      font-weight: 500;
    }
    .active {
      background: #f2eafa;
      border: 0.02667rem solid #9231f5;
      box-sizing: border-box;
      font-family: PingFang SC;
      font-weight: 500;
      color: #9231f5;
    }
  }
  .tip {
    font-size: 0.29333rem;
    font-family: PingFang SC;
    font-weight: 500;
    color: #7e88ad;
    line-height: 0.37333rem;
    padding-left: 0.4rem;
    text-align: left;
    padding-bottom: 0.4rem;
    border-bottom: 0.02667rem solid #dce1ee;
  }
  .date_box {
    .date_box_item {
      padding-left: 0.4rem;
      padding-right: 0.4rem;
      height: 1.33333rem;
      .text {
        font-size: 0.37333rem;
        font-family: PingFang SC;
        font-weight: 500;
        color: #1d2548;
      }
      .right {
        .date {
          font-size: 0.37333rem;
          font-family: PingFang SC;
          font-weight: 500;
          color: #1d2548;
        }
        i {
          margin-left: 0.21667rem;
        }
      }
    }
    .date_box_item:first-child {
      border-bottom: 0.02667rem solid #e1e1e1;
    }
  }
  .type_box {
    border-top: 0.26667rem solid #f3f3f6;
  }
}
</style>
<style>
.time-order-select .van-picker-column__item--selected .van-ellipsis {
  width: 2.4rem;
  height: 1.06667rem;
  line-height: 1.06667rem;
  text-align: center;
  border: 0.26667rem !important;
  background-color: #f3f4fa !important;
  border: none !important;
  font-size: 16px;
}
</style>
