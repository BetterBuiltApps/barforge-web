import test from 'node:test';
import assert from 'node:assert/strict';
import { signupBox } from '../../src/calculators/signup.js';

const REAL = 'https://abc123.sibforms.com/serve/MUIFAexample';

test('a placeholder or a foreign address draws no box', () => {
  for (const action of ['PLACEHOLDER_BREVO_FORM_ACTION_URL', '', 'https://example.com/serve/x', 'http://abc.sibforms.com/serve/x']) {
    assert.equal(signupBox(action), '');
  }
});

test('the box asks for consent, never pre-ticked, and says how to stop', () => {
  const html = signupBox(REAL);
  assert.ok(html.includes(`action="${REAL}"`));
  assert.match(html, /type="checkbox"[^>]*required/);
  assert.doesNotMatch(html, /checked/);
  assert.match(html, /Unsubscribe/);
  assert.match(html, /href="\/privacy\/"/);
  assert.doesNotMatch(html, /[\u2013\u2014]/);
});

test('preview draws the box with the placeholder', () => {
  assert.notEqual(signupBox('PLACEHOLDER_BREVO_FORM_ACTION_URL', { preview: true }), '');
});
