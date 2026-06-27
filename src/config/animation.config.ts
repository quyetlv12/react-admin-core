export const ANIMATION = {
  duration: {
    fast: 0.15,
    normal: 0.2,
    slow: 0.3,
  },
  easing: {
    default: [0.16, 1, 0.3, 1],
  },
} as const

export const motionTransition = {
  duration: ANIMATION.duration.normal,
  ease: ANIMATION.easing.default,
} as const
