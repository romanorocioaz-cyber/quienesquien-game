export type RandomSource = () => number;

export function shuffle<T>(
  items: readonly T[],
  random: RandomSource = Math.random,
): T[] {
  const shuffledItems = [...items];

  for (let currentIndex = shuffledItems.length - 1; currentIndex > 0; currentIndex -= 1) {
    const randomIndex = Math.floor(random() * (currentIndex + 1));
    const currentItem = shuffledItems[currentIndex];

    shuffledItems[currentIndex] = shuffledItems[randomIndex];
    shuffledItems[randomIndex] = currentItem;
  }

  return shuffledItems;
}

