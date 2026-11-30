import { describe, expect, it } from 'vitest';
import { clipboardHtml } from '../src/clipboardHtml';

const clipboard = (contents: Record<string, string>) =>
  ({ getData: (type: string) => contents[type] ?? '' }) as DataTransfer;

describe('clipboardHtml', () => {
  it('prefers the rich HTML', () => {
    expect(
      clipboardHtml(clipboard({ 'text/html': '<b>x</b>', 'text/plain': 'x' })),
    ).toBe('<b>x</b>');
  });

  it('falls back to the plain text, escaped, with its line breaks kept', () => {
    expect(clipboardHtml(clipboard({ 'text/plain': '<a> & b\r\nc\nd' }))).toBe(
      '&lt;a&gt; &amp; b<br>c<br>d',
    );
  });

  it('is undefined for an empty clipboard or no clipboard data', () => {
    expect(clipboardHtml(clipboard({}))).toBeUndefined();
    expect(clipboardHtml(null)).toBeUndefined();
  });
});
