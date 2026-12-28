"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type {
  AdminProject,
  ProjectLinkKindValue,
  ProjectMediaKindValue,
  ProjectStatusValue,
} from "@/modules/projects/project.types";

type SectionDraft = { heading: string; bodyMarkdown: string };
type LinkDraft = { label: string; url: string; kind: ProjectLinkKindValue };
type MediaDraft = {
  url: string;
  altText: string;
  caption: string;
  kind: ProjectMediaKindValue;
};

type FormState = {
  title: string;
  slug: string;
  summary: string;
  overview: string;
  currentLimitations: string;
  category: string;
  role: string;
  status: ProjectStatusValue;
  featured: boolean;
  sortOrder: number;
  technologies: string;
  sections: SectionDraft[];
  links: LinkDraft[];
  media: MediaDraft[];
};

const statusOptions: { value: ProjectStatusValue; label: string }[] = [
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "EXPERIMENTAL", label: "Experimental" },
  { value: "COMPLETED", label: "Completed" },
  { value: "PLANNED", label: "Planned" },
];

const linkKinds: { value: ProjectLinkKindValue; label: string }[] = [
  { value: "SOURCE", label: "Source repository" },
  { value: "DEPLOYMENT", label: "Deployment" },
  { value: "DOCUMENTATION", label: "Documentation" },
  { value: "EXTERNAL", label: "External link" },
];

const mediaKinds: { value: ProjectMediaKindValue; label: string }[] = [
  { value: "IMAGE", label: "Image" },
  { value: "VIDEO", label: "Video" },
  { value: "DIAGRAM", label: "Diagram" },
];

function createInitialForm(project?: AdminProject): FormState {
  return {
    title: project?.title ?? "",
    slug: project?.slug ?? "",
    summary: project?.summary ?? "",
    overview: project?.overview ?? "",
    currentLimitations: project?.currentLimitations ?? "",
    category: project?.category ?? "",
    role: project?.role ?? "",
    status: project?.status ?? "IN_PROGRESS",
    featured: project?.featured ?? false,
    sortOrder: project?.sortOrder ?? 0,
    technologies: project?.technologies.join(", ") ?? "",
    sections:
      project?.sections.map(({ heading, bodyMarkdown }) => ({
        heading,
        bodyMarkdown,
      })) ?? [{ heading: "Overview", bodyMarkdown: "" }],
    links:
      project?.links.map(({ label, url, kind }) => ({ label, url, kind })) ?? [],
    media:
      project?.media.map(({ url, altText, caption, kind }) => ({
        url,
        altText,
        caption: caption ?? "",
        kind,
      })) ?? [],
  };
}

