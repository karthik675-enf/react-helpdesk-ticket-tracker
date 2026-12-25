import { useState } from 'react'
import { PRIORITIES } from '../lib/tickets.js'

export default function TicketForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('application')
  const [priority, setPriority] = useState('P3')
  return (
    <form onSubmit={e => { e.preventDefault(); onAdd({ title, category, priority }); setTitle('') }}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Ticket title" required />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>application</option><option>database</option><option>access</option><option>network</option>
      </select>
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        {PRIORITIES.map(p => <option key={p}>{p}</option>)}
      </select>
      <button type="submit">Add ticket</button>
    </form>
  )
}
