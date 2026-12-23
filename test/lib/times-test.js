import { expect } from 'chai';

import { timeForId } from '../../src/lib/times';

describe('lib/times', () => {

  describe('timeForId', () => {

    // Months are zero-based: 26 December 2026 is a Saturday.
    const at = (day, hour, minute = 0) => new Date(2026, 11, day, hour, minute);

    const weekend = now => timeForId(now, 'weekend')[0].toDate();

    it('snoozes a weekday until this Saturday morning', () => {
      expect(weekend(at(23, 15))).to.deep.equal(at(26, 8, 30));
    });

    it('snoozes early on Saturday until later that morning', () => {
      expect(weekend(at(26, 7))).to.deep.equal(at(26, 8, 30));
    });

    it('snoozes Saturday afternoon until next Saturday', () => {
      expect(weekend(at(26, 15))).to.deep.equal(at(33, 8, 30));
    });

    it('snoozes on Sunday until next Saturday', () => {
      expect(weekend(at(27, 10))).to.deep.equal(at(33, 8, 30));
    });

    it('never returns a time in the past', () => {
      for (let day = 21; day <= 27; day++) {
        for (let hour = 0; hour < 24; hour++) {
          const now = at(day, hour, 45);
          expect(weekend(now).getTime()).to.be.above(now.getTime());
        }
      }
    });
  });
});
