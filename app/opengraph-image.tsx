import { ImageResponse } from "next/og";

export const alt = "Moiz Latif — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens from globals.css
const PAPER = "#11110F";
const INK = "#EDE9E0";
const MUTED = "#918C83";
const ACCENT = "#C56A4A";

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
                    background: PAPER,
                    color: INK,
                    padding: "72px 80px",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        fontSize: 26,
                        letterSpacing: 8,
                        textTransform: "uppercase",
                        color: MUTED,
                    }}
                >
                    Full-Stack · Systems · Islamabad
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 190,
                            fontWeight: 700,
                            lineHeight: 0.9,
                            letterSpacing: -4,
                            textTransform: "uppercase",
                        }}
                    >
                        Moiz Latif
                        <span style={{ color: ACCENT }}>.</span>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            marginTop: 28,
                            fontSize: 38,
                            color: MUTED,
                        }}
                    >
                        Software engineer — from concept to production.
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        height: 6,
                        width: 160,
                        background: ACCENT,
                    }}
                />
            </div>
        ),
        { ...size },
    );
}
