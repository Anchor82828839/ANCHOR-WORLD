import { answers } from "../answers/index.js";

export { answers };

// The visible question field is the only lookup key.
// Case, punctuation, and extra spaces do not affect matching.
function normalize(value) {
  return String(value ?? "")
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function findAnswer(userInput) {
  const query = normalize(userInput);
  if (!query) return fallbackMessage();

  const records = answers
    .filter(item => item && item.question && item.answer)
    .map(item => ({ item, key: normalize(item.question) }))
    .filter(record => record.key);

  // Prefer an exact match after removing case and punctuation differences.
  const exact = records.find(record => record.key === query);
  if (exact) return exact.item.answer;

  // Also accept the saved question when it appears as part of a longer message,
  // or a longer saved question when the user types its distinctive full phrase.
  const contained = records
    .filter(record => query.includes(record.key) || record.key.includes(query))
    .sort((a, b) => b.key.length - a.key.length)[0];
  if (contained && query.length >= 4) return contained.item.answer;

  return fallbackMessage();
}

function fallbackMessage() {
  return "Hey, listen. We don't answer custom questions unless you're an admin. Please answer the questions people asked this week below.";
}
