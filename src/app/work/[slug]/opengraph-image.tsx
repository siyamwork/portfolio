import { ImageResponse } from "next/og";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const alt = `Project by ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#1b55c4", color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "72px 80px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>{project?.name}</div>
            <div style={{ fontSize: 34, lineHeight: 1.4, marginTop: 28, color: "#d5e3ff" }}>{project?.summary}</div>
          </div>
          <div style={{ fontSize: 30 }}>{`${site.name}, ${site.role.toLowerCase()}`}</div>
        </div>
        <div style={{ width: 48, height: "100%", background: "#26357a" }} />
      </div>
    ),
    size,
  );
}
