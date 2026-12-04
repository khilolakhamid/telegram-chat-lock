import { describe, expect, it } from 'vitest';
import { parseRichText, stripEmojiTokens } from '@/utils/parseRichText';

const known = (id: string) => id === 'emoji-hey';

describe('parseRichText', () => {
  it('splits text and known emoji tokens', () => {
    expect(parseRichText('Hey! :emoji-hey: there', known)).toEqual([
      { type: 'text', value: 'Hey! ' },
      { type: 'emoji', id: 'emoji-hey' },
      { type: 'text', value: ' there' },
    ]);
  });

  it('leaves unknown tokens as plain text', () => {
    expect(parseRichText('a :unknown: b', known)).toEqual([{ type: 'text', value: 'a :unknown: b' }]);
  });
});

describe('stripEmojiTokens', () => {
  it('replaces known tokens with their labels', () => {
    const label = (id: string) => (id === 'emoji-hey' ? '👋' : undefined);
    expect(stripEmojiTokens('Hey! :emoji-hey: :other:', label)).toBe('Hey! 👋 :other:');
  });
});
