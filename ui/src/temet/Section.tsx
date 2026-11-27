import type { HTMLAttributes } from "react";
import { Section as BpSection, type SectionProps as BpSectionProps } from "@blueprintjs/core";

export interface SectionProps extends Omit<BpSectionProps, "collapsible" | "collapseProps" | "titleRenderer"> {
  /** The title's heading level, to fit the page's outline. It looks the same at every level. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}

const titles = {
  2: (p: HTMLAttributes<HTMLElement>) => <h2 {...p} className={`${p.className} bp6-heading tm-section-title`} />,
  3: (p: HTMLAttributes<HTMLElement>) => <h3 {...p} className={`${p.className} bp6-heading tm-section-title`} />,
  4: (p: HTMLAttributes<HTMLElement>) => <h4 {...p} className={`${p.className} bp6-heading tm-section-title`} />,
  5: (p: HTMLAttributes<HTMLElement>) => <h5 {...p} className={`${p.className} bp6-heading tm-section-title`} />,
  6: (p: HTMLAttributes<HTMLElement>) => <h6 {...p} className={`${p.className} bp6-heading tm-section-title`} />,
};

/**
 * Blueprint's Section without `collapsible`, whose control is a chevron. For a part that opens
 * and closes use Disclosure. In temet's apps a Section sits in a CutPanel, which draws its border.
 * Set `headingLevel` so the title fits the page's heading outline.
 */
export function Section({ headingLevel = 6, ...props }: SectionProps) {
  const { collapsible: _c, collapseProps: _p, ...rest } = props as BpSectionProps;
  return <BpSection {...rest} titleRenderer={titles[headingLevel]} />;
}
