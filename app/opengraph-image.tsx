import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import { join } from "path";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const logoPath = join(process.cwd(), "public/images/logo-square.png");
  const logoData = readFileSync(logoPath).toString("base64");
  const logoSrc = `data:image/png;base64,${logoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f3f2f2",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, background: "#b68235", display: "flex" }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 96,
            paddingRight: 96,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <img
              src={logoSrc}
              width={92}
              height={92}
              alt=""
              style={{ borderRadius: 8 }}
            />
            <span style={{ fontSize: 68, fontWeight: 700, color: "#201f1d" }}>
              {site.name}
            </span>
          </div>
          <div style={{ display: "flex", marginTop: 36 }}>
            <span style={{ fontSize: 32, color: "#605d5d", maxWidth: 900 }}>
              Websites for therapists, counsellors &amp; private practitioners
            </span>
          </div>
          <div style={{ display: "flex", marginTop: 48 }}>
            <span style={{ fontSize: 24, letterSpacing: 2, color: "#7d5411" }}>
              UPSCALILY.IN
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
