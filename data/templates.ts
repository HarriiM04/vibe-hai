export interface Template {
  id: string
  label: string
  emoji: string
  lottieUrl: string
  color: string
  gradient: string
  captions: string[]
}

export const templates: Template[] = [
  {
    id: 'funny',
    label: 'Funny',
    emoji: '😂',
    lottieUrl: 'https://assets-v2.lottiefiles.com/a/61e306a6-658a-11ef-894d-939a3689820d/V0gWKd9grE.lottie',
    color: '#FFD93D',
    gradient: 'from-yellow-400 to-orange-500',
    captions: [
      'This is literally you right now 💀',
      "Bhai I can't stop laughing 🤣",
      'Your spirit animal has arrived 😭',
      'Tag karo yaar, too accurate 😂',
    ],
  },
  {
    id: 'birthday',
    label: 'Birthday',
    emoji: '🎂',
    lottieUrl: 'https://assets-v2.lottiefiles.com/a/c89f5da2-1808-11ee-a1d3-37cd56c4f726/i0ACJos9yU.lottie',
    color: '#FF6B9D',
    gradient: 'from-pink-500 to-purple-600',
    captions: [
      'Happy Birthday legend! 🎂🔥',
      'Getting old bhai, still the best 🎉',
      'May your day be absolutely chaotic 🥳',
      'Another year of being awesome 🎊',
    ],
  },
  {
    id: 'love',
    label: 'Love',
    emoji: '❤️',
    lottieUrl: 'https://assets-v2.lottiefiles.com/a/ff1d0446-1151-11ee-be7c-d312ac165ef1/U5gFNow5tq.lottie',
    color: '#FF4B6E',
    gradient: 'from-red-400 to-pink-600',
    captions: [
      'Missing you like crazy right now 🥺',
      'You make everything better ❤️',
      'Just thinking about you today 💕',
      'You mean everything to me 🫶',
    ],
  },
  {
    id: 'angry',
    label: 'Angry',
    emoji: '😡',
    lottieUrl: 'https://assets-v2.lottiefiles.com/a/9d140e5e-1121-11ef-a147-0f8f2c5fd446/9pFCiaVYOQ.lottie',
    color: '#FF6B35',
    gradient: 'from-orange-500 to-red-600',
    captions: [
      'We need to talk. RIGHT NOW. 😤',
      'You know exactly what you did 😡',
      'I am NOT talking to you 🔥',
      'Fix this before I lose it 😤',
    ],
  },
]

export function getTemplate(id: string): Template | undefined {
  return templates.find((t) => t.id === id)
}
