export type Language = 'fr' | 'pt';

/** Resolve a saved language or the highest-priority supported browser preference. */
export function resolveLanguage(cookie: string | undefined, acceptLanguage: string | undefined): Language {
  const saved = cookie?.split(';').map(part => part.trim()).find(part => part.startsWith('maxial.language='))?.slice('maxial.language='.length);
  if (saved === 'fr' || saved === 'pt') return saved;
  const candidates = (acceptLanguage ?? '').split(',').flatMap((part, index) => {
    const match = /^\s*([a-zA-Z]{2,8}(?:-[a-zA-Z0-9]{1,8})*)(?:\s*;\s*q=(0(?:\.\d{0,3})?|1(?:\.0{0,3})?))?\s*$/.exec(part);
    if (!match) return [];
    const language = match[1]!.split('-')[0]!.toLowerCase();
    const quality = match[2] === undefined ? 1 : Number(match[2]);
    return (language === 'fr' || language === 'pt') && quality > 0 ? [{ language, quality, index }] : [];
  });
  candidates.sort((a, b) => b.quality - a.quality || a.index - b.index);
  return (candidates[0]?.language as Language | undefined) ?? 'pt';
}
