<template>
  <v-container fluid class="rankings-container">
    <v-row>
      <v-col cols="12" md="4" class="rankings-section">
        <v-card class="rankings-card">
          <v-card-title class="rankings-title">
            <v-icon color="primary" left>mdi-gamepad-variant</v-icon>
            游戏排行榜
          </v-card-title>
          <v-divider class="divider-custom"></v-divider>
          <v-list dense class="list-custom">
            <v-fade-transition group>
              <v-list-item v-for="(item, index) in gameRankings" :key="item.id">
                <v-list-item-icon>
                  <span class="rank-number">{{ index + 1 }}</span>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="player-name">{{ item.name }}</v-list-item-title>
                  <v-list-item-subtitle class="player-score">得分: {{ item.score }}</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon color="secondary" class="star-icon">mdi-star</v-icon>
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
          <v-divider class="divider-custom"></v-divider>
          <v-list dense class="list-custom">
            <v-fade-transition group>
              <v-list-item v-for="(item, index) in timeRankings" :key="item.id">
                <v-list-item-icon>
                  <span class="rank-number">{{ index + 1 }}</span>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="player-name">{{ item.name }}</v-list-item-title>
                  <v-list-item-subtitle class="player-time">时间: {{ item.time }}</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon color="secondary" class="trophy-icon">mdi-trophy</v-icon>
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
          <v-divider class="divider-custom"></v-divider>
          <v-list dense class="list-custom">
            <v-fade-transition group>
              <v-list-item v-for="(item, index) in levelRankings" :key="item.id">
                <v-list-item-icon>
                  <span class="rank-number">{{ index + 1 }}</span>
                </v-list-item-icon>
                <v-list-item-content>
                  <v-list-item-title class="player-name">{{ item.name }}</v-list-item-title>
                  <v-list-item-subtitle class="player-level">等级: {{ item.level }}</v-list-item-subtitle>
                </v-list-item-content>
                <v-list-item-action>
                  <v-icon color="secondary" class="level-icon">mdi-alpha-g-circle-outline</v-icon>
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

<style lang="scss" scoped>
@import '~vuetify/src/styles/styles.scss';

.rankings-container {
  padding: 40px;
  background: linear-gradient(135deg, #2c3e50, #34495e);
  min-height: 100vh;

  .rankings-card {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 15px;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    padding: 20px;

    .rankings-title {
      font-size: 1.8em;
      font-weight: bold;
      color: #ffffff;
      margin-bottom: 15px;
    }

    .divider-custom {
      border-color: rgba(255, 255, 255, 0.3);
      margin-bottom: 15px;
    }

    .list-custom {
      .v-list-item {
        background: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
        margin-bottom: 10px;
        transition: background 0.3s;

        &:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .rank-number {
          font-size: 1.2em;
          font-weight: bold;
          color: #ffeb3b;
          margin-right: 10px;
        }

        .player-name,
        .player-score,
        .player-time,
        .player-level {
          color: #ffffff;
        }

        .star-icon,
        .trophy-icon,
        .level-icon {
          font-size: 1.2em;
          color: #ffeb3b;
        }
      }
    }
  }
}
</style>