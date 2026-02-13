// src/layouts/ToolLayout.jsx
import PageHeader from "../components/common/PageHeader";

export default function ToolLayout({ title, description, actions, children }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={actions}
      />
      <section>{children}</section>
    </div>
  );
}
