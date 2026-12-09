import { useState } from 'react'

const SEED = [
  { id: 1, roll: 'CS101', name: 'Aarav Sharma', dept: 'CSE', cgpa: '8.9', status: 'Active' },
  { id: 2, roll: 'EC104', name: 'Diya Patel', dept: 'ECE', cgpa: '9.2', status: 'Active' },
  { id: 3, roll: 'ME109', name: 'Rohan Verma', dept: 'MECH', cgpa: '7.8', status: 'Inactive' },
  { id: 4, roll: 'CS115', name: 'Sneha Nair', dept: 'CSE', cgpa: '8.5', status: 'Active' },
]
const DEPTS = ['All', 'CSE', 'ECE', 'MECH', 'CIVIL']
const EMPTY = { roll: '', name: '', dept: 'CSE', cgpa: '', status: 'Active' }

export default function App() {
  const [students, setStudents] = useState(SEED)
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [dept, setDept] = useState('All')
  const [query, setQuery] = useState('')

  const save = (e) => {
    e.preventDefault()
    if (!form.roll.trim() || !form.name.trim()) return
    const item = { ...form, roll: form.roll.trim(), name: form.name.trim(), cgpa: form.cgpa || '0.0' }
    setStudents((list) => (editId ? list.map((s) => (s.id === editId ? { ...item, id: editId } : s)) : [...list, { ...item, id: Date.now() }]))
    setForm(EMPTY)
    setEditId(null)
  }

  const startEdit = (s) => {
    setEditId(s.id)
    setForm({ roll: s.roll, name: s.name, dept: s.dept, cgpa: s.cgpa, status: s.status })
  }

  const visible = students.filter((s) => (dept === 'All' || s.dept === dept) && `${s.name} ${s.roll}`.toLowerCase().includes(query.toLowerCase()))
  const activeCount = students.filter((s) => s.status === 'Active').length
  const avgCgpa = students.length ? (students.reduce((sum, s) => sum + (parseFloat(s.cgpa) || 0), 0) / students.length).toFixed(2) : '0.00'
  const btn = (bg, color = '#fff') => ({ padding: '7px 12px', borderRadius: 8, border: 'none', background: bg, color, cursor: 'pointer', fontWeight: 600 })
  const inp = { padding: '8px 10px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', color: '#0f172a', flex: '1 1 110px' }

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: '28px 16px', boxSizing: 'border-box' }}>
      <main style={{ maxWidth: 720, margin: '0 auto', background: '#ffffff', padding: 20, borderRadius: 16, border: '1px solid #e2e8f0', textAlign: 'left', color: '#1e293b' }}>
      <header style={{ background: 'linear-gradient(135deg, #1d4ed8, #0f766e)', color: '#fff', padding: 20, borderRadius: 14, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, margin: 0, color: '#fff' }}>Student Information Portal</h1>
          <p style={{ margin: '4px 0 0', fontSize: 14, opacity: 0.9 }}>Manage academic records, enrollment status, and CGPA</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '8px 14px', borderRadius: 10, fontWeight: 600, whiteSpace: 'nowrap' }}>{students.length} Students</div>
      </header>

      <form onSubmit={save} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14, padding: 12, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
        <input value={form.roll} onChange={(e) => setForm({ ...form, roll: e.target.value })} placeholder="Roll No" style={inp} required />
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Student Name" style={{ ...inp, flex: '2 1 160px' }} required />
        <select value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} style={inp}>{DEPTS.slice(1).map((d) => <option key={d}>{d}</option>)}</select>
        <input type="number" step="0.1" min="0" max="10" value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} placeholder="CGPA" style={inp} />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} style={inp}><option>Active</option><option>Inactive</option></select>
        <button type="submit" style={btn('#1d4ed8')}>{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm(EMPTY) }} style={btn('#e2e8f0', '#334155')}>Cancel</button>}
      </form>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or roll no..." style={{ ...inp, flex: '1 1 180px' }} />
        {DEPTS.map((d) => <button key={d} type="button" onClick={() => setDept(d)} style={btn(dept === d ? '#1d4ed8' : '#e2e8f0', dept === d ? '#fff' : '#334155')}>{d}</button>)}
      </div>

      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 10 }}>
        {visible.map((s) => (
          <li key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: 12, borderRadius: 12, background: s.status === 'Active' ? '#f0fdf4' : '#f8fafc', border: editId === s.id ? '2px solid #1d4ed8' : '1px solid #e2e8f0' }}>
            <div>
              <strong style={{ color: '#0f172a' }}>{s.name}</strong> <span style={{ fontSize: 13, color: '#475569' }}>({s.roll})</span>
              <div style={{ fontSize: 13, color: '#475569' }}>Dept: {s.dept} | CGPA: <strong>{s.cgpa}</strong> | Status: {s.status}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" onClick={() => startEdit(s)} style={btn('#0f766e')}>Edit</button>
              <button type="button" onClick={() => { setStudents((list) => list.filter((x) => x.id !== s.id)); if (editId === s.id) { setEditId(null); setForm(EMPTY) } }} style={btn('#dc2626')}>Delete</button>
            </div>
          </li>
        ))}
        {visible.length === 0 && <p style={{ color: 'var(--text)' }}>No matching student records found.</p>}
      </ul>

      <footer style={{ marginTop: 16, padding: 14, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, fontSize: 14 }}>
        <span><strong>Total:</strong> {students.length} | <strong>Active:</strong> {activeCount} | <strong>Inactive:</strong> {students.length - activeCount}</span>
        <span><strong>Average CGPA:</strong> {avgCgpa}</span>
      </footer>
      </main>
    </div>
  )
}
