import {createDraft, fakeChannel} from './reply.mjs';

for (const scenario of ['no approval', 'edited', 'different', 'unavailable', 'normal']) {
  const channel = fakeChannel(scenario);
  const reply = createDraft('Dispatch takes two business days.');
  if (scenario !== 'no approval') reply.approve();
  if (scenario === 'edited') reply.edit('Dispatch takes three business days.');
  const result = reply.submit(channel);
  console.log(scenario.padEnd(14), result.padEnd(20), 'writes', channel.writes);
}
