import React, { useState, useEffect } from 'react'
import { getSession } from '../utils/localStorageUtils'

export default function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [session] = useState(getSession())

  useEffect(() => {
    if (session?.email) {
      loadTasks()
    }
  }, [session])

  const loadTasks = () => {
    const storedTasks = JSON.parse(
      localStorage.getItem(`studentTasks_${session.email}`) || '[]'
    )
    setTasks(storedTasks)
  }

  const addTask = (e) => {
    e.preventDefault()
    if (!newTask.trim()) return

    const task = {
      id: Date.now(),
      text: newTask.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }

    const updatedTasks = [...tasks, task]
    localStorage.setItem(`studentTasks_${session.email}`, JSON.stringify(updatedTasks))
    setTasks(updatedTasks)
    setNewTask('')
  }

  const toggleTask = (id) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    )
    localStorage.setItem(`studentTasks_${session.email}`, JSON.stringify(updatedTasks))
    setTasks(updatedTasks)
  }

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter(task => task.id !== id)
    localStorage.setItem(`studentTasks_${session.email}`, JSON.stringify(updatedTasks))
    setTasks(updatedTasks)
  }

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount = tasks.length
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  const containerStyle = {
    background: 'linear-gradient(135deg, #ffffff, #f9fafb)',
    borderRadius: 14,
    padding: 20,
    boxShadow: '0 4px 20px rgba(2,6,23,0.06)'
  }

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  }

  const progressBarStyle = {
    width: '100%',
    height: 8,
    background: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16
  }

  const progressFillStyle = {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea, #764ba2)',
    width: `${progressPercent}%`,
    transition: 'width 0.3s ease'
  }

  const formStyle = {
    display: 'flex',
    gap: 8,
    marginBottom: 16
  }

  const inputStyle = {
    flex: 1,
    padding: '10px 12px',
    borderRadius: 8,
    border: '1px solid #e5e7eb',
    fontSize: 14,
    outline: 'none'
  }

  const addButtonStyle = {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  }

  const taskListStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    maxHeight: 300,
    overflowY: 'auto'
  }

  const taskItemStyle = (completed) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px',
    background: completed ? '#f0fdf4' : '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    transition: 'all 0.2s'
  })

  const checkboxStyle = {
    width: 20,
    height: 20,
    cursor: 'pointer',
    accentColor: '#667eea'
  }

  const taskTextStyle = (completed) => ({
    flex: 1,
    fontSize: 14,
    color: completed ? '#6b7280' : '#1f2937',
    textDecoration: completed ? 'line-through' : 'none'
  })

  const deleteButtonStyle = {
    padding: '4px 8px',
    background: '#fee2e2',
    color: '#991b1b',
    border: 'none',
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1f2937', margin: 0 }}>
          My Challenges
        </h3>
        <span style={{ fontSize: 13, color: '#6b7280', fontWeight: 600 }}>
          {completedCount} / {totalCount} completed
        </span>
      </div>

      <div style={progressBarStyle}>
        <div style={progressFillStyle} />
      </div>

      <form onSubmit={addTask} style={formStyle}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new challenge..."
          style={inputStyle}
        />
        <button 
          type="submit"
          style={addButtonStyle}
          onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
          onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
        >
          Add
        </button>
      </form>

      {tasks.length > 0 ? (
        <div style={taskListStyle}>
          {tasks.map(task => (
            <div 
              key={task.id} 
              style={taskItemStyle(task.completed)}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                style={checkboxStyle}
              />
              <span style={taskTextStyle(task.completed)}>
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                style={deleteButtonStyle}
                onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '20px', color: '#9ca3af', fontSize: 13 }}>
          No challenges yet. Set your first goal!
        </div>
      )}
    </div>
  )
}
