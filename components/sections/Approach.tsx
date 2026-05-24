/*
 * Scene 1 — Approach
 *
 * The visitor stands in the parking lot. Building ahead. Dawn sky.
 * Hero text sits in the upper-left margin of the viewport; service times
 * cling to the lower-right like signage.
 *
 * Transparent background — the BuildingWorld Canvas behind shows the
 * dawn sky + church silhouette.
 */
import { Button } from '@/components/ui/Button';
import { CHURCH_INFO, SERVICE_TIMES } from '@/lib/utils';

export function Approach() {
  return (
    <section
      data-scene="approach"
      aria-label="Approaching Grace Bible Church"
      className="
        relative min-h-screen
        px-[var(--gutter)]
        pt-[15vh] pb-[15vh]
        flex flex-col justify-between
      "
    >
      {/* Hero — top-left */}
      <div className="max-w-[var(--page-max)] mx-auto w-full">
        <p className="caption text-ink/55 mb-6">{CHURCH_INFO.cityState}</p>
        <h1 className="display text-display-2xl text-ink leading-[0.95]">
          Grace Bible<br />Church
        </h1>
      </div>

      {/* Service times + CTA — bottom-right, anchored like signage */}
      <div className="max-w-[var(--page-max)] mx-auto w-full flex justify-end">
        <aside className="space-y-4 max-w-xs text-right md:text-left">
          <p className="caption text-ink/55">{SERVICE_TIMES.day} mornings</p>
          <div className="space-y-2 text-ink/85 text-body-lg leading-snug">
            <p>
              <span className="text-ink font-medium">{SERVICE_TIMES.sundaySchoolTime}</span>
              <br />
              <span className="text-sm text-ink/65">{SERVICE_TIMES.sundaySchoolLabel}</span>
            </p>
            <p>
              <span className="text-ink font-medium">{SERVICE_TIMES.worshipTime}</span>
              <br />
              <span className="text-sm text-ink/65">{SERVICE_TIMES.worshipLabel}</span>
            </p>
          </div>
          <div className="pt-2">
            <Button href="/visit" variant="gilt">
              Plan a Sunday visit
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
