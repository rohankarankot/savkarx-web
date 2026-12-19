import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const breed = searchParams.get("breed") ?? "Osmanabadi";
  const weight = searchParams.get("weight") ?? "25";
  const price = searchParams.get("price") ?? "10,000";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px",
          background: "#FAFAF9",
          border: "12px solid #166534",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#166534" }}>
            Savkar Goat Passport
          </div>
          <div
            style={{
              fontSize: 22,
              background: "#166534",
              color: "#FFFFFF",
              padding: "8px 20px",
              borderRadius: 999,
            }}
          >
            Verified ✓
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 56, fontWeight: 800, color: "#1C1917" }}>
            {breed} · {weight} kg
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#166534" }}>
            ₹{price}
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#57534E" }}>
          savkargoatfarm.in · Trusted Indian Goat Marketplace
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
