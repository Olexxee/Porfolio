import { notFound } from "next/navigation";
import { ProjectEditor } from "@/components/admin/project-editor";
import { getAdminProject } from "@/modules/projects/project.service";

type EditProjectPageProps = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const project = await getAdminProject(id);
  if (!project) notFound();

  return (
    <div className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">Content workspace / Projects</p>
          <h1>Edit project</h1>
          <p>Review the content and evidence before publishing changes.</p>
        </div>
      </div>
      <ProjectEditor initial={project} mode="edit" />
    </div>
  );
}
