import { Menu, MenuDivider, MenuItem } from "@blueprintjs/core";
import { ArrowRight, Cross, Edit, Maximize, Person, Play, SendMessage, Stop } from "@blueprintjs/icons";
import { STAGE_NAMES, STAGES, type StageName } from "./stages";

/** An agent in the Assign or Unassign list. */
export interface IssueActionsAgent {
  /** The agent's id, passed back to onAssign or onUnassign. */
  id: string;
  /** The agent as the list names it, such as author-71. */
  label: string;
  /** Muted text at the right, such as the issue it is on now or "free". */
  detail?: string;
}

export interface IssueActionsProps {
  /** The issue's stage now; Move to leaves it out. */
  stage: StageName;
  /** Opens the issue in the pane. Left out, there is no Open item. */
  onOpen?: () => void;
  /** Opens the issue's title and plan for editing, as RefineDialog. */
  onRefine?: () => void;
  /** Sends the issue with its context to a session, as SendToSession. */
  onSend?: () => void;
  /** Lets agents start on the issue again after a person stopped one (`temet-work start ISSUE`). Give it only while the issue has a stopped agent. */
  onStartAgain?: () => void;
  /** Moves the issue to another stage. */
  onMove?: (stage: StageName) => void;
  /** The stages Move to offers. Defaults to every stage but the current one and done. */
  moveTo?: StageName[];
  /** The agents that can be put on the issue. */
  assignable?: IssueActionsAgent[];
  /** Puts an agent on the issue. */
  onAssign?: (id: string) => void;
  /** The agents on the issue now. */
  assigned?: IssueActionsAgent[];
  /** Takes an agent off the issue. */
  onUnassign?: (id: string) => void;
  /** Stops an agent on the issue (`temet-work stop AGENT`), from a list of the agents in `assigned`. Nothing starts on the issue again until Start again. */
  onStop?: (id: string) => void;
}

/** A submenu that would open past the screen's edge moves along it until all of it shows, over the menu if need be. */
const SUBMENU = { modifiers: { preventOverflow: { enabled: true, options: { altAxis: true, padding: 8, rootBoundary: "viewport" as const } } } };

/**
 * What a person can do to an issue, as one menu: Open, Refine, Send to session, Start again, Move to
 * a stage, Assign an agent, Unassign one and Stop one. The same menu sits behind an IssueCard's actions button and an IssuePane's, so
 * every drag on the board also has a way by menu and keyboard. An item shows only when its handler
 * is given; Assign and Unassign show only with agents to list.
 */
export function IssueActions({ stage, onOpen, onRefine, onSend, onStartAgain, onMove, moveTo, assignable, onAssign, assigned, onUnassign, onStop }: IssueActionsProps) {
  const stages = moveTo ?? STAGE_NAMES.filter((s) => s !== stage && s !== "done");
  const canAssign = !!onAssign && !!assignable?.length;
  const canUnassign = !!onUnassign && !!assigned?.length;
  const canStop = !!onStop && !!assigned?.length;
  return (
    <Menu>
      {onOpen && <MenuItem icon={<Maximize />} text="Open" onClick={onOpen} />}
      {onRefine && <MenuItem icon={<Edit />} text="Refine" onClick={onRefine} />}
      {onSend && <MenuItem icon={<SendMessage />} text="Send to session" onClick={onSend} />}
      {onStartAgain && <MenuItem icon={<Play />} text="Start again" onClick={onStartAgain} />}
      {(onOpen || onRefine || onSend || onStartAgain) && (onMove || canAssign || canUnassign || canStop) && <MenuDivider />}
      {onMove && (
        <MenuItem icon={<ArrowRight />} text="Move to" popoverProps={SUBMENU}>
          {stages.map((s) => {
            const Icon = STAGES[s];
            return <MenuItem key={s} icon={<Icon />} text={s} onClick={() => onMove(s)} />;
          })}
        </MenuItem>
      )}
      {canAssign && (
        <MenuItem icon={<Person />} text="Assign" popoverProps={SUBMENU}>
          {assignable!.map((a) => (
            <MenuItem key={a.id} multiline textClassName="tm-menu-name" text={a.label} label={a.detail} onClick={() => onAssign!(a.id)} />
          ))}
        </MenuItem>
      )}
      {canUnassign && (
        <MenuItem icon={<Cross />} text="Unassign" popoverProps={SUBMENU}>
          {assigned!.map((a) => (
            <MenuItem key={a.id} multiline textClassName="tm-menu-name" text={a.label} label={a.detail} onClick={() => onUnassign!(a.id)} />
          ))}
        </MenuItem>
      )}
      {canStop && (
        <MenuItem icon={<Stop />} text="Stop" popoverProps={SUBMENU}>
          {assigned!.map((a) => (
            <MenuItem key={a.id} multiline textClassName="tm-menu-name" text={a.label} label={a.detail} onClick={() => onStop!(a.id)} />
          ))}
        </MenuItem>
      )}
    </Menu>
  );
}
