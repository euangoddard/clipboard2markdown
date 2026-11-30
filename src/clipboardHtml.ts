const HTML_ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
};

/**
 * The HTML to convert from a paste's clipboard data: the rich HTML when there
 * is some, otherwise the plain text as HTML (escaped, with its line breaks
 * kept). Undefined when the clipboard holds neither.
 */
export function clipboardHtml(data: DataTransfer | null): string | undefined {
  if (!data) return undefined;
  const html = data.getData('text/html');
  if (html) return html;
  const text = data.getData('text/plain');
  if (!text) return undefined;
  return text
    .replace(/[&<>]/g, (character) => HTML_ESCAPES[character])
    .replace(/\r?\n/g, '<br>');
}
