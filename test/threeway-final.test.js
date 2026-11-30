const NOTES = "code-notes/test/threeway-final.test.js.md";
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { loadScorecardModule } = require('./load.cjs');

const m = loadScorecardModule();
const individual = m.matchFormatDef('individual');

function baseFinal() {
  return {
    sides: [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }, { id: 'c', name: 'C' }],
    status: 'in_progress', units: [], cumSp: [0, 0, 0], goldSlot: null, runoff: null,
  };
}

describe('sumThreeWayPoints', () => {
  it('sums each side\'s set points across every recorded unit', () => {
    const units = [
      { sps: [2, 0, 0] },
      { sps: [1, 1, 0] },
      null,
    ];
    assert.deepEqual(m.sumThreeWayPoints(units), [3, 1, 0]);
  });
});

describe('record3WayUnit', () => {
  it('gives the sole leader 2 points, ties split 1 each', () => {
    let final = baseFinal();
    final = m.record3WayUnit(final, individual, 0, 0, [10, 10, 10]);
    final = m.record3WayUnit(final, individual, 0, 1, [9, 9, 9]);
    final = m.record3WayUnit(final, individual, 0, 2, [9, 9, 9]);
    assert.deepEqual(final.cumSp, [2, 0, 0]);
  });

  it('splits the point 1-1 when two sides tie for the end lead', () => {
    let final = baseFinal();
    final = m.record3WayUnit(final, individual, 0, 0, [9, 9, 9]);
    final = m.record3WayUnit(final, individual, 0, 1, [9, 9, 9]);
    final = m.record3WayUnit(final, individual, 0, 2, [8, 8, 8]);
    assert.deepEqual(final.cumSp, [1, 1, 0]);
  });

  it('splits 1-1-1 on a genuine 3-way tie for the end lead', () => {
    let final = baseFinal();
    final = m.record3WayUnit(final, individual, 0, 0, [9, 9, 9]);
    final = m.record3WayUnit(final, individual, 0, 1, [9, 9, 9]);
    final = m.record3WayUnit(final, individual, 0, 2, [9, 9, 9]);
    assert.deepEqual(final.cumSp, [1, 1, 1]);
  });

  it('declares gold outright once one side alone reaches setPointsToWin (6)', () => {
    let final = baseFinal();
    for (let i = 0; i < 3; i++) {
      final = m.record3WayUnit(final, individual, i, 0, [10, 10, 10]);
      final = m.record3WayUnit(final, individual, i, 1, [1, 1, 1]);
      final = m.record3WayUnit(final, individual, i, 2, [1, 1, 1]);
    }
    assert.deepEqual(final.cumSp, [6, 0, 0]);
    assert.equal(final.goldSlot, 0);
    assert.equal(final.status, 'runoff', 'gold decided, hands straight off to the silver/bronze runoff');
    assert.ok(final.runoff, 'startThreeWayRunoff should have already run');
  });

  it('goes to shootoff3 among just the tied leaders once every unit is exhausted', () => {
    let final = baseFinal();
    for (let i = 0; i < 5; i++) {
      final = m.record3WayUnit(final, individual, i, 0, [9, 9, 9]);
      final = m.record3WayUnit(final, individual, i, 1, [9, 9, 9]);
      final = m.record3WayUnit(final, individual, i, 2, [9, 9, 9]);
    }
    assert.deepEqual(final.cumSp, [5, 5, 5]);
    assert.equal(final.status, 'shootoff3');
    assert.deepEqual(final.shootoffContenders.sort(), [0, 1, 2]);
  });
});

describe('startThreeWayRunoff — carries over literal 3-way cumSp, not a recomputed score', () => {
  it('runoff starts at the exact cumSp the two silver/bronze contenders already had', () => {
    let final = baseFinal();
    final = m.record3WayUnit(final, individual, 0, 0, [10, 10, 10]);
    final = m.record3WayUnit(final, individual, 0, 1, [1, 1, 1]);
    final = m.record3WayUnit(final, individual, 0, 2, [1, 1, 1]);
    final = m.record3WayUnit(final, individual, 1, 0, [1, 1, 1]);
    final = m.record3WayUnit(final, individual, 1, 1, [9, 9, 9]);
    final = m.record3WayUnit(final, individual, 1, 2, [9, 9, 9]);
    assert.deepEqual(final.cumSp, [2, 1, 1]);

    for (let i = 2; i < 4; i++) {
      final = m.record3WayUnit(final, individual, i, 0, [10, 10, 10]);
      final = m.record3WayUnit(final, individual, i, 1, [1, 1, 1]);
      final = m.record3WayUnit(final, individual, i, 2, [1, 1, 1]);
    }
    assert.equal(final.status, 'runoff');
    assert.equal(final.goldSlot, 0);
    assert.equal(final.runoff.cumSpA, 1);
    assert.equal(final.runoff.cumSpB, 1);
    assert.deepEqual([final.runoff.sideA, final.runoff.sideB].sort(), [1, 2]);
  });
});

describe('record3WayShootOff', () => {
  it('manually declares gold among the shootoff contenders and starts the runoff', () => {
    let final = baseFinal();
    final.status = 'shootoff3';
    final.shootoffContenders = [0, 1, 2];
    final.cumSp = [5, 5, 5];
    const after = m.record3WayShootOff(final, individual, 1, [[10], [9], [8]]);
    assert.equal(after.goldSlot, 1);
    assert.equal(after.status, 'runoff');
    assert.ok(after.runoff);
  });
});

describe('applyThreeWayRunoffUpdate', () => {
  it('records silver/bronze once the runoff match completes', () => {
    let final = baseFinal();
    for (let i = 0; i < 3; i++) {
      final = m.record3WayUnit(final, individual, i, 0, [10, 10, 10]);
      final = m.record3WayUnit(final, individual, i, 1, [1, 1, 1]);
      final = m.record3WayUnit(final, individual, i, 2, [1, 1, 1]);
    }
    assert.equal(final.status, 'runoff');
    const completedRunoff = m.forfeitMatch(final.runoff, 'B');
    const after = m.applyThreeWayRunoffUpdate(final, completedRunoff);
    assert.equal(after.status, 'completed');
    assert.equal(after.silverSlot, final.runoff.sideB);
    assert.equal(after.bronzeSlot, final.runoff.sideA);
  });

  it('leaves the final at "runoff" if the runoff itself is still unfinished', () => {
    let final = baseFinal();
    for (let i = 0; i < 3; i++) {
      final = m.record3WayUnit(final, individual, i, 0, [10, 10, 10]);
      final = m.record3WayUnit(final, individual, i, 1, [1, 1, 1]);
      final = m.record3WayUnit(final, individual, i, 2, [1, 1, 1]);
    }
    assert.equal(final.status, 'runoff');
    const partialRunoff = { ...final.runoff, status: 'in_progress' };
    const after = m.applyThreeWayRunoffUpdate(final, partialRunoff);
    assert.equal(after.status, 'runoff', 'the final itself stays "runoff" until the runoff match completes');
    assert.equal(after.silverSlot, undefined);
  });
});
