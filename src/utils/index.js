
/** 数字投注静态赔率表（无任何响应式负担） */
export const NUMBER_ODDS_STATIC = [
  { txt: '0',  ratio: '1:300.00', type: 'num0'  },
  { txt: '1',  ratio: '1:100.00', type: 'num1'  },
  { txt: '2',  ratio: '1:80.00',  type: 'num2'  },
  { txt: '3',  ratio: '1:50.00',  type: 'num3'  },
  { txt: '4',  ratio: '1:40.00',  type: 'num4'  },
  { txt: '5',  ratio: '1:30.00',  type: 'num5'  },
  { txt: '6',  ratio: '1:20.00',  type: 'num6'  },
  { txt: '7',  ratio: '1:15.00',  type: 'num7'  },
  { txt: '8',  ratio: '1:13.00',  type: 'num8'  },
  { txt: '9',  ratio: '1:13.00',  type: 'num9'  },
  { txt: '10', ratio: '1:13.00', type: 'num10' },
  { txt: '11', ratio: '1:13.00', type: 'num11' },
  { txt: '12', ratio: '1:13.00', type: 'num12' },
  { txt: '13', ratio: '1:11.00', type: 'num13' },
  { txt: '14', ratio: '1:11.00', type: 'num14' },
  { txt: '15', ratio: '1:13.00', type: 'num15' },
  { txt: '16', ratio: '1:13.00', type: 'num16' },
  { txt: '17', ratio: '1:13.00', type: 'num17' },
  { txt: '18', ratio: '1:13.00', type: 'num18' },
  { txt: '19', ratio: '1:13.00', type: 'num19' },
  { txt: '20', ratio: '1:15.00', type: 'num20' },
  { txt: '21', ratio: '1:20.00', type: 'num21' },
  { txt: '22', ratio: '1:30.00', type: 'num22' },
  { txt: '23', ratio: '1:40.00', type: 'num23' },
  { txt: '24', ratio: '1:50.00', type: 'num24' },
  { txt: '25', ratio: '1:80.00', type: 'num25' },
  { txt: '26', ratio: '1:100.00', type: 'num26' },
  { txt: '27', ratio: '1:300.00', type: 'num27' }
]

// src/constants/hotOddsStatic.js

/** 热门玩法静态配置（大小单双、组合、牌型） */
export const HOT_ODDS_STATIC = [
  // 大小单双
  { txt: '大',   ratio: '1:3.20', type: 'big' ,types:1      },
  { txt: '小',   ratio: '1:3.20', type: 'small' ,types:1     },
  { txt: '单',   ratio: '1:3.20', type: 'odd'   ,types:1     },
  { txt: '双',   ratio: '1:3.20', type: 'even'   ,types:1    },

  // 组合
  { txt: '大单', ratio: '1:6.60', type: 'bigOdd'    },
  { txt: '大双', ratio: '1:6.60', type: 'bigEven'   },
  { txt: '小单', ratio: '1:6.80', type: 'smallOdd'  },
  { txt: '小双', ratio: '1:6.60', type: 'smallEven' },

  // 极值 / 龙虎 / 牌型
  { txt: '极大', ratio: '1:12.00', type: 'maximum'  },
  { txt: '龙',   ratio: '1:2.80',  type: 'dragon'   },
  { txt: '虎',   ratio: '1:2.80',  type: 'tiger'    },
  { txt: '豹',   ratio: '1:2.80',  type: 'leopard'  },
  { txt: '极小', ratio: '1:12.00', type: 'minimum'  },
  { txt: '对子', ratio: '1:3.00',  type: 'pair'     },
  { txt: '顺子', ratio: '1:12.00', type: 'straight' },
  { txt: '豹子', ratio: '1:80.00', type: 'triples'  }
]