import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { TRUTH } from '@/content/truth'
import { OG_SIZE } from './og-size'

export { OG_SIZE }

const WHITE = '#F2F0EA'
const INK = '#111111'
const GREY = '#5C5C57'
const RULE = '#D6D3C9'
const RED = '#E30613'
const MARGIN = 64

const font = (file: string) => readFile(join(process.cwd(), 'app/fonts', file))

export type Card =
  /** The site card: the name, margin to margin, and one line. */
  | { kind: 'site'; line: string }
  /** A project or a note: its title, and one number or a date beneath it. */
  | { kind: 'page'; section: string; title: string; value?: string; label: string }

const display = (size: number) => ({
  fontFamily: 'Archivo Display',
  fontSize: size,
  lineHeight: 0.9,
  letterSpacing: -0.03 * size,
})

function Dot() {
  return <span style={{ color: RED }}>.</span>
}

/** Sets a title as large as its length allows, on at most three lines. */
const titleSize = (title: string) =>
  title.length <= 12 ? 200 : title.length <= 22 ? 132 : title.length <= 44 ? 96 : 76

export async function card(spec: Card) {
  const [displayFont, textFont] = await Promise.all([font('archivo-display.ttf'), font('archivo-text.ttf')])
  const inner = OG_SIZE.width - 2 * MARGIN
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: MARGIN,
          background: WHITE,
          color: INK,
          fontFamily: 'Archivo',
        }}
      >
        {spec.kind === 'site' ? (
          <div style={{ display: 'flex', ...display(inner / 4.442), marginLeft: -0.063 * (inner / 4.442) }}>
            {TRUTH.identity.name}
            <Dot />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: GREY }}>
              <span style={{ display: 'flex', color: INK, ...display(34) }}>
                {TRUTH.identity.name}
                <Dot />
              </span>
              <span>{spec.section}</span>
            </div>
            <div
              style={{
                display: 'block',
                marginTop: 56,
                marginLeft: -0.04 * titleSize(spec.title),
                ...display(titleSize(spec.title)),
              }}
            >
              {spec.title}
            </div>
          </div>
        )}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            borderTop: `2px solid ${RULE}`,
            paddingTop: 28,
          }}
        >
          {spec.kind === 'site' ? (
            <span style={{ fontSize: 38, lineHeight: 1.25, maxWidth: 900 }}>{spec.line}</span>
          ) : (
            <>
              {spec.value ? (
                <span style={{ ...display(84), marginRight: 28, marginLeft: -3 }}>{spec.value}</span>
              ) : null}
              <span style={{ fontSize: 30, lineHeight: 1.25, color: GREY, maxWidth: 760 }}>
                {spec.label}
              </span>
            </>
          )}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Archivo Display', data: displayFont, style: 'normal', weight: 600 },
        { name: 'Archivo', data: textFont, style: 'normal', weight: 400 },
      ],
    },
  )
}
