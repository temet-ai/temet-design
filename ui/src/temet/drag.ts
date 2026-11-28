// The data types temet's parts drag between each other, kept out of .tsx files: Storybook's docgen
// plugin would take an exported object in a .tsx file for a component.

/** An agent dragged from GroupList onto an IssueCard: the data is the agent's id. */
export const AGENT_DRAG = "application/x-temet-agent";
/** An issue dragged from one stage of a StageBoard to another: the data is the issue's key. */
export const ISSUE_DRAG = "application/x-temet-issue";
