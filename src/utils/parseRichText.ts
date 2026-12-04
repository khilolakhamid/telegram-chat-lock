export type RichTextToken = { type: 'text'; value: string } | { type: 'emoji'; id: string };

const EMOJI_TOKEN = /:([a-z0-9_-]+):/gi;

/** Splits message text into plain text and custom emoji tokens such as `:emoji-hey:`. */
export function parseRichText(text: string, isKnownEmoji: (id: string) => boolean): RichTextToken[] {
  const tokens: RichTextToken[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(EMOJI_TOKEN)) {
    const [raw, id] = match;
    if (!isKnownEmoji(id)) continue;
    if (match.index > lastIndex) tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    tokens.push({ type: 'emoji', id });
    lastIndex = match.index + raw.length;
  }
  if (lastIndex < text.length) tokens.push({ type: 'text', value: text.slice(lastIndex) });
  return tokens;
}

/** Text with emoji tokens replaced (for the chat list preview). */
export function stripEmojiTokens(text: string, label: (id: string) => string | undefined): string {
  return text.replace(EMOJI_TOKEN, (raw, id: string) => label(id) ?? raw);
}
