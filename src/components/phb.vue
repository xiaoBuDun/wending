<template>
    <v-container fluid class="rankings-container">
      <v-row>
        <v-col cols="12" md="4" class="rankings-section">
          <v-card class="rankings-card">
            <v-card-title class="rankings-title">
              <v-icon color="primary" left>mdi-gamepad-variant</v-icon>
              游戏排行榜
            </v-card-title>
            <v-divider></v-divider>
            <v-list dense>
              <v-fade-transition group>
                <v-list-item v-for="(item, index) in gameRankings" :key="item.id">
                  <v-list-item-icon>
                    <span class="rank-number">{{ index + 1 }}</span>
                  </v-list-item-icon>
                  <v-list-item-content>
                    <v-list-item-title>{{ item.name }}</v-list-item-title>
                    <v-list-item-subtitle>得分: {{ item.score }}</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <v-icon color="secondary">mdi-star</v-icon>
                  </v-list-item-action>
                </v-list-item>
              </v-fade-transition>
            </v-list>
          </v-card>
        </v-col>
        <v-col cols="12" md="4" class="rankings-section">
          <v-card class="rankings-card">
            <v-card-title class="rankings-title">
              <v-icon color="primary" left>mdi-clock-outline</v-icon>
              时间排行榜
            </v-card-title>
            <v-divider></v-divider>
            <v-list dense>
              <v-fade-transition group>
                <v-list-item v-for="(item, index) in timeRankings" :key="item.id">
                  <v-list-item-icon>
                    <span class="rank-number">{{ index + 1 }}</span>
                  </v-list-item-icon>
                  <v-list-item-content>
                    <v-list-item-title>{{ item.name }}</v-list-item-title>
                    <v-list-item-subtitle>时间: {{ item.time }}</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <v-icon color="secondary">mdi-trophy</v-icon>
                  </v-list-item-action>
                </v-list-item>
              </v-fade-transition>
            </v-list>
          </v-card>
        </v-col>
        <v-col cols="12" md="4" class="rankings-section">
          <v-card class="rankings-card">
            <v-card-title class="rankings-title">
              <v-icon color="primary" left>mdi-alpha-l-circle-outline</v-icon>
              等级排行榜
            </v-card-title>
            <v-divider></v-divider>
            <v-list dense>
              <v-fade-transition group>
                <v-list-item v-for="(item, index) in levelRankings" :key="item.id">
                  <v-list-item-icon>
                    <span class="rank-number">{{ index + 1 }}</span>
                  </v-list-item-icon>
                  <v-list-item-content>
                    <v-list-item-title>{{ item.name }}</v-list-item-title>
                    <v-list-item-subtitle>等级: {{ item.level }}</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <v-icon color="secondary">mdi-alpha-g-circle-outline</v-icon>
                  </v-list-item-action>
                </v-list-item>
              </v-fade-transition>
            </v-list>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </template>
  
  <script>
  export default {
    name: 'Rankings',
    data() {
      return {
        gameRankings: [
          { id: 1, name: '玩家A', score: 1500 },
          { id: 2, name: '玩家B', score: 1450 },
          { id: 3, name: '玩家C', score: 1400 },
          // 添加更多数据...
        ],
        timeRankings: [
          { id: 1, name: '玩家X', time: '00:45:23' },
          { id: 2, name: '玩家Y', time: '00:47:10' },
          { id: 3, name: '玩家Z', time: '00:49:05' },
          // 添加更多数据...
        ],
        levelRankings: [
          { id: 1, name: '玩家M', level: 25 },
          { id: 2, name: '玩家N', level: 22 },
          { id: 3, name: '玩家O', level: 20 },
          // 添加更多数据...
        ],
      };
    },
  };
  </script>
  
  <style scoped>
  .rankings-container {
    padding: 20px;
    background-color: #f5f5f5;
  }
  
  .rankings-card {
    background-color: #ffffff;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;
  }
  
  .rankings-title {
    font-size: 1.5em;
    font-weight: bold;
    color: #333333;
  }
  
  .rank-number {
    font-weight: bold;
    color: #ffffff;
    background-color: #ff9800;
    border-radius: 50%;
    width: 24px;
    height: 24px;
    text-align: center;
    line-height: 24px;
  }
  
  .rankings-section {
    padding: 10px;
  }
  </style>