import test from 'node:test'
import assert from 'node:assert/strict'
import { createTicket, filterTickets, ticketStats } from './tickets.js'

test('createTicket validates title', () => {
  assert.throws(() => createTicket({ title: '  ', category: 'app' }))
  assert.equal(createTicket({ title: ' Login broken ', category: 'app' }).status, 'open')
})
test('filter and stats', () => {
  const a = { ...createTicket({ title: 'Login broken', category: 'app', priority: 'P1' }) }
  const b = { ...createTicket({ title: 'Slow report', category: 'db', priority: 'P2' }), status: 'resolved' }
  assert.equal(filterTickets([a, b], { query: 'login' }).length, 1)
  assert.deepEqual(ticketStats([a, b]), { total: 2, open: 1, p1: 1, resolved: 1 })
})
