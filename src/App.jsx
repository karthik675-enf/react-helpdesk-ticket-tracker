import { useEffect, useMemo, useState } from 'react'
import TicketForm from './components/TicketForm.jsx'
import { createTicket, filterTickets, ticketStats, STATUSES } from './lib/tickets.js'

const seed = [
  { id: '1', title: 'Login page returns 500', category: 'application', priority: 'P1', status: 'in_progress', createdAt: '2026-12-25' },
  { id: '2', title: 'Slow dashboard query', category: 'database', priority: 'P2', status: 'open', createdAt: '2026-12-25' },
]

export default function App() {
  const [tickets, setTickets] = useState(() => JSON.parse(localStorage.getItem('tickets') || 'null') ?? seed)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  useEffect(() => localStorage.setItem('tickets', JSON.stringify(tickets)), [tickets])
  const visible = useMemo(() => filterTickets(tickets, { query, status }), [tickets, query, status])
  const stats = ticketStats(tickets)
  const setTicketStatus = (id, next) => setTickets(ts => ts.map(t => t.id === id ? { ...t, status: next } : t))
  return (
    <main>
      <h1>Helpdesk Ticket Tracker</h1>
      <p>Total {stats.total} · Open {stats.open} · Active P1 {stats.p1} · Resolved {stats.resolved}</p>
      <TicketForm onAdd={data => setTickets(ts => [createTicket(data), ...ts])} />
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tickets" />
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="all">All statuses</option>{STATUSES.map(s => <option key={s}>{s}</option>)}
      </select>
      <ul>{visible.map(t => (
        <li key={t.id}><strong>[{t.priority}]</strong> {t.title} — {t.category} — {t.status}{' '}
          <select value={t.status} onChange={e => setTicketStatus(t.id, e.target.value)}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select></li>))}
      </ul>
    </main>
  )
}
