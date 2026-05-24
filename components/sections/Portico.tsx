/*
 * Scene 2 — Portico
 *
 * Camera walks toward the white columned entrance. Doors open as the
 * visitor scrolls. Text: "You are welcome here" — verbatim from the
 * sign outside the actual building.
 *
 * Transparent background — portico geometry + opening doors live in the Canvas.
 */
export function Portico() {
  return (
    <section
      data-scene="portico"
      aria-label="You are welcome here"
      className="
        relative min-h-screen flex items-end
        px-[var(--gutter)]
        py-[15vh]
      "
    >
      {/* Soft bone field at the bottom so the headline reads against any
          Canvas color underneath */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[40vh] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, var(--bone) 100%)',
        }}
      />

      <div className="relative max-w-[var(--page-max)] mx-auto w-full">
        <h2 className="display text-display-2xl text-ink leading-[0.95] max-w-3xl">
          You are<br />welcome here.
        </h2>
        <p className="mt-8 text-body-lg text-ink/75 max-w-xl leading-relaxed">
          Whether you came for the music, the coffee in the lobby, the question
          you haven&rsquo;t been able to shake, or because someone you trust said
          come — you don&rsquo;t have to know what to do with any of that. Walk in.
          Sit anywhere.
        </p>
      </div>
    </section>
  );
}
