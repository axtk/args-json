export function split(x: string): string[] {
  let words: string[] = [],
    word = "";

  let quote = "";
  let escaped = false;

  for (let i = 0; i < x.length; i++) {
    let c = x[i];

    if (!escaped && (c === "'" || c === '"')) {
      if (!quote) quote = c;
      else if (c === quote) quote = "";
    }

    escaped = c === "\\" && !escaped;

    if (/^\s/.test(c) && !quote) {
      if (word) words.push(word);
      word = "";
      continue;
    }

    word += c;
  }

  if (word) words.push(word);

  return words;
}
