/**
 * Experience editor for admin panel.
 *
 * Responsibility:
 * - Edit work experience entries: company, position, dates, achievements.
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';
import {
  parseAchievements,
  formatAchievements,
  formatPeriodLabel,
} from '../../../application/admin/experience-transforms';

interface Experience {
  id: string;
  company: string;
  position: string;
  start_date: string;
  end_date: string | null;
  achievements: string[];
  sort_order: number;
  created_at: string;
}

interface ExperienceFormState {
  company: string;
  position: string;
  start_date: string;
  end_date: string;
  current: boolean;
  achievementsText: string;
  sort_order: number;
}

const EMPTY_FORM: ExperienceFormState = {
  company: '',
  position: '',
  start_date: '',
  end_date: '',
  current: false,
  achievementsText: '',
  sort_order: 0,
};

export function ExperienceEditor() {
  const supabase = getBrowserClient();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState<ExperienceFormState>(EMPTY_FORM);

  useEffect(() => {
    loadExperiences();
  }, []);

  const loadExperiences = async () => {
    try {
      const { data, error } = await supabase
        .from('experience')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setExperiences(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load experience' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setEditingId(null);
  };

  const handleEdit = (experience: Experience) => {
    setFormData({
      company: experience.company,
      position: experience.position,
      start_date: experience.start_date,
      end_date: experience.end_date ?? '',
      current: experience.end_date === null,
      achievementsText: formatAchievements(experience.achievements),
      sort_order: experience.sort_order,
    });
    setEditingId(experience.id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    try {
      const submitData = {
        company: formData.company,
        position: formData.position,
        start_date: formData.start_date,
        end_date: formData.current ? null : formData.end_date || null,
        achievements: parseAchievements(formData.achievementsText),
        sort_order: formData.sort_order,
      };

      if (editingId) {
        const { error } = await supabase
          .from('experience')
          .update(submitData)
          .eq('id', editingId);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Experience updated successfully' });
      } else {
        const { error } = await supabase
          .from('experience')
          .insert(submitData);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Experience added successfully' });
      }

      resetForm();
      loadExperiences();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to save experience' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this experience?')) return;

    try {
      const { error } = await supabase
        .from('experience')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setMessage({ type: 'success', text: 'Experience deleted successfully' });
      loadExperiences();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete experience' });
    }
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading experience...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          {editingId ? 'Edit Experience' : 'Add Experience'}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Company
              </label>
              <input
                type="text"
                value={formData.company || ''}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="Company name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Position
              </label>
              <input
                type="text"
                value={formData.position || ''}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="Job title"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Start Date
              </label>
              <input
                type="month"
                value={formData.start_date || ''}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                End Date
              </label>
              <input
                type="month"
                value={formData.end_date || ''}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                disabled={formData.current}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary disabled:opacity-50 focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              />
            </div>

            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.current || false}
                  onChange={(e) => setFormData({ ...formData, current: e.target.checked, end_date: e.target.checked ? '' : formData.end_date })}
                  className="rounded border-white/10 bg-white/5 text-accent-blue focus:ring-accent-blue/20"
                />
                <span className="text-sm text-text-secondary">Current position</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Achievements <span className="text-text-muted">(one per line)</span>
            </label>
            <textarea
              value={formData.achievementsText}
              onChange={(e) => setFormData({ ...formData, achievementsText: e.target.value })}
              rows={4}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder={'Led migration to event-driven architecture\nReduced API latency by 40%'}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Sort Order
            </label>
            <input
              type="number"
              value={formData.sort_order}
              onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value, 10) || 0 })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              min="0"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {editingId ? 'Update' : 'Add'} Experience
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
        <h3 className="text-lg font-bold text-text-primary mb-4">Experience History</h3>
        
        {experiences.length === 0 ? (
          <p className="text-text-muted">No experience entries yet</p>
        ) : (
          <div className="space-y-3">
            {experiences.map((exp) => (
              <div key={exp.id} className="border border-white/8 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold text-text-primary">{exp.position}</h4>
                    <p className="text-sm text-text-secondary">{exp.company}</p>
                    <p className="text-xs text-text-muted mt-1">
                      {formatPeriodLabel(exp.start_date)} - {formatPeriodLabel(exp.end_date)}
                    </p>
                    {exp.achievements.length > 0 && (
                      <ul className="mt-2 list-disc pl-5 text-sm text-text-secondary">
                        {exp.achievements.map((achievement, index) => (
                          <li key={index}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(exp)}
                      className="text-xs text-accent-blue hover:text-accent-blue/80 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(exp.id)}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
