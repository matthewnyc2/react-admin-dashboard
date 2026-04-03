export interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  lastActive: string
  avatar: string
}

export function loadUsers(): User[] {
  const stored = localStorage.getItem('admin-users')
  if (stored) {
    try { return JSON.parse(stored) } catch { /* fall through to seed */ }
  }
  const seed: User[] = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Admin', status: 'active', lastActive: '2 min ago', avatar: 'SJ' },
    { id: '2', name: 'Michael Chen', email: 'mchen@example.com', role: 'Editor', status: 'active', lastActive: '5 min ago', avatar: 'MC' },
    { id: '3', name: 'Emily Davis', email: 'emily.d@example.com', role: 'Viewer', status: 'active', lastActive: '1 hr ago', avatar: 'ED' },
    { id: '4', name: 'James Wilson', email: 'jwilson@example.com', role: 'Editor', status: 'inactive', lastActive: '2 days ago', avatar: 'JW' },
    { id: '5', name: 'Olivia Martinez', email: 'olivia.m@example.com', role: 'Admin', status: 'active', lastActive: '15 min ago', avatar: 'OM' },
    { id: '6', name: 'Daniel Brown', email: 'dbrown@example.com', role: 'Viewer', status: 'active', lastActive: '30 min ago', avatar: 'DB' },
    { id: '7', name: 'Sophie Taylor', email: 'sophie.t@example.com', role: 'Editor', status: 'inactive', lastActive: '1 week ago', avatar: 'ST' },
    { id: '8', name: 'Ryan Anderson', email: 'ryan.a@example.com', role: 'Viewer', status: 'active', lastActive: '3 hr ago', avatar: 'RA' },
  ]
  localStorage.setItem('admin-users', JSON.stringify(seed))
  return seed
}
