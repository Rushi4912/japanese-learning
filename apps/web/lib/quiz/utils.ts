export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function sampleWithoutReplacement<T>(items: T[], count: number): T[] {
  return shuffle(items).slice(0, Math.min(count, items.length));
}

export function buildMultipleChoice(
  correct: string,
  distractorPool: string[],
  optionCount = 4,
): { options: string[]; correctIndex: number } {
  const distractors = shuffle(
    [...new Set(distractorPool.filter((value) => value && value !== correct))],
  ).slice(0, optionCount - 1);

  if (distractors.length < optionCount - 1) {
    throw new Error("Not enough distractors to build a question.");
  }

  const options = shuffle([correct, ...distractors]);
  const correctIndex = options.indexOf(correct);

  if (correctIndex < 0) {
    throw new Error("Failed to assemble multiple-choice options.");
  }

  return { options, correctIndex };
}