export function ProjectEditor({
  mode,
  initial,
}: {
  mode: "create" | "edit";
  initial?: AdminProject;
}) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => createInitialForm(initial));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function updateSection(index: number, key: keyof SectionDraft, value: string) {
    setForm((current) => ({
      ...current,
      sections: current.sections.map((section, position) =>
        position === index ? { ...section, [key]: value } : section,
      ),
    }));
  }

  function updateLink<K extends keyof LinkDraft>(index: number, key: K, value: LinkDraft[K]) {
    setForm((current) => ({
      ...current,
      links: current.links.map((link, position) =>
        position === index ? { ...link, [key]: value } : link,
      ),
    }));
  }

  function updateMedia<K extends keyof MediaDraft>(index: number, key: K, value: MediaDraft[K]) {
    setForm((current) => ({
      ...current,
      media: current.media.map((media, position) =>
        position === index ? { ...media, [key]: value } : media,
      ),
    }));
  }

  function addSection() {
    setForm((current) => ({
      ...current,
      sections: [...current.sections, { heading: "", bodyMarkdown: "" }],
    }));
  }

  function addLink() {
    setForm((current) => ({
      ...current,
      links: [...current.links, { label: "", url: "", kind: "SOURCE" }],
    }));
  }

  function addMedia() {
    setForm((current) => ({
      ...current,
      media: [
        ...current.media,
        { url: "", altText: "", caption: "", kind: "IMAGE" },
      ],
    }));
  }

  async function save(publish: boolean) {
    if (pending) return;

    setPending(true);
    setError("");
    setNotice("");

    const payload = {
      ...form,
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      sections: form.sections.map((section) => ({
        heading: section.heading,
        bodyMarkdown: section.bodyMarkdown,
      })),
      links: form.links
        .filter((link) => link.url.trim())
        .map((link) => ({
          ...link,
          label: link.label.trim(),
          url: link.url.trim(),
        })),
      media: form.media
        .filter((media) => media.url.trim())
        .map((media) => ({
          ...media,
          url: media.url.trim(),
          altText: media.altText.trim(),
          caption: media.caption.trim(),
        })),
      isPublished: publish,
      sortOrder: Number(form.sortOrder),
    };

    try {
      const endpoint =
        mode === "create"
          ? "/api/admin/projects"
          : "/api/admin/projects/" + initial?.id;
      const response = await fetch(endpoint, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success: boolean;
        data?: AdminProject;
        error?: { message?: string };
      };

      if (!response.ok || !result.success || !result.data) {
        setError(result.error?.message ?? "The project could not be saved.");
        return;
      }

      if (mode === "create") {
        router.replace("/admin/projects/" + result.data.id);
        router.refresh();
      } else {
        setNotice(publish ? "Project published." : "Project saved.");
        router.refresh();
      }
    } catch {
      setError("The request failed. Check the connection and try again.");
    } finally {
      setPending(false);
    }
  }

  async function archiveProject() {
    if (!initial || pending) return;
    if (!window.confirm("Archive this project and remove it from public pages?")) return;

    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/projects/" + initial.id, { method: "DELETE" });
      const result = (await response.json()) as {
        success: boolean;
        error?: { message?: string };
      };
      if (!response.ok || !result.success) {
        setError(result.error?.message ?? "The project could not be archived.");
        return;
      }
      router.replace("/admin/projects");
      router.refresh();
    } catch {
      setError("The request failed. Check the connection and try again.");
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void save(initial?.isPublished ?? false);
  }

  return (
    <form className="project-editor" onSubmit={handleSubmit}>
      <div className="editor-section">
        <div className="editor-section-heading">
          <div>
            <p className="admin-section-kicker">01 / Project identity</p>
            <h2>Overview</h2>
          </div>
          <span className="editor-state">
            {initial?.isPublished ? "Published" : "Draft"}
          </span>
        </div>

        <div className="editor-grid">
          <label className="editor-field">
            <span>Project title *</span>
            <input
              maxLength={160}
              onChange={(event) => updateField("title", event.target.value)}
              required
              value={form.title}
            />
          </label>
          <label className="editor-field">
            <span>URL slug</span>
            <input
              maxLength={180}
              onChange={(event) => updateField("slug", event.target.value)}
              placeholder="Generated from title if empty"
              value={form.slug}
            />
          </label>
          <label className="editor-field">
            <span>Category *</span>
            <input
              maxLength={120}
              onChange={(event) => updateField("category", event.target.value)}
              placeholder="e.g. Logistics platform"
              required
              value={form.category}
            />
          </label>
          <label className="editor-field">
            <span>Your role</span>
            <input
              maxLength={160}
              onChange={(event) => updateField("role", event.target.value)}
              placeholder="Describe your actual contribution"
              value={form.role}
            />
          </label>
          <label className="editor-field editor-field-wide">
            <span>Short summary *</span>
            <textarea
              maxLength={320}
              onChange={(event) => updateField("summary", event.target.value)}
              required
              rows={3}
              value={form.summary}
            />
          </label>
          <label className="editor-field editor-field-wide">
            <span>Product overview *</span>
            <textarea
              onChange={(event) => updateField("overview", event.target.value)}
              required
              rows={5}
              value={form.overview}
            />
          </label>
          <label className="editor-field">
            <span>Implementation status</span>
            <select
              onChange={(event) =>
                updateField("status", event.target.value as ProjectStatusValue)
              }
              value={form.status}
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="editor-field">
            <span>Technologies (comma separated)</span>
            <input
              onChange={(event) =>
                updateField("technologies", event.target.value)
              }
              placeholder="Node.js, PostgreSQL, Prisma"
              value={form.technologies}
            />
          </label>
          <label className="editor-field editor-field-wide">
            <span>Current limitations and unfinished work</span>
            <textarea
              onChange={(event) =>
                updateField("currentLimitations", event.target.value)
              }
              rows={4}
              value={form.currentLimitations}
            />
          </label>
          <label className="editor-check">
            <input
              checked={form.featured}
              onChange={(event) =>
                updateField("featured", event.target.checked)
              }
              type="checkbox"
            />
            <span>Feature this project on the home page</span>
          </label>
          <label className="editor-field editor-order">
            <span>Display order</span>
            <input
              min={0}
              onChange={(event) =>
                updateField("sortOrder", Number(event.target.value))
              }
              type="number"
              value={form.sortOrder}
            />
          </label>
        </div>
      </div>

      <div className="editor-section">
        <div className="editor-section-heading">
          <div>
            <p className="admin-section-kicker">02 / Case study</p>
            <h2>Engineering narrative</h2>
          </div>
          <button className="editor-add-button" onClick={addSection} type="button">
            + Add section
          </button>
        </div>
        <p className="editor-help">
          Use Markdown for paragraphs, lists, and inline code. Do not include
          confidential implementation details.
        </p>
        {form.sections.map((section, index) => (
          <fieldset className="editor-repeater" key={index}>
            <legend>Section {index + 1}</legend>
            <label className="editor-field">
              <span>Heading *</span>
              <input
                onChange={(event) =>
                  updateSection(index, "heading", event.target.value)
                }
                required
                value={section.heading}
              />
            </label>
            <label className="editor-field">
              <span>Content *</span>
              <textarea
                onChange={(event) =>
                  updateSection(index, "bodyMarkdown", event.target.value)
                }
                required
                rows={7}
                value={section.bodyMarkdown}
              />
            </label>
            {form.sections.length > 1 ? (
              <button
                className="editor-remove-button"
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    sections: current.sections.filter(
                      (_item, position) => position !== index,
                    ),
                  }))
                }
                type="button"
              >
                Remove section
              </button>
            ) : null}
          </fieldset>
        ))}
      </div>

      <div className="editor-section">
        <div className="editor-section-heading">
          <div>
            <p className="admin-section-kicker">03 / Evidence</p>
            <h2>Project links</h2>
          </div>
          <button className="editor-add-button" onClick={addLink} type="button">
            + Add link
          </button>
        </div>
        <p className="editor-help">
          Publishing requires at least one source repository or verified
          deployment. A deployment is not proof of end-to-end acceptance.
        </p>
        {form.links.length === 0 ? (
          <p className="editor-empty">No links added yet.</p>
        ) : null}
        {form.links.map((link, index) => (
          <fieldset className="editor-repeater" key={index}>
            <legend>Link {index + 1}</legend>
            <div className="editor-grid">
              <label className="editor-field">
                <span>Label *</span>
                <input
                  onChange={(event) =>
                    updateLink(index, "label", event.target.value)
                  }
                  required
                  value={link.label}
                />
              </label>
              <label className="editor-field">
                <span>Link type</span>
                <select
                  onChange={(event) =>
                    updateLink(index, "kind", event.target.value as ProjectLinkKindValue)
                  }
                  value={link.kind}
                >
                  {linkKinds.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="editor-field editor-field-wide">
                <span>URL *</span>
                <input
                  onChange={(event) =>
                    updateLink(index, "url", event.target.value)
                  }
                  placeholder="https://"
                  type="url"
                  value={link.url}
                />
              </label>
            </div>
            <button
              className="editor-remove-button"
              onClick={() =>
                setForm((current) => ({
                  ...current,
                  links: current.links.filter(
                    (_item, position) => position !== index,
                  ),
                }))
              }
              type="button"
            >
              Remove link
            </button>
          </fieldset>
        ))}
      </div>

      <div className="editor-section">
        <div className="editor-section-heading">
          <div>
            <p className="admin-section-kicker">04 / Media</p>
            <h2>Screenshots and diagrams</h2>
          </div>
          <button className="editor-add-button" onClick={addMedia} type="button">
            + Add media
          </button>
        </div>
        <p className="editor-help">
          Add an HTTPS image or diagram URL and meaningful alternative text.
          Direct uploads will be added after the content workflow is verified.
        </p>
        {form.media.map((media, index) => (
          <fieldset className="editor-repeater" key={index}>
            <legend>Media {index + 1}</legend>
            <div className="editor-grid">
              <label className="editor-field editor-field-wide">
                <span>Media URL *</span>
                <input
                  onChange={(event) =>
                    updateMedia(index, "url", event.target.value)
                  }
                  type="url"
                  value={media.url}
                />
              </label>
              <label className="editor-field">
                <span>Alternative text *</span>
                <input
                  onChange={(event) =>
                    updateMedia(index, "altText", event.target.value)
                  }
                  value={media.altText}
                />
              </label>
              <label className="editor-field">
                <span>Media type</span>
                <select
                  onChange={(event) =>
                    updateMedia(index, "kind", event.target.value as ProjectMediaKindValue)
                  }
                  value={media.kind}
                >
                  {mediaKinds.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="editor-field editor-field-wide">
                <span>Caption</span>
                <input
                  onChange={(event) =>
                    updateMedia(index, "caption", event.target.value)
                  }
                  value={media.caption}
                />
              </label>
            </div>
            <button
              className="editor-remove-button"
              onClick={() =>
                setForm((current) => ({
                  ...current,
                  media: current.media.filter(
                    (_item, position) => position !== index,
                  ),
                }))
              }
              type="button"
            >
              Remove media
            </button>
          </fieldset>
        ))}
      </div>

      <div className="editor-submit">
        <div aria-live="polite">
          {error ? <p className="admin-form-error">{error}</p> : null}
          {notice ? <p className="admin-form-success">{notice}</p> : null}
        </div>
        <div className="editor-submit-actions">
          {mode === "edit" ? (
            <button className="editor-remove-button" disabled={pending} onClick={() => void archiveProject()} type="button">
              Archive project
            </button>
          ) : null}
          <button className="editor-secondary-button" disabled={pending} type="submit">
            {pending ? "Saving…" : "Save changes"}
          </button>
          <button className="editor-secondary-button" disabled={pending} onClick={() => void save(false)} type="button">
            {pending ? "Saving…" : "Save as draft"}
          </button>
          <button className="editor-primary-button" disabled={pending} onClick={() => void save(true)} type="button">
            {pending ? "Saving…" : "Publish"}
          </button>
        </div>
      </div>
    </form>
  );
}
