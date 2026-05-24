/*
 * Open Graph image — generated at build time via next/og.
 *
 * v3 composition: dome silhouette + portico over a dawn sky. Renders the
 * actual GBC architectural identity, not a generic editorial composition.
 *
 * 1200×630 PNG served at /opengraph-image by Next.js when any link is
 * shared on Twitter, Facebook, iMessage, Slack, etc.
 *
 * Bug Audit prevention: generated at edge runtime — no file path to 404.
 */
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Grace Bible Church — Dayton, Tennessee. Sunday worship at 10:30 AM.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BONE = '#F4ECDC';
const INK = '#1A1410';
const GILT = '#C8964A';
const STUCCO = '#D6C4A8';
const SHINGLE = '#7A5840';
const SKY_TOP = '#7BA3C7';
const SKY_BOTTOM = '#F2D0A0';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          background: `linear-gradient(to bottom, ${SKY_TOP} 0%, ${SKY_BOTTOM} 70%, ${BONE} 100%)`,
          fontFamily: 'Georgia, serif',
          color: INK,
        }}
      >
        {/* Sky band — overpainted top half */}

        {/* Dome silhouette (left), simplified architectural shape */}
        <div
          style={{
            position: 'absolute',
            left: '60px',
            bottom: '120px',
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          {/* Dome wall — octagonal approximation as wide trapezoid */}
          <div
            style={{
              width: '220px',
              height: '110px',
              background: STUCCO,
              borderTopLeftRadius: '0',
              borderTopRightRadius: '0',
              display: 'flex',
              position: 'relative',
            }}
          >
            {/* Dome roof — wide low triangle (CSS) */}
            <div
              style={{
                position: 'absolute',
                top: '-95px',
                left: 0,
                width: 0,
                height: 0,
                borderLeft: '110px solid transparent',
                borderRight: '110px solid transparent',
                borderBottom: `95px solid ${SHINGLE}`,
                display: 'flex',
              }}
            />
            {/* Tiny cupola */}
            <div
              style={{
                position: 'absolute',
                top: '-118px',
                left: '95px',
                width: '30px',
                height: '24px',
                background: BONE,
                display: 'flex',
              }}
            />
          </div>
        </div>

        {/* Portico + sanctuary silhouette (right) */}
        <div
          style={{
            position: 'absolute',
            right: '120px',
            bottom: '120px',
            display: 'flex',
            alignItems: 'flex-end',
            gap: '0',
          }}
        >
          {/* Sanctuary box */}
          <div
            style={{
              width: '300px',
              height: '160px',
              background: BONE,
              display: 'flex',
              position: 'relative',
            }}
          >
            {/* Sanctuary roof */}
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                left: 0,
                width: 0,
                height: 0,
                borderLeft: '150px solid transparent',
                borderRight: '150px solid transparent',
                borderBottom: `50px solid ${SHINGLE}`,
                display: 'flex',
              }}
            />
            {/* Portico in front (smaller, centered on sanctuary front) */}
            <div
              style={{
                position: 'absolute',
                top: '40px',
                left: '90px',
                width: '120px',
                height: '120px',
                background: BONE,
                display: 'flex',
                borderTop: `4px solid ${SHINGLE}`,
              }}
            >
              {/* Columns */}
              <div style={{ width: '18px', height: '100%', background: BONE, borderRight: `2px solid #c0b294`, display: 'flex' }} />
              <div style={{ flex: 1, display: 'flex' }} />
              <div style={{ width: '18px', height: '100%', background: BONE, borderLeft: `2px solid #c0b294`, display: 'flex' }} />
            </div>
          </div>
        </div>

        {/* Bone ground band at the very bottom */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '120px',
            background: BONE,
            display: 'flex',
          }}
        />

        {/* Foreground content: caption + headline + tagline + URL */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '80px 96px',
          }}
        >
          {/* Top eyebrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              fontSize: '20px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(26, 20, 16, 0.7)',
            }}
          >
            <span>Dayton, Tennessee</span>
            <span
              style={{
                display: 'inline-block',
                width: '40px',
                height: '1px',
                background: GILT,
              }}
            />
            <span>Sundays at 10:30 AM</span>
          </div>

          {/* Hero title — bottom-aligned over the silhouette */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '0' }}>
            <div
              style={{
                display: 'flex',
                fontSize: '156px',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
                fontWeight: 400,
                color: INK,
              }}
            >
              Grace Bible
            </div>
            <div
              style={{
                display: 'flex',
                fontSize: '156px',
                lineHeight: 0.95,
                letterSpacing: '-0.02em',
                fontWeight: 400,
                color: INK,
              }}
            >
              Church.
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginTop: '24px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  fontSize: '22px',
                  letterSpacing: '0.04em',
                  color: 'rgba(26, 20, 16, 0.65)',
                  maxWidth: '520px',
                  lineHeight: 1.4,
                }}
              >
                LOVE God. LOVE People. IMPACT the World.
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: '20px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: GILT,
                }}
              >
                gbcdayton.org
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
