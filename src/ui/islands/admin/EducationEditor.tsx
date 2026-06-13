/**
 * Education editor for admin panel.
 *
 * Responsibility:
 * - Edit education entries: institution, degree, field of study, years.
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';

interface Education {
  id: string;
  institution: string;
  degree: string;
  field_of_study: string | null;
  start_year: number;
  end_year: number | null;
  created_at: string;
}

interface EducationFormState {
  institution: string;
  degree: string;
  field_of_study: string;
  start_year: string;
  end_year: string;
}

const EMPTY_FORM: EducationFormState = {
  institution: '',
  degree: '',
  field_of_study: '',
  start_year: '',
  end_year: '',
};

export function EducationEditor() {
  const supabase = getBrowserClient();
  const [education, setEducation] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState<EducationFormState>(EMPTY_FORM);

  useEffect(() => {
    loadEducation();
  }, []);

  const loadEducation = async () => {
    try {
      const { data, error } = await supabase
        .from('education')
        .select('*')
        .order('start_year', { ascending: false });

      if (error) throw error;
      setEducation(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load education' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(EMPTY_FORM);
    setEditingId(null);
  };

  const handleEdit = (edu: Education) => {
    setFormData({
      institution: edu.institution,
      degree: edu.degree,
      field_of_study: edu.field_of_study ?? '',
      start_year: String(edu.start_year),
      end_year: edu.end_year === null ? '' : String(edu.end_year),
    });
    setEditingId(edu.id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    try {
      const submitData = {
        institution: formData.institution,
        degree: formData.degree,
        field_of_study: formData.field_of_study || null,
        start_year: parseInt(formData.start_year, 10),
        end_year: formData.end_year ? parseInt(formData.end_year, 10) : null,
      };

      if (editingId) {
        const { error } = await supabase
          .from('education')
          .update(submitData)
          .eq('id', editingId);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Education updated successfully' });
      } else {
        const { error } = await supabase
          .from('education')
          .insert(submitData);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Education added successfully' });
      }

      resetForm();
      loadEducation();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to save education' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this education entry?')) return;

    try {
      const { error } = await supabase
        .from('education')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setMessage({ type: 'success', text: 'Education deleted successfully' });
      loadEducation();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete education' });
    }
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading education...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          {editingId ? 'Edit Education' : 'Add Education'}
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
              Institution
            </label>
            <input
              type="text"
              value={formData.institution || ''}
              onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder="e.g. Stanford University"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Degree
              </label>
              <input
                type="text"
                value={formData.degree || ''}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="e.g. Bachelor of Science"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Field of Study
              </label>
              <input
                type="text"
                value={formData.field_of_study || ''}
                onChange={(e) => setFormData({ ...formData, field_of_study: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="e.g. Computer Science"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Start Year
              </label>
              <input
                type="number"
                value={formData.start_year}
                onChange={(e) => setFormData({ ...formData, start_year: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="e.g. 2018"
                min="1950"
                max="2100"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                End Year <span className="text-text-muted">(leave blank if ongoing)</span>
              </label>
              <input
                type="number"
                value={formData.end_year}
                onChange={(e) => setFormData({ ...formData, end_year: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="e.g. 2022"
                min="1950"
                max="2100"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {editingId ? 'Update' : 'Add'} Education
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
        <h3 className="text-lg font-bold text-text-primary mb-4">Education History</h3>
        
        {education.length === 0 ? (
          <p className="text-text-muted">No education entries yet</p>
        ) : (
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="border border-white/8 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-semibold text-text-primary">{edu.degree}</h4>
                    <p className="text-sm text-text-secondary">{edu.institution}</p>
                    {edu.field_of_study && (
                      <p className="text-sm text-text-secondary">{edu.field_of_study}</p>
                    )}
                    <p className="text-xs text-text-muted mt-1">
                      {edu.start_year} - {edu.end_year ?? 'Present'}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(edu)}
                      className="text-xs text-accent-blue hover:text-accent-blue/80 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(edu.id)}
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
