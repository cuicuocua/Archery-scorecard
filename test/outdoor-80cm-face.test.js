const NOTES = "code-notes/test/outdoor-80cm-face.test.js.md";
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { loadScorecardModule } = require('./load.cjs');

const m = loadScorecardModule();
const byId = id => m.ROUND_TYPES.find(r => r.id === id);

const scoreAt = (d, ringClass) => m.scoreFromRadiusUnits(d, ringClass).score;

describe('the standard 80cm face scores all ten rings', () => {
  it('scores a 1, 2, 3 and 4 instead of calling them misses', () => {
    assert.equal(scoreAt(95, 'full'), 1);
    assert.equal(scoreAt(85, 'full'), 2);
    assert.equal(scoreAt(75, 'full'), 3);
    assert.equal(scoreAt(65, 'full'), 4);
  });

  it('is what Targa 50m, 40m and 30m now use', () => {
    for (const id of ['targa50', 'targa40', 'targa30']) {
      const st = byId(id).stages[0];
      assert.equal(st.faceCm, 80, `${id} fixture`);
      assert.equal(st.ringClass, undefined,
        `${id} must be the plain 80cm face — art. 7.2.3 makes it the default`);
    }
  });

  it('does not silently turn an outer-band arrow at 50m into a zero', () => {
    const round = byId('targa50').stages[0];
    assert.equal(scoreAt(95, m.roundRingClass(round)), 1,
      'a 1 at 50m is a 1, not a miss');
  });
});

describe('the six-zone 80cm face still exists and still cuts', () => {
  it('reports a miss below ring 5, which is what the paper does', () => {
    assert.equal(scoreAt(65, 'outdoor6'), 0, 'no 4 ring is printed on it');
    assert.equal(scoreAt(95, 'outdoor6'), 0);
    assert.equal(scoreAt(55, 'outdoor6'), 5, 'but a 5 is still a 5');
    assert.equal(scoreAt(15, 'outdoor6'), 9);
  });

  it('is reachable as its own set of rounds', () => {
    for (const id of ['targa50Multi', 'targa40Multi', 'targa30Multi']) {
      const st = byId(id).stages[0];
      assert.equal(st.ringClass, 'outdoor6', `${id} keeps the cut face`);
      assert.equal(st.faceCm, 80);
    }
  });

  it('is offered to every bow, since art. 7.2.3 gives it to youth recurve too', () => {
    for (const bow of ['ricurvo', 'compound', 'nudo']) {
      assert.ok(m.roundSuitsBow(byId('targa30Multi'), bow), `${bow} may shoot it`);
    }
  });
});

describe('the two 80cm faces stay separate everywhere it matters', () => {
  it('are different round shapes, so they never share a personal-best bucket', () => {
    const plain = byId('targa50').stages[0];
    const cut = byId('targa50Multi').stages[0];
    assert.notEqual(m.roundShapeKey(plain), m.roundShapeKey(cut));
  });

  it('each still matches its own preset by name', () => {
    assert.equal(m.matchedPreset(byId('targa50').stages[0]).id, 'targa50');
    assert.equal(m.matchedPreset(byId('targa50Multi').stages[0]).id, 'targa50Multi');
  });

  it('reads an already-recorded six-zone stage as the cut face, not the new default', () => {
    const legacy = m.normalizeSession({
      id: 's', stages: [{
        round: { label: 'Targa 50m', distanceM: 50, faceCm: 80, arrowsPerEnd: 6, ends: 12, ringClass: 'outdoor6' },
        ends: [],
      }],
    });
    assert.equal(m.roundRingClass(legacy.stages[0].round), 'outdoor6',
      'history must not be silently reinterpreted');
  });
});
