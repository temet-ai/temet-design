import { useEffect, useId, useRef, useState, type HTMLAttributes, type MouseEvent } from "react";
import { Button, FormGroup, Radio, RadioGroup, TextArea } from "@blueprintjs/core";
import { InfoSign, WarningSign } from "@blueprintjs/icons";
import { grow } from "../motion/motion";
import { AttentionButton } from "./Attention";
import { ListRow } from "./ListRow";
import { PropertyList } from "./PropertyList";
import { Tag } from "./Tag";

/** How costly a decision is to undo. */
export type UndoCost = "high" | "medium" | "low";

/** Another way a decision could have gone, which the person can switch it to. */
export interface DecisionOption {
  /** What the app gets back when this option is chosen. */
  id: string;
  /** The option in words. */
  label: string;
}

/** What the person gives to overturn a decision. */
export interface OverturnChoice {
  /** The id of the option to switch to. */
  option: string;
  /** Why, without leading or trailing spaces. */
  reason: string;
}

/** A decision an agent has already made and acted on. */
export interface Decision {
  /** What was decided, in one sentence. */
  took: string;
  /** Who decided: role and runtime, such as "arbiter · Claude". */
  by: string;
  /** The issue's key, such as radar#51. Leave it out inside that issue's own pane. */
  issue?: string;
  /** When it was decided, such as 10:41. */
  at?: string;
  /** How costly it is to undo, shown as a tag with an icon and words. */
  cost?: UndoCost;
  /** The options that were weighed. */
  weighed?: string[];
  /** Why this one was taken. */
  why?: string;
  /** The other options, without the one taken. With none, the decision cannot be overturned. */
  options?: DecisionOption[];
  /** The point after which it can no longer be overturned, such as "round 2 closes". */
  overturnBefore?: string;
  /** Set once the decision is overturned, such as "Overturned just now". It replaces the action. */
  overturned?: string;
}

export interface DecisionRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children">, Decision {
  /** Called once the person has chosen an option, given a reason and pressed Overturn, with the row's element and the choice. The row stays as it is until the app sets `overturned` or closes it with motion.collapse. Without it, or without `options`, there is no button. */
  onOverturn?: (row: HTMLElement, choice: OverturnChoice) => void;
  /** Opens the row's overturn confirm at first, with these filled in, such as a draft the app kept. */
  defaultDraft?: Partial<OverturnChoice>;
  /** Pads the sides to line up with a padded panel's content. */
  inset?: boolean;
}

/**
 * One decision an agent made, with the deadline for overturning it and the Overturn button. With
 * only the decision, it is a short row with the button at the right, as in NeedsYou. With
 * `weighed` or `why` it also lists them, and the deadline and button sit under the list, as in an
 * issue's pane. Overturn opens a confirm in the row: the other options as radios and a reason,
 * with its own Overturn button disabled until both are given.
 */
export function DecisionRow({ took, by, issue, at, cost, weighed, why, options, overturnBefore, overturned, onOverturn, defaultDraft, ...rest }: DecisionRowProps) {
  const detailed = !!weighed?.length || why != null;
  const can = !overturned && !!onOverturn && !!options?.length;
  const [draft, setDraft] = useState<Partial<OverturnChoice> | null>(defaultDraft ?? null);
  const open = can && draft != null;
  const reasonId = useId();
  const form = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLSpanElement>(null);
  // Set by a click, so a confirm that is open from the start neither moves nor takes the focus.
  const clicked = useRef<"open" | "cancel" | null>(null);

  useEffect(() => {
    if (open && clicked.current === "open" && form.current) {
      form.current.style.height = "0px";
      grow(form.current, true);
      form.current.querySelector("input")?.focus({ preventScroll: true });
    }
    if (!open && clicked.current === "cancel") trigger.current?.querySelector("button")?.focus();
    clicked.current = null;
  }, [open]);

  const cancel = () => {
    const close = () => {
      clicked.current = "cancel";
      setDraft(null);
    };
    if (form.current) window.setTimeout(close, grow(form.current, false));
    else close();
  };

  const option = options?.find((o) => o.id === draft?.option)?.id;
  const reason = draft?.reason?.trim();
  const name = `Overturn the decision by ${by}${issue ? ` on ${issue}` : ""}`;
  const deadline = !overturned && overturnBefore ? <span className="tm-decision-deadline">Overturn before {overturnBefore}</span> : null;
  const action = overturned ? (
    <span className="tm-decision-done">{overturned}</span>
  ) : can && !open ? (
    <span ref={trigger}>
      <AttentionButton
        size="small"
        text="Overturn"
        aria-label={`${name}: ${took}`}
        onClick={() => {
          clicked.current = "open";
          setDraft({});
        }}
      />
    </span>
  ) : null;
  const confirm = open ? (
    <div
      ref={form}
      className="tm-overturn"
      role="group"
      aria-label={name}
      onKeyDown={(e) => {
        if (e.key === "Escape") cancel();
      }}
    >
      <RadioGroup
        label="Switch to"
        selectedValue={option ?? ""}
        onChange={(e) => {
          const next = e.currentTarget.value;
          setDraft((d) => ({ ...d, option: next }));
        }}
      >
        {options?.map((o) => <Radio key={o.id} value={o.id} label={o.label} />)}
      </RadioGroup>
      <FormGroup label="Reason" labelFor={reasonId}>
        <TextArea
          id={reasonId}
          fill
          autoResize
          value={draft?.reason ?? ""}
          onChange={(e) => {
            const next = e.currentTarget.value;
            setDraft((d) => ({ ...d, reason: next }));
          }}
        />
      </FormGroup>
      <div className="tm-overturn-actions">
        <Button size="small" variant="minimal" text="Cancel" onClick={cancel} />
        {option && reason ? (
          <AttentionButton
            size="small"
            text="Overturn"
            onClick={(e: MouseEvent<HTMLElement>) => onOverturn?.(e.currentTarget.closest<HTMLElement>(".tm-row")!, { option, reason })}
          />
        ) : (
          // Without the attention colour, which would hide that it is disabled.
          <Button size="small" variant="outlined" text="Overturn" disabled />
        )}
      </div>
    </div>
  ) : null;

  return (
    <ListRow
      {...rest}
      data-row
      metaFirst
      strong={detailed}
      title={took}
      meta={
        <>
          {issue && <span className="tm-decision-issue">{issue}</span>}
          <span>{at ? `${by} · ${at}` : by}</span>
          {cost && (
            <Tag minimal intent={cost === "low" ? "none" : "warning"} icon={cost === "low" ? <InfoSign /> : <WarningSign />}>
              {cost} to undo
            </Tag>
          )}
          {!detailed && deadline}
        </>
      }
      end={!detailed && action}
    >
      {detailed ? (
        <>
          <PropertyList
            labelWidth="narrow"
            items={[
              ...(weighed?.length ? [{ label: "Weighed", value: weighed.map((w) => <Tag minimal multiline key={w}>{w}</Tag>) }] : []),
              ...(why != null ? [{ label: "Why", value: why }] : []),
            ]}
          />
          {(deadline || action) && (
            <div className="tm-decision-act">
              {deadline}
              {action}
            </div>
          )}
          {confirm}
        </>
      ) : (
        (confirm ?? undefined)
      )}
    </ListRow>
  );
}
