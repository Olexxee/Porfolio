import { ProjectEditor } from "@/components/admin/project-editor";

export default function NewProjectPage() {
  return (
    <div className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">Content workspace / Projects</p>
          <h1>New project</h1>
          <p>Start with an accurate summary, then document the implementation and evidence.</p>
        </div>
      </div>
      <ProjectEditor mode="create" />
    </div>
  );
}
