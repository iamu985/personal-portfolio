/**
 * Admin panel island.
 *
 * Responsibility:
 * - Owner-only UI for CRUD on profile, experience, skills, certifications,
 *   education, social links, resume files, and site settings.
 */

import { useState } from 'react';
import { useSupabaseAuth } from './use-supabase-auth';
import { ProfileEditor } from './ProfileEditor';
import { ExperienceEditor } from './ExperienceEditor';
import { SkillsEditor } from './SkillsEditor';
import { SocialLinksEditor } from './SocialLinksEditor';
import { CertificationsEditor } from './CertificationsEditor';
import { EducationEditor } from './EducationEditor';
import { ResumeFilesEditor } from './ResumeFilesEditor';
import { SettingsEditor } from './SettingsEditor';

type TabId = 'profile' | 'experience' | 'skills' | 'certifications' | 'education' | 'social' | 'resume' | 'settings';

const TABS: readonly { id: TabId; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'social', label: 'Social Links' },
  { id: 'resume', label: 'Resume Files' },
  { id: 'settings', label: 'Site Settings' },
];

export function AdminPanel() {
  const { user, isOwner, isLoading, signInWithGitHub, signOut } = useSupabaseAuth();
  const [activeTab, setActiveTab] = useState<TabId>('profile');

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-text-muted">Loading admin…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="glass-panel w-full max-w-md rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-text-primary">Admin Access</h1>
          <p className="mt-2 text-text-muted">Sign in with GitHub to manage the site.</p>
          <button
            type="button"
            onClick={signInWithGitHub}
            className="accent-gradient-bg mt-6 w-full rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            Sign in with GitHub
          </button>
        </div>
      </div>
    );
  }

  if (!isOwner) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="glass-panel w-full max-w-md rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-text-primary">Access Denied</h1>
          <p className="mt-2 text-text-muted">
            You are not authorized to manage this site.
          </p>
          <button
            type="button"
            onClick={signOut}
            className="mt-6 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-white/10"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-space-950">
      <header className="border-b border-white/8 bg-space-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="font-display text-lg font-bold text-text-primary">Admin</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-text-muted">{user.email}</span>
            <button
              type="button"
              onClick={signOut}
              className="rounded-lg px-3 py-1.5 text-sm text-text-muted transition-colors hover:text-text-secondary"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav className="flex flex-wrap gap-1 border-b border-white/8 pb-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-text-primary'
                  : 'text-text-muted hover:text-text-secondary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="mt-8">
          {activeTab === 'profile' && <ProfileEditor />}
          {activeTab === 'experience' && <ExperienceEditor />}
          {activeTab === 'skills' && <SkillsEditor />}
          {activeTab === 'certifications' && <CertificationsEditor />}
          {activeTab === 'education' && <EducationEditor />}
          {activeTab === 'social' && <SocialLinksEditor />}
          {activeTab === 'resume' && <ResumeFilesEditor />}
          {activeTab === 'settings' && <SettingsEditor />}
        </div>
      </div>
    </div>
  );
}
