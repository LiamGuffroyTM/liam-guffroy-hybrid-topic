/** Turns raw code strings into syntax-highlighted HTML strings.
 *  Uses a simple token-based approach — no external deps needed.
 */
export function highlight(code: string): string {
  return code
    // comments
    .replace(/(\/\/[^\n]*)/g, '<span style="color:#484f58">$1</span>')
    // strings
    .replace(/('.*?'|".*?"|`.*?`)/g, '<span style="color:#a5d6ff">$1</span>')
    // keywords
    .replace(/\b(import|export|from|const|let|return|function|default|if|new|null|true|false|void|type|interface)\b/g,
      '<span style="color:#ff7b72">$1</span>')
    // 'use client'
    .replace(/(&apos;use client&apos;|&#x27;use client&#x27;)/g,
      '<span style="color:#ff7b72">$&</span>')
    // function calls
    .replace(/\b([a-z][a-zA-Z]+)\(/g, '<span style="color:#d2a8ff">$1</span>(')
    // numbers
    .replace(/\b(\d+)\b/g, '<span style="color:#f2cc60">$1</span>')
    // properties (after dot or in object key)
    .replace(/\.([a-zA-Z_]+)/g, '.<span style="color:#79c0ff">$1</span>');
}
