export function countWords(text) {
  if (typeof text !== "string" || text.length === 0) return 0;

  let count = 0;
  let insideWord = false;

  for (const character of text) {
    if (/\s/u.test(character)) {
      insideWord = false;
    } else if (!insideWord) {
      count += 1;
      insideWord = true;
    }
  }

  return count;
}
