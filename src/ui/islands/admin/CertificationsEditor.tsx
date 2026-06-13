/**
 * Certifications editor for admin panel.
 *
 * Responsibility:
 * - Edit professional certifications: name, issuer, issued date, credential URL.
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issued_date: string | null;
  credential_url: string | null;
  certificate_file_path: string | null;
  created_at: string;
}

export function CertificationsEditor() {
  const supabase = getBrowserClient();
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState<Partial<Certification>>({
    name: '',
    issuer: '',
    issued_date: '',
    credential_url: '',
  });

  useEffect(() => {
    loadCertifications();
  }, []);

  const loadCertifications = async () => {
    try {
      const { data, error } = await supabase
        .from('certifications')
        .select('*')
        .order('issued_date', { ascending: false });

      if (error) throw error;
      setCertifications(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load certifications' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      issuer: '',
      issued_date: '',
      credential_url: '',
    });
    setEditingId(null);
  };

  const handleEdit = (certification: Certification) => {
    setFormData(certification);
    setEditingId(certification.id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    try {
      const submitData = {
        name: formData.name!,
        issuer: formData.issuer!,
        issued_date: formData.issued_date || null,
        credential_url: formData.credential_url || null,
      };

      if (editingId) {
        const { error } = await supabase
          .from('certifications')
          .update(submitData)
          .eq('id', editingId);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Certification updated successfully' });
      } else {
        const { error } = await supabase
          .from('certifications')
          .insert(submitData);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Certification added successfully' });
      }

      resetForm();
      loadCertifications();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to save certification' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this certification?')) return;

    try {
      const { error } = await supabase
        .from('certifications')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setMessage({ type: 'success', text: 'Certification deleted successfully' });
      loadCertifications();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete certification' });
    }
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading certifications...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          {editingId ? 'Edit Certification' : 'Add Certification'}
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
                Certification Name
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="e.g. AWS Certified Solutions Architect"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Issuing Organization
              </label>
              <input
                type="text"
                value={formData.issuer || ''}
                onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="e.g. Amazon Web Services"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Issue Date
              </label>
              <input
                type="month"
                value={formData.issued_date || ''}
                onChange={(e) => setFormData({ ...formData, issued_date: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">
                Credential URL
              </label>
              <input
                type="url"
                value={formData.credential_url || ''}
                onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                placeholder="https://credential.net/verify"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {editingId ? 'Update' : 'Add'} Certification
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
        <h3 className="text-lg font-bold text-text-primary mb-4">Certifications</h3>
        
        {certifications.length === 0 ? (
          <p className="text-text-muted">No certifications added yet</p>
        ) : (
          <div className="space-y-3">
            {certifications.map((cert) => (
              <div key={cert.id} className="border border-white/8 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="font-medium text-text-primary">{cert.name}</h4>
                    <p className="text-sm text-text-secondary">{cert.issuer}</p>
                    {cert.issued_date && (
                      <p className="text-xs text-text-muted mt-1">
                        Issued: {new Date(cert.issued_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                      </p>
                    )}
                    {cert.credential_url && (
                      <a 
                        href={cert.credential_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-accent-blue hover:text-accent-blue/80 transition-colors mt-1 inline-block"
                      >
                        View Credential →
                      </a>
                    )}
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(cert)}
                      className="text-xs text-accent-blue hover:text-accent-blue/80 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cert.id)}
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
