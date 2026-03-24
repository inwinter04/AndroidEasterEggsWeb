import type { EasterEgg } from '../types'

export const easterEggs: EasterEgg[] = [
  {
    id: 'jellybean',
    version: 'Jelly Bean',
    versionCode: 16,
    apiLevel: '4.1 - 4.3',
    name: 'Jelly Bean',
    nickname: 'Android 4.1',
    description: '豆子漂浮游戏',
    color: '#c5e1a5',
    textColor: '#33691e',
    interactions: [
      { type: 'tap', action: 'toast', payload: '随机版本号' },
      { type: 'longpress', action: 'game' }
    ],
    gameComponent: 'BeanBagGame'
  },
  {
    id: 'kitkat',
    version: 'KitKat',
    versionCode: 19,
    apiLevel: '4.4',
    name: 'KitKat',
    nickname: 'Android 4.4',
    description: '甜点展示柜',
    color: '#d7ccc8',
    textColor: '#3e2723',
    interactions: [
      { type: 'multiTap', count: 6, action: 'animation' },
      { type: 'longpress', action: 'navigate' }
    ],
    gameComponent: 'DessertCase'
  },
  {
    id: 'lollipop',
    version: 'Lollipop',
    versionCode: 21,
    apiLevel: '5.0',
    name: 'Lollipop',
    nickname: 'Android 5.0',
    description: '飞行游戏',
    color: '#e1bee7',
    textColor: '#4a148c',
    interactions: [
      { type: 'longpress', action: 'game' }
    ],
    gameComponent: 'LLandGame'
  },
  {
    id: 'marshmallow',
    version: 'Marshmallow',
    versionCode: 23,
    apiLevel: '6.0',
    name: 'Marshmallow',
    nickname: 'Android 6.0',
    description: '棉花糖',
    color: '#bdbdbd',
    textColor: '#212121',
    interactions: [
      { type: 'longpress', action: 'toast', payload: 'Android 6.0 Marshmallow' }
    ]
  },
  {
    id: 'nougat',
    version: 'Nougat',
    versionCode: 24,
    apiLevel: '7.0 - 7.1',
    name: 'Nougat',
    nickname: 'Android 7.0',
    description: '猫咪画廊',
    color: '#ffccbc',
    textColor: '#bf360c',
    interactions: [
      { type: 'longpress', action: 'game' }
    ],
    gameComponent: 'NekoLand'
  },
  {
    id: 'oreo',
    version: 'Oreo',
    versionCode: 26,
    apiLevel: '8.0 - 8.1',
    name: 'Oreo',
    nickname: 'Android 8.0',
    description: '章鱼水族箱',
    color: '#eceff1',
    textColor: '#263238',
    interactions: [
      { type: 'multiTap', count: 5, action: 'animation' },
      { type: 'longpress', action: 'game' }
    ],
    gameComponent: 'OcquariumGame'
  },
  {
    id: 'pie',
    version: 'Pie',
    versionCode: 28,
    apiLevel: '9.0',
    name: 'Pie',
    nickname: 'Android 9.0',
    description: '绘画板',
    color: '#f8bbd0',
    textColor: '#880e4f',
    interactions: [
      { type: 'tap', action: 'game' }
    ],
    gameComponent: 'PiePaint'
  },
  {
    id: 'q',
    version: 'Q',
    versionCode: 29,
    apiLevel: '10.0',
    name: 'Q',
    nickname: 'Android 10',
    description: '安卓10彩蛋',
    color: '#b2dfdb',
    textColor: '#004d40',
    interactions: [
      { type: 'longpress', action: 'toast', payload: 'Android 10 Q' }
    ]
  },
  {
    id: 'r',
    version: 'R',
    versionCode: 30,
    apiLevel: '11.0',
    name: 'R',
    nickname: 'Android 11',
    description: '安卓11彩蛋',
    color: '#d1c4e9',
    textColor: '#311b92',
    interactions: [
      { type: 'longpress', action: 'toast', payload: 'Android 11 R' }
    ]
  },
  {
    id: 's',
    version: 'S',
    versionCode: 31,
    apiLevel: '12.0',
    name: 'S',
    nickname: 'Android 12',
    description: '太空彩蛋',
    color: '#bbdefb',
    textColor: '#0d47a1',
    interactions: [
      { type: 'longpress', action: 'toast', payload: 'Android 12 Snowcone' }
    ]
  },
  {
    id: 'tiramisu',
    version: 'Tiramisu',
    versionCode: 33,
    apiLevel: '13.0',
    name: 'Tiramisu',
    nickname: 'Android 13',
    description: '提拉米苏',
    color: '#ffe0b2',
    textColor: '#e65100',
    interactions: [
      { type: 'longpress', action: 'toast', payload: 'Android 13 Tiramisu' }
    ]
  },
  {
    id: 'upsidedowncake',
    version: 'UpsideDownCake',
    versionCode: 34,
    apiLevel: '14.0',
    name: 'Upside Down Cake',
    nickname: 'Android 14',
    description: '翻转蛋糕',
    color: '#b2ebf2',
    textColor: '#006064',
    interactions: [
      { type: 'longpress', action: 'toast', payload: 'Android 14 Upside Down Cake' }
    ]
  }
]

export function getEasterEggById(id: string): EasterEgg | undefined {
  return easterEggs.find(egg => egg.id === id)
}
