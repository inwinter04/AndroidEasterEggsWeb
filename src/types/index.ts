export interface Interaction {
  type: 'tap' | 'longpress' | 'multiTap' | 'swipe'
  count?: number
  delay?: number
  action: 'toast' | 'animation' | 'navigate' | 'game'
  payload?: any
}

export interface EasterEgg {
  id: string
  version: string
  versionCode: number
  apiLevel: string
  name: string
  nickname: string
  description: string
  color: string
  textColor: string
  interactions: Interaction[]
  gameComponent?: string
}

export interface Bean {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  isLucky: boolean
}

export interface Cat {
  id: number
  name: string
  color: string
  x: number
  y: number
}

export interface Point {
  x: number
  y: number
}
