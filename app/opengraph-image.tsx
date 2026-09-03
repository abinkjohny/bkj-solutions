import { ImageResponse } from "next/og";
import { aggregate, firm } from "@/content/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "BKJ Solutions — interiors, renovation and turnkey fit-out in Sydney and regional NSW";

const INK = "#16181A";
const PLASTER = "#E4E0D8";
const BRASS = "#9A7B3F";
const MUTED = "#A9A49A";

/** The card, drawn as a title block. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          <span>BKJ · Solutions</span>
          <span>Sydney &amp; regional NSW</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* the dimension line, drawn flat */}
          <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
            <div style={{ width: 2, height: 18, background: BRASS }} />
            <div style={{ flex: 1, height: 2, background: BRASS }} />
            <div
              style={{
                display: "flex",
                padding: "0 20px",
                fontSize: 20,
                letterSpacing: 3,
                color: BRASS,
                textTransform: "uppercase",
              }}
            >
              {`${aggregate.overall.toFixed(1)} / 5 · ${aggregate.count} projects`}
            </div>
            <div style={{ flex: 1, height: 2, background: BRASS }} />
            <div style={{ width: 2, height: 18, background: BRASS }} />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 1.05,
              color: PLASTER,
              letterSpacing: -1,
            }}
          >
            <span>We hand over rooms</span>
            <span>that match the drawing.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          <span>Interiors · Renovation · Turnkey</span>
          <span>{firm.siteUrl.replace("https://", "")}</span>
        </div>
      </div>
    ),
    size,
  );
}
