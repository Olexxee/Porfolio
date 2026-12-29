"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { ProfileAdminData, ProfileSocialLink } from "@/modules/site-profile/profile.types";

type ProfileForm = {
  displayName: string;
  roleTitle: string;
  headline: string;
  introduction: string;
  aboutMarkdown: string;
  contactEmail: string;
  resumeUrl: string;
  socialLinks: ProfileSocialLink[];
};

export function ProfileEditor({ initial }: { initial: ProfileAdminData }) {
  const router = useRouter();
  const [form, setForm] = useState<ProfileForm>({
    displayName: initial.displayName,
    roleTitle: initial.roleTitle,
    headline: initial.headline,
    introduction: initial.introduction,
    aboutMarkdown: initial.aboutMarkdown,
    contactEmail: initial.contactEmail ?? "",
    resumeUrl: initial.resumeUrl ?? "",
    socialLinks: initial.socialLinks.map((link) => ({ ...link })),
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function updateField<K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateSocialLink<K extends keyof ProfileSocialLink>(
    index: number,
    key: K,
    value: ProfileSocialLink[K],
  ) {
    setForm((current) => ({
      ...current,
      socialLinks: current.socialLinks.map((link, position) =>
        position === index ? { ...link, [key]: value } : link,
      ),
    }));
  }

  function addSocialLink() {
    setForm((current) => ({
      ...current,
      socialLinks: [...current.socialLinks, { label: "", url: "", isVisible: true }],
    }));
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    setNotice("");

    const payload = {
      ...form,
      socialLinks: form.socialLinks
        .filter((link) => link.url.trim())
        .map((link) => ({
          label: link.label.trim(),
          url: link.url.trim(),
          isVisible: link.isVisible,
        })),
    };

    try {
      const response = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as {
        success: boolean;
        error?: { message?: string };
      };
      if (!response.ok || !result.success) {
        setError(result.error?.message ?? "The profile could not be saved.");
        return;
      }
      setNotice("Profile saved.");
      router.refresh();
    } catch {
      setError("The request failed. Check the connection and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="project-editor" onSubmit={save}>
      <section className="editor-section">
        <div className="editor-section-heading">
          <div><p className="admin-section-kicker">01 / Identity</p><h2>Public profile</h2></div>
        </div>
        <div className="editor-grid">
          <label className="editor-field"><span>Display name *</span><input maxLength={120} onChange={(event) => updateField("displayName", event.target.value)} required value={form.displayName} /></label>
          <label className="editor-field"><span>Professional title *</span><input maxLength={120} onChange={(event) => updateField("roleTitle", event.target.value)} required value={form.roleTitle} /></label>
          <label className="editor-field editor-field-wide"><span>Hero headline *</span><textarea maxLength={220} onChange={(event) => updateField("headline", event.target.value)} required rows={2} value={form.headline} /></label>
          <label className="editor-field editor-field-wide"><span>Introduction *</span><textarea onChange={(event) => updateField("introduction", event.target.value)} required rows={4} value={form.introduction} /></label>
          <label className="editor-field editor-field-wide"><span>About section (Markdown) *</span><textarea onChange={(event) => updateField("aboutMarkdown", event.target.value)} required rows={8} value={form.aboutMarkdown} /></label>
        </div>
      </section>

      <section className="editor-section">
        <div className="editor-section-heading"><div><p className="admin-section-kicker">02 / Contact</p><h2>Contact details</h2></div></div>
        <div className="editor-grid">
          <label className="editor-field"><span>Public contact email</span><input onChange={(event) => updateField("contactEmail", event.target.value)} type="email" value={form.contactEmail} /></label>
          <label className="editor-field"><span>Resume URL</span><input onChange={(event) => updateField("resumeUrl", event.target.value)} placeholder="https://" type="url" value={form.resumeUrl} /></label>
        </div>
      </section>

      <section className="editor-section">
        <div className="editor-section-heading">
          <div><p className="admin-section-kicker">03 / External presence</p><h2>Social links</h2></div>
          <button className="editor-add-button" onClick={addSocialLink} type="button">+ Add link</button>
        </div>
        {form.socialLinks.map((link, index) => (
          <fieldset className="editor-repeater" key={link.id ?? index}>
            <legend>Link {index + 1}</legend>
            <div className="editor-grid">
              <label className="editor-field"><span>Label *</span><input onChange={(event) => updateSocialLink(index, "label", event.target.value)} required value={link.label} /></label>
              <label className="editor-field"><span>URL *</span><input onChange={(event) => updateSocialLink(index, "url", event.target.value)} type="url" value={link.url} /></label>
              <label className="editor-check"><input checked={link.isVisible} onChange={(event) => updateSocialLink(index, "isVisible", event.target.checked)} type="checkbox" /><span>Show on public profile</span></label>
            </div>
            <button className="editor-remove-button" onClick={() => setForm((current) => ({
              ...current,
              socialLinks: current.socialLinks.filter((_item, position) => position !== index),
            }))} type="button">Remove link</button>
          </fieldset>
        ))}
      </section>

      <div className="editor-submit">
        <div aria-live="polite">
          {error ? <p className="admin-form-error">{error}</p> : null}
          {notice ? <p className="admin-form-success">{notice}</p> : null}
        </div>
        <button className="editor-primary-button" disabled={pending} type="submit">{pending ? "Saving…" : "Save profile"}</button>
      </div>
    </form>
  );
}
