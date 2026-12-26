// A standalone teaching example. All state is local to one draft.
export function createDraft(initialText) {
  let text = initialText;
  let approved;
  let attempted = false;

  function assertOpen() {
    if (attempted) throw new Error('Already attempted');
  }

  return {
    edit(next) {
      assertOpen();
      if (next !== text) approved = undefined;
      text = next;
    },
    approve() {
      assertOpen();
      if (typeof text !== 'string' || !text.trim()) throw new Error('Empty reply');
      approved = text;
    },
    submit(channel) {
      if (attempted) return 'already_attempted';
      if (approved === undefined || approved !== text) return 'approval_required';
      // A failed read cannot tell us whether the write took effect.
      attempted = true;
      try {
        channel.post(approved);
        return channel.read() === approved ? 'verified' : 'mismatch';
      } catch {
        return 'unknown';
      }
    }
  };
}

export function fakeChannel(mode = 'normal') {
  let stored;
  let writes = 0;
  return {
    post(text) {
      writes++;
      stored = text;
    },
    read() {
      if (mode === 'unavailable') throw new Error('Read unavailable');
      if (mode === 'different') return 'Dispatch takes five business days.';
      return stored;
    },
    get writes() { return writes; }
  };
}
