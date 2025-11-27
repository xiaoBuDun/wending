<template>
  <div class="room-user">
    <div class="top_bar dflex-j-s">
      <img @click="$emit('close')" src="/static/img/arrow-left.png" style="width: 11px; height: 20px" />
      <div class="head-text">{{ '房间成员' }}</div>
    </div>
    <div class="room_content">
      <van-index-bar :index-list="indexList">
        <div class="member_group" v-for="(i, indenx) in roomUserList" :key="indenx">
          <div class="group_title">
            <van-index-anchor :index="i.key">{{ i.key }}</van-index-anchor>
          </div>
          <ul>
            <li class="dlfex-c" v-for="(o, os) in i.list" :key="os">
              <div class="avatar"><img :src="o.avatar" /></div>
              <span :class="[o.role == 3 ? 'colorD' : 'kfd']">{{ o.role == 3 ? '成员' : '客服' }}</span>
              <span>{{ o.nickname }}</span>
            </li>
          </ul>
        </div>
      </van-index-bar>
    </div>
  </div>
</template>
<script>
import { pinyin } from 'pinyin-pro';
export default {
  props: {
    roomUser: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  data() {
    return {
      indexList: ['客', ...Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))],
      roomUserList: [],
    };
  },
  mounted() {
    this.roomUserList = this.buildRoomUserList(this.roomUser);
    this.roomUserList = [
      {
        key: '客',
        title: `客服（1人）`,
        list: [
          {
            avatar: 'https://cgres2.mydfqz.com/uploads/site_2394_oss/icon/20250721/bf9ca4858b45cc0c6c542b63da2cb7bb.png',
            nickname: '乐娱客服(旺旺3333399)',
            role: '1',
          },
        ],
      },
      ...this.roomUserList,
    ];
    console.log('roomUserList', this.roomUserList);
  },
  methods: {
    getFirstLetter(str = '') {
      if (!str) return '#';
      const ch = str.charAt(0);
      // 如果是英文直接大写返回
      if (/[a-zA-Z]/.test(ch)) return ch.toUpperCase();
      const letter = pinyin(str, { pattern: 'first', toneType: 'none' })
        .replace(/\s+/g, '') // 去掉空格
        .charAt(0)
        .toUpperCase();
      return letter || '#';
    },
    buildRoomUserList(users = []) {
      // 1. 按首字母分组
      const groups = {};
      users.forEach(u => {
        const key = this.getFirstLetter(u.nickname);
        if (!groups[key]) groups[key] = [];
        groups[key].push({
          avatar: u.pic,
          userid: u.userid,
          nickname: u.nickname,
          role: 3, //权级
        });
      });

      // 排序 A->Z
      return Object.keys(groups)
        .sort((a, b) => a.localeCompare(b, 'zh-CN'))
        .map(key => ({
          key,
          title: `${key}（${groups[key].length}人）`,
          list: groups[key],
        }));
    },
  },
};
</script>
<style lang="scss" scoped>
.room-user {
  min-height: 100vh;
  .top_bar {
    height: 1.333rem;
    background: linear-gradient(90deg, #01d1ff, #0aabff);
    padding: 0 0.46667rem;
    border-bottom: 0.02667rem solid #eceff6;
    color: #fff;
    .head-text {
      flex: 1;
      text-align: center;
      font-size: 0.45333rem;
      font-weight: 700;
      color: #fff;
    }
  }

  .room_content {
    width: 100%;
    height: calc(100vh - 1.37rem);
    overflow-y: auto;
    .member_group {
      .group_title {
        font-size: 0.37333rem;
        color: #878b97;
        background-color: #f1f2f9;
      }
      ul {
        background: #fff;
        li {
          font-size: 0.42667rem;
          height: 1.6rem;
          padding-left: 0.4rem;
          box-sizing: border-box;
          .avatar {
            width: 1.06667rem;
            height: 1.06667rem;
            border-radius: 50%;
            overflow: hidden;
            img {
              width: 100%;
              height: 100%;
            }
          }
          .colorD {
            background: #9ea3c5;
          }
          .kfd {
            background: #f0647d;
          }
        }
        li > :nth-child(2) {
          margin: 0 0.26667rem;
          padding: 0 0.08rem;
          border-radius: 0.08rem;
          font-size: 0.26667rem;
          color: #fff;
        }
      }
    }
  }
}
</style>
