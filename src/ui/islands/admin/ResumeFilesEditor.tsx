/**
 * Resume files editor for admin panel.
 *
 * Responsibility:
 * - Upload resume PDFs to the `resume-files` storage bucket and manage the
 *   `resume_files` metadata rows (label, current flag, delete).
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';

const RESUME_BUCKET = 'resume-files';

interface ResumeFile {
  id: string;
  label: string;
  storage_path: string;
  is_current: boolean;
  uploaded_at: string;
}

// TODO: add unit tests for the storage-path builder once extracted if reused elsewhere
function buildStoragePath(fileName: string): string {
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
  return `${Date.now()}-${safeName}`;
}

export function ResumeFilesEditor() {
  const supabase = getBrowserClient();
  const [resumeFiles, setResumeFiles] = useState<ResumeFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [label, setLabel] = useState('');
  const [isCurrent, setIsCurrent] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    loadResumeFiles();
  }, []);

  const loadResumeFiles = async () => {
    try {
      const { data, error } = await supabase
        .from('resume_files')
        .select('*')
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      setResumeFiles(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load resume files' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setLabel('');
    setIsCurrent(true);
    setSelectedFile(null);
  };

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    if (!selectedFile) {
      setMessage({ type: 'error', text: 'Please choose a PDF file to upload' });
      return;
    }

    setUploading(true);
    const storagePath = buildStoragePath(selectedFile.name);

    try {
      const { error: uploadError } = await supabase.storage
        .from(RESUME_BUCKET)
        .upload(storagePath, selectedFile, {
          contentType: selectedFile.type || 'application/pdf',
          upsert: false,
        });
      if (uploadError) throw uploadError;

      if (isCurrent) {
        await supabase.from('resume_files').update({ is_current: false }).eq('is_current', true);
      }

      const { error: insertError } = await supabase.from('resume_files').insert({
        label: label || selectedFile.name,
        storage_path: storagePath,
        is_current: isCurrent,
      });
      if (insertError) throw insertError;

      setMessage({ type: 'success', text: 'Resume uploaded successfully' });
      resetForm();
      loadResumeFiles();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to upload resume' });
    } finally {
      setUploading(false);
    }
  };

  const handleSetCurrent = async (id: string) => {
    setMessage(null);
    try {
      await supabase.from('resume_files').update({ is_current: false }).eq('is_current', true);
      const { error } = await supabase
        .from('resume_files')
        .update({ is_current: true })
        .eq('id', id);
      if (error) throw error;
      setMessage({ type: 'success', text: 'Current resume updated' });
      loadResumeFiles();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to update current resume' });
    }
  };

  const handleDelete = async (file: ResumeFile) => {
    if (!confirm(`Delete "${file.label}"? This cannot be undone.`)) return;

    try {
      const { error: storageError } = await supabase.storage
        .from(RESUME_BUCKET)
        .remove([file.storage_path]);
      if (storageError) throw storageError;

      const { error } = await supabase.from('resume_files').delete().eq('id', file.id);
      if (error) throw error;

      setMessage({ type: 'success', text: 'Resume deleted successfully' });
      loadResumeFiles();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete resume' });
    }
  };

  const getPublicUrl = (storagePath: string): string => {
    return supabase.storage.from(RESUME_BUCKET).getPublicUrl(storagePath).data.publicUrl;
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading resume files...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">Upload Resume</h2>

        {message && (
          <div className={`mb-4 rounded-lg p-3 text-sm ${
            message.type === 'success'
              ? 'bg-green-500/10 text-green-400 border border-green-500/20'
              : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Label
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder="e.g. Resume 2026 (Backend)"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              PDF File
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary file:mr-3 file:rounded-md file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-text-secondary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              required
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
              className="rounded border-white/10 bg-white/5 text-accent-blue focus:ring-accent-blue/20"
            />
            <span className="text-sm text-text-secondary">Set as current resume</span>
          </label>

          <button
            type="submit"
            disabled={uploading}
            className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {uploading ? 'Uploading…' : 'Upload Resume'}
          </button>
        </form>
      </div>

      <div className="glass-panel rounded-xl p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Resume Files</h3>

        {resumeFiles.length === 0 ? (
          <p className="text-text-muted">No resume files uploaded yet</p>
        ) : (
          <div className="space-y-3">
            {resumeFiles.map((file) => (
              <div key={file.id} className="border border-white/8 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-text-primary">{file.label}</h4>
                      {file.is_current && (
                        <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-xs text-green-400">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-muted mt-1">
                      Uploaded {new Date(file.uploaded_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <a
                      href={getPublicUrl(file.storage_path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-accent-blue hover:text-accent-blue/80 transition-colors mt-1 inline-block"
                    >
                      View PDF →
                    </a>
                  </div>
                  <div className="flex gap-3 ml-4">
                    {!file.is_current && (
                      <button
                        onClick={() => handleSetCurrent(file.id)}
                        className="text-xs text-accent-blue hover:text-accent-blue/80 transition-colors"
                      >
                        Set current
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(file)}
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
