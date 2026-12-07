import type { Language } from './language.js';
import { translate } from './translations.js';

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
}
type Context = { language: Language; returnTo: string; token?: string };
const defaultContext: Context = { language: 'pt', returnTo: '/' };
function page(title: string, content: string, context: Context) {
  const { language, returnTo, token } = context;
  const frenchFlag = '<svg aria-hidden="true" focusable="false" viewBox="0 0 30 20"><path fill="#002395" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#ed2939" d="M20 0h10v20H20z"/></svg>';
  const portugueseFlag = '<svg aria-hidden="true" focusable="false" viewBox="0 0 30 20"><path fill="#006600" d="M0 0h12v20H0z"/><path fill="#d20a11" d="M12 0h18v20H12z"/><circle cx="12" cy="10" r="4" fill="#ffdf00"/><path fill="#fff" stroke="#d20a11" stroke-width=".7" d="M9.8 7.3h4.4v4.1a2.2 2.2 0 0 1-4.4 0z"/><path fill="#003399" d="M11.5 8.3h1v2.8h-1z"/></svg>';
  const flags = `<nav class="languages" aria-label="${language === 'fr' ? 'Langue' : 'Idioma'}"><form method="post" action="/language"><input type="hidden" name="returnTo" value="${escapeHtml(returnTo)}">${token ? `<input type="hidden" name="token" value="${escapeHtml(token)}">` : ''}<button name="language" value="fr" aria-label="Français"${language === 'fr' ? ' aria-current="true"' : ''}>${frenchFlag}</button><button name="language" value="pt" aria-label="Português"${language === 'pt' ? ' aria-current="true"' : ''}>${portugueseFlag}</button></form></nav>`;
  return `<!doctype html><html lang="${language === 'fr' ? 'fr' : 'pt-PT'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} | Maxial</title><link rel="stylesheet" href="/style.css"></head><body>${flags}<main><h1>${escapeHtml(title)}</h1>${content}</main></body></html>`;
}
export function loginView(message = '', context: Context = { language: 'pt', returnTo: '/login' }) {
  const t = (value: string) => escapeHtml(translate(context.language, value));
  return page(t('Sign in'), `${message ? `<p role="alert">${t(message)}</p>` : ''}<form method="post" action="/login"><label for="username">${t('Username')}</label><input id="username" name="username" autocomplete="username" required maxlength="200"><label for="password">${t('Password')}</label><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="1024"><button>${t('Sign in')}</button></form>`, context);
}
/** Render lookup results and show administrator navigation only for that session role. */
export function searchView(value = '', message = '', number?: string, administrator = false, context: Context = defaultContext) {
  const t = (text: string) => escapeHtml(translate(context.language, text));
  return page(t('Find a photo'), `${administrator ? `<p><a href="/admin/upload">${t('Upload a photo')}</a></p>` : ''}<form method="post" action="/logout" class="logout"><button>${t('Sign out')}</button></form><form method="get" action="/"><label for="number">${t('Photo number')}</label><input id="number" name="number" type="text" inputmode="numeric" pattern="[0-9]{1,4}" maxlength="4" value="${escapeHtml(value)}" required><button>${t('Show photo')}</button></form>${message ? `<p role="alert">${t(message)}</p>` : ''}${number ? `<figure><img src="/photos/${number}" alt="${context.language === 'fr' ? 'Photo' : 'Fotografia'} ${number}"><figcaption>${context.language === 'fr' ? 'Photo' : 'Fotografia'} ${number}</figcaption></figure>` : ''}`, context);
}
export const stylesheet = `*{box-sizing:border-box}input{min-width:0;width:100%}:root{font:18px system-ui;color:#183233;background:#f3f6f3}body{margin:0;padding:2rem 1rem}main{max-width:48rem;margin:auto;background:white;padding:2rem;border-radius:1rem}h1{margin-top:0}form{display:grid;gap:.7rem;max-width:24rem}input,button{font:inherit;padding:.7rem;border-radius:.4rem;border:1px solid #9aabab}button{background:#175a50;color:white;cursor:pointer}button:focus-visible,input:focus-visible{outline:3px solid #b85a18;outline-offset:3px}.logout{margin-bottom:2rem}figure{margin:2rem 0 0}img{max-width:100%;height:auto}figcaption{margin-top:.5rem}[role=alert]{color:#9b241e}.languages{display:flex;justify-content:flex-end;max-width:48rem;margin:0 auto .5rem}.languages form{display:flex;gap:.5rem}.languages button{line-height:1;background:white;padding:.35rem}.languages svg{display:block;width:30px;height:20px;border:1px solid #9aabab;border-radius:2px}.languages button[aria-current]{outline:3px solid #175a50}`;
/** Render one native photo picker. */
export function uploadView(message = '', context: Context = { language: 'pt', returnTo: '/admin/upload' }): string {
  const t = (value: string) => escapeHtml(translate(context.language, value));
  return page(t('Upload a photo'), `<p><a href="/">${t('Back to search')}</a></p><p>${t('PNG, JPEG or HEIC/HEIF. Maximum 30 MB. Photos are resized without cropping and saved as PNG below 100 kB.')}</p>${message ? `<p role="alert">${t(message)}</p>` : ''}<form method="post" action="/admin/upload" enctype="multipart/form-data"><label for="upload-number">${t('Photo number')}</label><input id="upload-number" name="number" inputmode="numeric" pattern="[0-9]{1,4}" maxlength="4" required><label for="upload-photo">${t('Choose a file')}</label><input id="upload-photo" type="file" name="photo" accept="image/*,.heic,.heif" required><button>${t('Upload photo')}</button></form>`, context);
}
/** Identify the pending replacement and require an explicit confirmation. */
export function confirmationView(pending: { number: string; token: string }, conflict: boolean, context: Context = defaultContext): string {
  const { number, token } = pending;
  const t = (value: string) => escapeHtml(translate(context.language, value));
  const description = context.language === 'fr' ? `Remplacer la photo ${number} ? La photo actuelle reste disponible jusqu’à confirmation.` : `Substituir a fotografia ${number}? A fotografia atual permanece disponível até confirmar.`;
  return page(t('Replace a photo?'), `${conflict ? `<p role="alert">${t('The existing photo changed. Review it again before confirming.')}</p>` : ''}<p>${description}</p><h2>${t('Current photo')}</h2><img src="/photos/${number}" alt="${t('Current photo')} ${number}"><h2>${t('Prepared photo')}</h2><img src="/admin/upload/${token}/preview" alt="${t('Prepared photo')} ${number}"><form method="post" action="/admin/upload/${token}/confirm"><button>${t('Confirm replacement')}</button></form><form method="post" action="/admin/upload/${token}/cancel"><button>${t('Cancel replacement')}</button></form>`, { ...context, returnTo: 'review', token });
}
/** Render a localized error page. */
export function errorView(message: string, context: Context): string {
  const text = escapeHtml(translate(context.language, message));
  return page(text, `<p role="alert">${text}</p>`, context);
}
