export const PRIORITIES = ['P1', 'P2', 'P3', 'P4']
export const STATUSES = ['open', 'in_progress', 'resolved', 'closed']

export function createTicket({ title, category, priority = 'P3' }, now = new Date()) {
  if (!title?.trim()) throw new Error('Title is required')
  return { id: crypto.randomUUID(), title: title.trim(), category, priority,
           status: 'open', createdAt: now.toISOString() }
}
export function filterTickets(tickets, { status = 'all', priority = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase()
  return tickets.filter(t =>
    (status === 'all' || t.status === status) &&
    (priority === 'all' || t.priority === priority) &&
    (!q || `${t.title} ${t.category}`.toLowerCase().includes(q)))
}
export function ticketStats(tickets) {
  return {
    total: tickets.length,
    open: tickets.filter(t => ['open', 'in_progress'].includes(t.status)).length,
    p1: tickets.filter(t => t.priority === 'P1' && t.status !== 'closed').length,
    resolved: tickets.filter(t => ['resolved', 'closed'].includes(t.status)).length,
  }
}
