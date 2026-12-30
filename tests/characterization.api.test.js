import {after, before, describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {startServer} from './server-helper.js';

describe('Characterization API tests', () => {
  let srv;

  before(async () => {
    srv = await startServer();
  });

  after(() => {
    srv?.stop();
  });

  it('GET /api/health returns 200 {ok: true}', async () => {
    const res = await srv.api('/api/health');
    assert.equal(res.status, 200);
    assert.deepEqual(res.body, {ok: true});
  });

  it('GET /api/rooms without date returns rooms without bookedSlots', async () => {
    const res = await srv.api('/api/rooms');
    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body));
    assert.ok(res.body.length > 0);
    assert.equal(res.body[0].bookedSlots, undefined);
  });

  it('GET /api/bookings?owner=... filters bookings by owner', async () => {
    const futureDate = '2099-05-10';
    await srv.api('/api/bookings', {
      method: 'POST',
      body: JSON.stringify({
        roomId: 1,
        owner: 'An',
        title: 'Hop nhom A',
        date: futureDate,
        startTime: '09:00',
        endTime: '10:00',
      }),
    });
    await srv.api('/api/bookings', {
      method: 'POST',
      body: JSON.stringify({
        roomId: 2,
        owner: 'Binh',
        title: 'Hop nhom B',
        date: futureDate,
        startTime: '10:00',
        endTime: '11:00',
      }),
    });

    const res = await srv.api('/api/bookings?owner=An');
    assert.equal(res.status, 200);
    assert.equal(res.body.length, 1);
    assert.equal(res.body[0].owner, 'An');
    assert.equal(res.body[0].title, 'Hop nhom A');
  });

  it('GET /api/unknown returns 404', async () => {
    const res = await srv.api('/api/unknown');
    assert.equal(res.status, 404);
    assert.deepEqual(res.body, {error: 'Không tìm thấy'});
  });
});
