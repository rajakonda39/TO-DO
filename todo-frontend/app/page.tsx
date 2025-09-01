'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Task } from './types';
import { tasksApi } from './api/tasks';

export default function HomePage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await tasksApi.getAll();
      setTasks(data || []);
    } catch (error) {
      console.error('Failed to load tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = async (id: string, currentStatus: boolean) => {
    try {
      await tasksApi.update(id, { completed: !currentStatus });
      await loadTasks();
    } catch (error) {
      console.error('Failed to update task:', error);
      alert('Failed to update task');
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Delete task "${title}"?`)) {
      try {
        await tasksApi.delete(id);
        await loadTasks();
      } catch (error) {
        console.error('Failed to delete task:', error);
        alert('Failed to delete task');
      }
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;

  const getColorClass = (color: string) => {
    const colors: Record<string, string> = {
      red: 'bg-gradient-to-r from-red-400 to-red-500',
      blue: 'bg-gradient-to-r from-blue-400 to-blue-500',
      green: 'bg-gradient-to-r from-green-400 to-green-500',
      yellow: 'bg-gradient-to-r from-yellow-400 to-yellow-500',
      purple: 'bg-gradient-to-r from-purple-400 to-purple-500',
      orange: 'bg-gradient-to-r from-orange-400 to-orange-500',
    };
    return colors[color] || 'bg-gradient-to-r from-gray-400 to-gray-500';
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            My Tasks
          </h1>
          <p className="text-gray-600">Organize your thoughts and get things done</p>
        </div>

        {/* Task Summary Card */}
        <div className="glass-card p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm">Total Tasks</p>
              <p className="text-3xl font-bold text-gray-800">{tasks.length}</p>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div>
              <p className="text-gray-500 text-sm">Completed</p>
              <p className="text-3xl font-bold text-green-600">{completedCount}</p>
            </div>
            <div className="h-12 w-px bg-gray-200"></div>
            <div>
              <p className="text-gray-500 text-sm">Progress</p>
              <p className="text-3xl font-bold text-purple-600">
                {tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>

        {/* Create Task Button */}
        <div className="flex justify-center mb-8">
          <Link href="/tasks/new">
            <button className="primary-button flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create New Task
            </button>
          </Link>
        </div>

        {/* Task List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <div className="mb-4">
              <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg mb-2">No tasks yet</p>
            <p className="text-gray-400">Create your first task to get started!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="glass-card p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  {/* Color indicator */}
                  <div className={`w-1 h-full rounded-full ${getColorClass(task.color)}`} 
                       style={{ minHeight: '60px' }}></div>
                  
                  {/* Checkbox */}
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleComplete(task.id, task.completed)}
                    className="w-6 h-6 mt-1 rounded-lg text-purple-500 focus:ring-purple-400 cursor-pointer"
                  />
                  
                  {/* Task Content */}
                  <div className="flex-1">
                    <Link href={`/tasks/${task.id}/edit`}>
                      <h3 className={`text-xl font-semibold mb-2 cursor-pointer hover:text-purple-600 transition-colors
                                    ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                        {task.title}
                      </h3>
                    </Link>
                    {task.description && (
                      <p className={`text-sm ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
                        {task.description}
                      </p>
                    )}
                  </div>
                  
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(task.id, task.title)}
                    className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}