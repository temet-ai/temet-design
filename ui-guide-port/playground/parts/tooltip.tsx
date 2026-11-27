import { Button, Row, Tooltip } from "../../src";

export function Demo() {
  return (
    <Row gap="s5" style={{ alignItems: "center", minHeight: "calc(var(--s8) * 2)" }}>
      <Tooltip content="Filter sessions"><Button kind="quiet" icon="filter" iconOnly>Filter sessions</Button></Tooltip>
      <Tooltip content="Sort sessions"><Button kind="quiet" icon="sort" iconOnly>Sort sessions</Button></Tooltip>
      <Tooltip content="/Users/temet/work/very/long/path/to/the/project/session-41/log.txt" onlyTruncated>
        <span style={{ display: "inline-block", width: "calc(var(--s8) * 3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>/Users/temet/work/very/long/path/to/the/project/session-41/log.txt</span>
      </Tooltip>
    </Row>
  );
}
