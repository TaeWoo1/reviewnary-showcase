import test from 'node:test';
import assert from 'node:assert/strict';
import {createDraft, fakeChannel} from './reply.mjs';

const original = 'Dispatch takes two business days.';

test('An unapproved reply never reaches the channel', () => {
  const channel = fakeChannel();
  assert.equal(createDraft(original).submit(channel), 'approval_required');
  assert.equal(channel.writes, 0);
});

test('Empty replies cannot be approved', () => {
  assert.throws(() => createDraft('  ').approve(), /Empty reply/);
});

test('An edit needs fresh approval even if the text is later restored', () => {
  const channel = fakeChannel();
  const draft = createDraft(original);
  draft.approve();
  draft.edit('Dispatch takes three business days.');
  assert.equal(draft.submit(channel), 'approval_required');
  draft.edit(original);
  assert.equal(draft.submit(channel), 'approval_required');
  assert.equal(channel.writes, 0);
  draft.approve();
  assert.equal(draft.submit(channel), 'verified');
  assert.equal(channel.read(), original);
  assert.equal(channel.writes, 1);
});

for (const [mode, expected] of [['normal','verified'], ['different','mismatch'], ['unavailable','unknown']]) {
  test('Read result: ' + expected + '. A repeat submission makes no second write.', () => {
    const draft = createDraft(original);
    const channel = fakeChannel(mode);
    draft.approve();
    assert.equal(draft.submit(channel), expected);
    assert.equal(draft.submit(channel), 'already_attempted');
    assert.equal(channel.writes, 1);
  });
}
