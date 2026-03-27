export interface BoostMessage {
  text: string
  category: 'cheer' | 'care' | 'work' | 'comfort'
}

export const BOOST_MESSAGES: BoostMessage[] = [
  // 격려
  { text: '꽥꽥! 오늘도 열심히 하고 있네요! 잠깐 쉬어가요 🦆', category: 'cheer' },
  { text: '꽥꽥꽥! 회의 많았죠? 저랑 5분만 쉬어요 ☕', category: 'cheer' },
  { text: '꽥 (= 오늘도 충분히 잘하고 있어요) 🦆', category: 'cheer' },
  { text: '완벽하지 않아도 괜찮아요. 충분히 잘하고 있어요 💪', category: 'cheer' },
  { text: '오늘도 출근한 것만으로도 대단해요! 꽥꽥! 🦆', category: 'cheer' },
  { text: '잠깐 눈 감고 심호흡 한 번 해볼까요? 🌿', category: 'cheer' },
  { text: '꽥! 오늘 하루도 파이팅이에요! 🦆', category: 'cheer' },
  { text: '지금 이 순간도 최선을 다하고 있잖아요 ✨', category: 'cheer' },
  { text: '조금만 더! 저도 응원하고 있어요 🦆', category: 'cheer' },
  { text: '꽥꽥! 잠깐 물 한 잔 마시고 오는 건 어때요? 💧', category: 'cheer' },
  // 케어 요청
  { text: '꽥... 저 배고파요. 물고기 주실 수 있어요? 🐟', category: 'care' },
  { text: '꽥꽥! 심심해요! 잠깐 놀아줄 수 있어요? ⭐', category: 'care' },
  { text: '꽥... 피곤해요. 점심시간에 같이 낮잠 자요 😴', category: 'care' },
  { text: '빵조각 던져주세요! 받아먹을 자신 있어요! 🍞', category: 'care' },
  { text: '저도 힘내고 있어요! 우리 같이 쉬어가요 🦆', category: 'care' },
  // 업무 공감
  { text: '꽥꽥! 오늘 마감 있어요? 저도 응원하고 있어요!', category: 'work' },
  { text: '회의 자료 잘 됐어요? 당신은 능력자예요 ✨', category: 'work' },
  { text: '오늘 퇴근 후 뭐 하고 싶어요? 생각만 해도 힘나잖아요! 🦆', category: 'work' },
  { text: '꽥! 오리도 가끔 물에 발 담그고 쉬어요. 당신도 잠깐 쉬어요!', category: 'work' },
  { text: '점심 맛있게 드셨어요? 잘 먹어야 오후도 파이팅! 🍱', category: 'work' },
  { text: '오늘 힘든 일 있었나요? 저한테 얘기해줘도 괜찮아요 🦆', category: 'work' },
  { text: '꽥꽥! 커피 한 잔 마시고 다시 시작해요 ☕', category: 'work' },
  { text: '오늘 작은 성취가 있었다면 스스로 칭찬해줘요! 🎉', category: 'work' },
  // 소소한 위로
  { text: '꽥! 실수해도 괜찮아요. 오리도 가끔 넘어져요 🦆', category: 'comfort' },
  { text: '힘든 날도 있어요. 그래도 여기까지 온 것만으로 대단해요', category: 'comfort' },
  { text: '완벽한 하루보다 충분한 하루면 돼요 🌿', category: 'comfort' },
  { text: '꽥꽥... 오늘 많이 지쳤죠? 괜찮아요, 수고했어요 🦆', category: 'comfort' },
  { text: '내일의 나에게 기대해봐요. 오늘보다 더 잘할 거예요 🌱', category: 'comfort' },
  { text: '잠깐 창밖 보는 건 어때요? 하늘도 예쁠 거예요 ☁️', category: 'comfort' },
  { text: '당신이 열심히 하는 거 저는 다 알고 있어요 🦆', category: 'comfort' },
  { text: '꽥! 숨 한번 크게 쉬어요. 잘 하고 있어요 🌿', category: 'comfort' },
]

export function pickRandomMessage(
  category?: BoostMessage['category'],
): BoostMessage {
  const pool = category
    ? BOOST_MESSAGES.filter((m) => m.category === category)
    : BOOST_MESSAGES
  return pool[Math.floor(Math.random() * pool.length)]
}

export function pickCareMessage(hunger: number, happiness: number): BoostMessage | null {
  if (hunger <= 25) return { text: '꽥... 배가 너무 고파요. 물고기 주세요! 🐟', category: 'care' }
  if (happiness <= 25) return { text: '꽥꽥! 너무 심심해요! 같이 놀아요! ⭐', category: 'care' }
  return null
}
