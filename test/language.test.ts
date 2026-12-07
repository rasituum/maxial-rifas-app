import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { resolveLanguage } from '../src/language.ts';

test('resolves saved preferences and weighted browser languages safely', () => {
  assert.equal(resolveLanguage('maxial.language=fr', 'pt-PT'), 'fr');
  assert.equal(resolveLanguage('maxial.language=invalid', 'en, fr-CA;q=0.8, pt-BR;q=0.9'), 'pt');
  assert.equal(resolveLanguage(undefined, 'en-US, fr-CA;q=0.9, pt;q=0.5'), 'fr');
  assert.equal(resolveLanguage(undefined, 'fr;q=0, pt;q=0.6'), 'pt');
  assert.equal(resolveLanguage(undefined, 'fr;q=1.1'), 'pt');
  assert.equal(resolveLanguage(undefined, undefined), 'pt');
  assert.equal(resolveLanguage(undefined, 'pt-BR'), 'pt');
});
