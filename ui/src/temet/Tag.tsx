import { Tag as BpTag, type TagProps as BpTagProps } from "@blueprintjs/core";

export interface TagProps extends Omit<BpTagProps, "round"> {}

/**
 * Blueprint's Tag without `round`: temet has no pills. A tag that shows a status is a StatusTag,
 * which always carries an icon and a word. A warning tag is outlined, never filled.
 */
export function Tag(props: TagProps) {
  const { round: _round, ...rest } = props as BpTagProps;
  return <BpTag {...rest} />;
}
