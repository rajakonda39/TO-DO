'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { tasksApi } from '../../api/tasks';

const COLORS = [
  { name: 'red', gradient: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)' },
  { name: 'blue', gradient: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)' },
  { name: 'green', gradient: 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)' },
  { name: 'yellow', gradient: 'linear-gradient(135deg, #facc15 0%, #eab308 100%)' },
  { name: 'purple', gradient: 'linear-gradient(135deg, #c084fc 0%, #a855f7 100%)' },
  { name: 'orange', gradient: 'linear-gradient(135deg, #fb923c 0%, #f97316 100%)' },
];

export default function CreateTaskPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('blue');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Title is required');
      return;
    }

    setSaving(true);
    try {
      await tasksApi.create({ 
        title: title.trim(), 
        description: description.trim(),
        color 
      });
      router.push('/');
    } catch (error) {
      console.error('Failed to create task:', error);
      alert('Failed to create task');
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Create New Task
          </h1>
          <p className="text-gray-600">Add a new task to your list</p>
        </div>
        
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit}>
            {/* Title Input */}
            <div className="mb-6">
              <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                Task Title *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-field"
                placeholder="What needs to be done?"
                disabled={saving}
              />
            </div>

            {/* Description Input */}
            <div className="mb-6">
              <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                Description / Notes
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea-field h-32"
                placeholder="Add any details, notes, or context about this task..."
                disabled={saving}
              />
            </div>

            {/* Color Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Choose Color
              </label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    className={`h-16 rounded-xl transition-all transform hover:scale-105 relative
                              ${color === c.name ? 'ring-4 ring-offset-2 ring-purple-400 scale-105' : ''}`}
                    style={{ background: c.gradient }}
                    disabled={saving}
                  >
                    <span className="text-white font-medium capitalize text-sm">
                      {c.name}
                    </span>
                    {color === c.name && (
                      <svg className="w-5 h-5 text-white absolute top-1 right-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between gap-4">
              <Link href="/" className="flex-1">
                <button
                  type="button"
                  className="secondary-button w-full"
                  disabled={saving}
                >
                  Cancel
                </button>
              </Link>
              <button
                type="submit"
                className="primary-button flex-1"
                disabled={saving}
              >
                {saving ? 'Creating...' : 'Create Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}