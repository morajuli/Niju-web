
export function calculateNextReview(difficulty: string) {
  const now = new Date()

  switch (difficulty) {
    case 'easy':
      now.setDate(now.getDate() + 7)
      break
    case 'medium':
      now.setDate(now.getDate() + 3)
      break
    default:
      now.setDate(now.getDate() + 1)
  }

  return now
}
