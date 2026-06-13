/**
 * Skills editor for admin panel.
 *
 * Responsibility:
 * - Edit technology skills: name, category, proficiency level.
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';

interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
  sort_order: number;
  created_at: string;
}

const CATEGORIES = [
  'Languages',
  'Frameworks',
  'Databases',
  'Cloud & DevOps',
  'Tools & Software',
  'Other'
];

export function SkillsEditor() {
  const supabase = getBrowserClient();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState<Partial<Skill>>({
    name: '',
    category: 'Languages',
    description: '',
    sort_order: 0,
  });

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('category', { ascending: true });

      if (error) throw error;
      setSkills(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load skills' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'Languages',
      description: '',
      sort_order: 0,
    });
    setEditingId(null);
  };

  const handleEdit = (skill: Skill) => {
    setFormData(skill);
    setEditingId(skill.id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    try {
      const submitData = {
        name: formData.name!,
        category: formData.category!,
        description: formData.description || '',
        sort_order: formData.sort_order || 0,
      };

      if (editingId) {
        const { error } = await supabase
          .from('skills')
          .update(submitData)
          .eq('id', editingId);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Skill updated successfully' });
      } else {
        const { error } = await supabase
          .from('skills')
          .insert(submitData);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Skill added successfully' });
      }

      resetForm();
      loadSkills();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to save skill' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;

    try {
      const { error } = await supabase
        .from('skills')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setMessage({ type: 'success', text: 'Skill deleted successfully' });
      loadSkills();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete skill' });
    }
  };

  
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading skills...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          {editingId ? 'Edit Skill' : 'Add Skill'}
        </h2>
        
        {message && (
          <div className={`mb-4 rounded-lg p-3 text-sm ${
            message.type === 'success' 
              ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
              : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Skill Name
            </label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder="e.g. React, Python, PostgreSQL"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Category
              </label>
              <select
                value={formData.category || ''}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                required
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Sort Order
              </label>
              <input
                type="number"
                value={formData.sort_order || 0}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Description
            </label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder="Brief description of the skill..."
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {editingId ? 'Update' : 'Add'} Skill
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-white/10"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="glass-panel rounded-xl p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Skills by Category</h3>
        
        {skills.length === 0 ? (
          <p className="text-text-muted">No skills added yet</p>
        ) : (
          <div className="space-y-6">
            {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <div key={category}>
                <h4 className="font-semibold text-text-secondary mb-3">{category}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {categorySkills.map((skill) => (
                    <div key={skill.id} className="border border-white/8 rounded-lg p-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h5 className="font-medium text-text-primary">{skill.name}</h5>
                          {skill.description && (
                            <p className="text-xs text-text-muted mt-1 line-clamp-2">{skill.description}</p>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-text-muted">Order: {skill.sort_order}</span>
                          </div>
                        </div>
                        <div className="flex gap-2 ml-2">
                          <button
                            onClick={() => handleEdit(skill)}
                            className="text-xs text-accent-blue hover:text-accent-blue/80 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(skill.id)}
                            className="text-xs text-red-400 hover:text-red-300 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
