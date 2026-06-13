/**
 * Social links editor for admin panel.
 *
 * Responsibility:
 * - Edit social media and professional links: platform, URL, display order.
 */

import { useState, useEffect } from 'react';
import { getBrowserClient } from './supabase-browser-client';

interface SocialLink {
  id: string;
  label: string;
  platform: string;
  url: string;
  sort_order: number;
}

const PLATFORMS = [
  'GitHub',
  'LinkedIn',
  'Twitter',
  'Email',
  'Website',
  'Blog',
  'Mastodon',
  'Other'
];

export function SocialLinksEditor() {
  const supabase = getBrowserClient();
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [formData, setFormData] = useState<Partial<SocialLink>>({
    label: '',
    platform: 'GitHub',
    url: '',
    sort_order: 0,
  });

  useEffect(() => {
    loadSocialLinks();
  }, []);

  const loadSocialLinks = async () => {
    try {
      const { data, error } = await supabase
        .from('social_links')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setSocialLinks(data || []);
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to load social links' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      label: '',
      platform: 'GitHub',
      url: '',
      sort_order: 0,
    });
    setEditingId(null);
  };

  const handleEdit = (socialLink: SocialLink) => {
    setFormData(socialLink);
    setEditingId(socialLink.id);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(null);

    try {
      const submitData = {
        label: formData.label!,
        platform: formData.platform!,
        url: formData.url!,
        sort_order: formData.sort_order || 0,
      };

      if (editingId) {
        const { error } = await supabase
          .from('social_links')
          .update(submitData)
          .eq('id', editingId);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Social link updated successfully' });
      } else {
        const { error } = await supabase
          .from('social_links')
          .insert(submitData);
        if (error) throw error;
        setMessage({ type: 'success', text: 'Social link added successfully' });
      }

      resetForm();
      loadSocialLinks();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to save social link' });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this social link?')) return;

    try {
      const { error } = await supabase
        .from('social_links')
        .delete()
        .eq('id', id);
      if (error) throw error;
      setMessage({ type: 'success', text: 'Social link deleted successfully' });
      loadSocialLinks();
    } catch (err) {
      setMessage({ type: 'error', text: 'Failed to delete social link' });
    }
  };

  const getPlatformIcon = (platform: string) => {
    const icons: Record<string, string> = {
      'GitHub': '🐙',
      'LinkedIn': '💼',
      'Twitter': '🐦',
      'Email': '✉️',
      'Website': '🌐',
      'Blog': '📝',
      'Mastodon': '🐘',
      'Other': '🔗'
    };
    return icons[platform] || '🔗';
  };

  if (loading) {
    return (
      <div className="glass-panel rounded-xl p-6">
        <p className="text-text-muted">Loading social links...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-text-primary mb-6">
          {editingId ? 'Edit Social Link' : 'Add Social Link'}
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
              Label
            </label>
            <input
              type="text"
              value={formData.label || ''}
              onChange={(e) => setFormData({ ...formData, label: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder="e.g. GitHub Profile"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              Platform
            </label>
            <select
              value={formData.platform || ''}
              onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              required
            >
              {PLATFORMS.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">
              URL
            </label>
            <input
              type="url"
              value={formData.url || ''}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-blue/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/20"
              placeholder="https://github.com/username"
              required
            />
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

          <div className="flex gap-3">
            <button
              type="submit"
              className="accent-gradient-bg rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {editingId ? 'Update' : 'Add'} Social Link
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
        <h3 className="text-lg font-bold text-text-primary mb-4">Social Links</h3>
        
        {socialLinks.length === 0 ? (
          <p className="text-text-muted">No social links added yet</p>
        ) : (
          <div className="space-y-3">
            {socialLinks.map((link) => (
              <div key={link.id} className="border border-white/8 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{getPlatformIcon(link.platform)}</span>
                    <div>
                      <h4 className="font-medium text-text-primary">{link.label}</h4>
                      <p className="text-sm text-text-secondary">{link.platform}</p>
                      <a 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-accent-blue hover:text-accent-blue/80 transition-colors line-clamp-1"
                      >
                        {link.url}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-text-muted">Order: {link.sort_order}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(link)}
                        className="text-xs text-accent-blue hover:text-accent-blue/80 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(link.id)}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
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
