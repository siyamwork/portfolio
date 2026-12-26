import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/siyam.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#fff", color: "#1a2350" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, paddingLeft: 80 }}>
          <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 28, color: "#4b5578" }}>
            {`Software engineer at ${site.company}`}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={472} height={591} style={{ alignSelf: "flex-end" }} />
        <div style={{ width: 48, height: "100%", background: "#1b55c4" }} />
      </div>
    ),
    size,
  );
}
