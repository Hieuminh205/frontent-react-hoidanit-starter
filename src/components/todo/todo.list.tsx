import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './todo.list.css'

type Todo = { id: number; title: string; completed: boolean }
const API_URL = 'http://localhost:3000/todos'

function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const loadTodos = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Không thể tải danh sách công việc.')
      const data: Todo[] = await response.json()
      setTodos(data)
    } catch {
      setError('Không kết nối được API. Hãy kiểm tra backend tại http://localhost:3000.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { void loadTodos() }, [loadTodos])

  async function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    if (!cleanTitle) return
    setSaving(true)
    setError('')
    try {
      const response = await fetch(API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: cleanTitle, completed: false }),
      })
      if (!response.ok) throw new Error()
      const created: Todo = await response.json()
      setTodos((current) => [...current, created])
      setTitle('')
    } catch {
      setError('Thêm công việc thất bại. Vui lòng thử lại.')
    } finally { setSaving(false) }
  }

  async function toggleTodo(todo: Todo) {
    setBusyId(todo.id); setError('')
    try {
      const response = await fetch(`${API_URL}/${todo.id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      })
      if (!response.ok) throw new Error()
      const updated: Todo = await response.json()
      setTodos((current) => current.map((item) => item.id === todo.id ? updated : item))
    } catch { setError('Không thể cập nhật trạng thái công việc.') }
    finally { setBusyId(null) }
  }

  async function saveEdit(todo: Todo) {
    const cleanTitle = editingTitle.trim()
    if (!cleanTitle) return
    setBusyId(todo.id); setError('')
    try {
      const response = await fetch(`${API_URL}/${todo.id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: cleanTitle }),
      })
      if (!response.ok) throw new Error()
      const updated: Todo = await response.json()
      setTodos((current) => current.map((item) => item.id === todo.id ? updated : item))
      setEditingId(null)
    } catch { setError('Không thể lưu thay đổi. Vui lòng thử lại.') }
    finally { setBusyId(null) }
  }

  async function deleteTodo(todo: Todo) {
    setBusyId(todo.id); setError('')
    try {
      const response = await fetch(`${API_URL}/${todo.id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error()
      setTodos((current) => current.filter((item) => item.id !== todo.id))
    } catch { setError('Không thể xóa công việc. Vui lòng thử lại.') }
    finally { setBusyId(null) }
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const progress = todos.length ? Math.round((completedCount / todos.length) * 100) : 0

  return (
    <main className="todo-page">
      <section className="todo-card" aria-labelledby="todo-title">
        <div className="todo-heading">
          <div className="todo-kicker"><span className="kicker-dot" /> KHÔNG GIAN CỦA BẠN</div>
          <h1 id="todo-title">Việc cần làm<span>.</span></h1>
          <p>Mỗi việc nhỏ hoàn thành là một bước tiến lớn.</p>
        </div>

        <form className="todo-form" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="new-todo">Tên công việc mới</label>
          <input id="new-todo" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Bạn muốn hoàn thành điều gì?" maxLength={200} />
          <button className="add-button" type="submit" disabled={saving || !title.trim()}><span>+</span> Thêm việc</button>
        </form>

        <div className="todo-summary">
          <div><strong>{todos.length}</strong><span> công việc</span><span className="summary-divider">·</span><span>{completedCount} đã xong</span></div>
          <span className="progress-label">{progress}%</span>
        </div>
        <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>

        {error && <div className="todo-error" role="alert"><span>{error}</span><button type="button" onClick={() => void loadTodos()}>Thử lại</button></div>}
        {loading ? <div className="todo-state"><span className="spinner" /> Đang tải công việc...</div> : todos.length === 0 ? (
          <div className="todo-empty"><div className="empty-icon">✳</div><strong>Chưa có công việc nào</strong><span>Thêm việc đầu tiên để bắt đầu ngày mới nhé.</span></div>
        ) : (
          <ul className="todo-items">
            {todos.map((todo) => <li className={`todo-item${todo.completed ? ' is-complete' : ''}`} key={todo.id}>
              <button className="check-button" type="button" aria-label={todo.completed ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'} disabled={busyId === todo.id} onClick={() => void toggleTodo(todo)}>{todo.completed && <span>✓</span>}</button>
              {editingId === todo.id ? <form className="edit-form" onSubmit={(event) => { event.preventDefault(); void saveEdit(todo) }}>
                <input autoFocus value={editingTitle} onChange={(event) => setEditingTitle(event.target.value)} maxLength={200} aria-label="Sửa tên công việc" />
                <button className="icon-button save-button" type="submit" disabled={busyId === todo.id || !editingTitle.trim()} aria-label="Lưu">✓</button>
                <button className="icon-button" type="button" onClick={() => setEditingId(null)} aria-label="Hủy">×</button>
              </form> : <>
                <span className="todo-title">{todo.title}</span>
                <div className="todo-actions">
                  <button className="icon-button" type="button" aria-label="Sửa công việc" disabled={busyId === todo.id} onClick={() => { setEditingId(todo.id); setEditingTitle(todo.title) }}>✎</button>
                  <button className="icon-button delete-button" type="button" aria-label="Xóa công việc" disabled={busyId === todo.id} onClick={() => void deleteTodo(todo)}>×</button>
                </div>
              </>}
            </li>)}
          </ul>
        )}
        <div className="todo-footnote"><span>✦</span> Cứ bắt đầu, rồi bạn sẽ đi được rất xa.</div>
      </section>
    </main>
  )
}

export default TodoList

