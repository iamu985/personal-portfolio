/**
 * Site settings editor for admin panel.
 *
 * Responsibility:
 * - Edit the JSON `value` of each `site_settings` row, with validation.
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';
import {
  parseJsonValue,
  formatJsonValue,
} from '../../../application/admin/settings-transforms';
import type { Json } from '../../../infrastructure/supabase/database.types';

interface SiteSetting {
  key: string;
  value: Json;
  updated_at: string;
}

export function SettingsEditor() {
  const supabase = getBrowserClient();
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [newKey, setNewKey] = useState('');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .order('key', { ascending: true });

      if (error) throw error;
      const rows = data || [];
      setSettings(rows);
      setDrafts(
        Object.fromEntries(rows.map((row) => [row.key, formatJsonValue(row.value)])),
      );
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load settings' });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (key: string) => {
    setMessage(null);
    const parsed = parseJsonValue(drafts[key] ?? '');
    if (!parsed.ok) {
      setMessage({ type: 'error', text: `"${key}": ${parsed.error}` });
      return;
    }

    try {
      const { error } = await supabase
        .from('site_settings')
        .update({ value: parsed.value })
        .eq('key', key);
      if (error) throw error;
      setMessage({ type: 'success', text: `"${key}" saved successfully` });
      loadSettings();
    } catch (err) {
      setMessage({ type: 'error', text: `Failed to save "${key}"` });
    }
  };

  const handleAddKey = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    const key = newKey.trim();
    if (!key) {
      setMessage({ type: 'error', text: 'Key cannot be empty' });
      return;
    }
    if (settings.some((setting) => setting.key === key)) {
      setMessage({ type: 'error', text: 'A setting with that key already exists' });
      return;
    }

    try {
      const { error } = await supabase
        .from('site_settings')
        .insert({ key, value: {} });
      if (error) throw error;
      setMessage({ type: 'success', text: `"${key}" created` });
      setNewKey('');
      loadSettings();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to create setting' });
    }
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {message && (
        <div className={`rounded-lg p-3 text-sm ${
          message.type === 'success'
            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
            : 'bg-red-500/10 text-red-400 border border-red-500/20'
        }`}>
          {message.text}
        </div>
      )}

      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">Site Settings</h2>

        {settings.length === 0 ? (
          <p className="text-text-muted">No settings defined yet</p>
        ) : (
          <div className="space-y-6">
            {settings.map((setting) => (
              <div key={setting.key} className="border border-white/8 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-mono text-sm font-semibold text-text-primary">{setting.key}</h3>
                  <span className="text-xs text-text-muted">
                    Updated {new Date(setting.updated_at).toLocaleDateString('en-US')}
                  </span>
                </div>
                <textarea
                  value={drafts[setting.key] ?? ''}
                  onChange={(e) => setDrafts({ ...drafts, [setting.key]: e.target.value })}
                  rows={6}
                  spellCheck={false}
                  className="w-full rounded-lg border border-white/10 bg-space-950/60 px-3 py-2 font-mono text-xs text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
                />
                <div className="mt-2 flex justify-end">
                  <button
                    onClick={() => handleSave(setting.key)}
                    className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Save
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-panel rounded-xl p-6">
        <h3 className="text-lg font-bold text-text-primary mb-4">Add Setting</h3>
        <form onSubmit={handleAddKey} className="flex gap-3">
          <input
            type="text"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
            placeholder="setting_key"
          />
          <button
            type="submit"
            className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-white/10"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
}
