import { useEffect, useId, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";
import { Button, Callout, Radio, RadioGroup, TextArea } from "@blueprintjs/core";
import { WarningSign } from "@blueprintjs/icons";
import { grow } from "../motion/motion";
import { AttentionButton } from "./Attention";
import { ListRow } from "./ListRow";
import { PropertyList } from "./PropertyList";
import { SendButton } from "./SendButton";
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
  /** The question the agent answered, in a line. When given it is the row's title, and `took` and the other options show under it, since an option such as "8" means nothing without its question. */
  question?: string;
  /** What was decided: the option taken. Without `question` it is the row's title, so give it as a sentence. */
  took: string;
  /** Who decided: role and runtime, such as "arbiter · Claude". */
  by: string;
  /** The issue's key, such as radar#51. Leave it out inside that issue's own pane. */
  issue?: string;
  /** When it was decided, such as 10:41. */
  at?: string;
  /** How costly it is to undo. Medium and high show as a neutral tag with an icon and words ("Medium undo cost"); low, the cost of most decisions, is left unsaid. */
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
  /** The option the person switched to, once overturned. Shown as "Switched to". */
  overturnedTo?: string;
  /** Why the person overturned it. Shown as "Reason". */
  overturnReason?: string;
}

export interface DecisionRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children">, Decision {
  /** Called once the person has chosen an option, given a reason and pressed Overturn, with the row's element and the choice. The row stays as it is until the app sets `overturned` or closes it with motion.collapse. Without it, or without `options`, there is no button. */
  onOverturn?: (row: HTMLElement, choice: OverturnChoice) => void;
  /** Opens the row's overturn confirm at first, with these filled in, such as a draft the app kept. */
  defaultDraft?: Partial<OverturnChoice>;
  /** Set while the app sends the overturn: the confirm stays open with its controls disabled and the Overturn button busy. */
  pending?: boolean;
  /** Why the last send failed, such as the daemon's reply. Shown in the confirm above its buttons, with the option and reason kept, so Overturn sends again. */
  error?: ReactNode;
  /** Pads the sides to line up with a padded panel's content. */
  inset?: boolean;
  /** Sends the decision with its context to a session: a SendButton beside Overturn. */
  onSend?: () => void;
}

/**
 * One decision an agent made, with the deadline for overturning it and the Overturn button, which
 * shows, with Send, while the pointer is on the row or the focus is in it. With
 * only the decision, it is a short row with the button at the right. With `question`, `weighed` or
 * `why` it lists them, and the deadline and button sit under the list, as in an issue's pane.
 * Overturn opens a confirm in the row, its labels in the same column as Took and Why: the other
 * options as radios (the only one, as text, when there is one), a reason, then Cancel and Overturn
 * side by side, Overturn in the attention colour. Overturn stays disabled
 * until both are given; Escape or Cancel closes the confirm. While the app sends it, set `pending`;
 * if the send fails, set `error` and the confirm keeps what was typed.
 */
export function DecisionRow({
  question, took, by, issue, at, cost, weighed, why, options, overturnBefore, overturned, overturnedTo, overturnReason, onOverturn, defaultDraft, pending, error, onSend, ...rest
}: DecisionRowProps) {
  const detailed = question != null || !!weighed?.length || why != null;
  const can = !overturned && !!onOverturn && !!options?.length;
  // With one other option there is nothing to pick, so it starts chosen.
  const start = (d: Partial<OverturnChoice>) => (d.option == null && options?.length === 1 ? { ...d, option: options[0].id } : d);
  const [draft, setDraft] = useState<Partial<OverturnChoice> | null>(defaultDraft ? start(defaultDraft) : null);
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
      // With one other option it is already chosen, so the reason is next.
      form.current.querySelector<HTMLElement>(options?.length === 1 ? "textarea" : "input")?.focus({ preventScroll: true });
    }
    if (!open && clicked.current === "cancel") trigger.current?.querySelector("button")?.focus();
    clicked.current = null;
  }, [open]);

  // A send the daemon did not take hands the focus back to Overturn, which sends again.
  useEffect(() => {
    if (error != null) form.current?.querySelector<HTMLElement>(".tm-overturn-actions button:last-child")?.focus({ preventScroll: true });
  }, [error]);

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
    <span ref={trigger} className="tm-reveal">
      <Button
        size="small"
        variant="outlined"
        text="Overturn"
        aria-label={`${name}: ${took}`}
        onClick={() => {
          clicked.current = "open";
          setDraft(start({}));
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
        if (e.key === "Escape" && !pending) cancel();
      }}
    >
      <PropertyList
        className="tm-overturn-fields"
        items={[
          {
            label: "Switch to",
            value:
              options?.length === 1 ? (
                options[0].label
              ) : (
                <div role="group" aria-label="Switch to">
                  <RadioGroup
                    disabled={pending}
                    selectedValue={option ?? ""}
                    onChange={(e) => {
                      const next = e.currentTarget.value;
                      setDraft((d) => ({ ...d, option: next }));
                    }}
                  >
                    {options?.map((o) => <Radio key={o.id} value={o.id} label={o.label} />)}
                  </RadioGroup>
                </div>
              ),
          },
          {
            label: <label htmlFor={reasonId}>Reason</label>,
            value: (
              <TextArea
                id={reasonId}
                fill
                autoResize
                disabled={pending}
                value={draft?.reason ?? ""}
                onChange={(e) => {
                  const next = e.currentTarget.value;
                  setDraft((d) => ({ ...d, reason: next }));
                }}
              />
            ),
          },
        ]}
      />
      {error != null && (
        <Callout className="tm-overturn-error" intent="danger" compact title="Not sent">
          {error}
        </Callout>
      )}
      <div className="tm-overturn-actions">
        <Button size="small" variant="minimal" text="Cancel" disabled={pending} onClick={cancel} />
        {option && reason ? (
          <AttentionButton
            size="small"
            text="Overturn"
            loading={pending}
            onClick={(e: MouseEvent<HTMLElement>) => onOverturn?.(e.currentTarget.closest<HTMLElement>(".tm-row")!, { option, reason })}
          />
        ) : (
          // Without the attention colour, which would hide that it is disabled.
          <Button size="small" variant="outlined" text="Overturn" disabled />
        )}
      </div>
    </div>
  ) : null;

  const buttons = (action || onSend) && (
    <span className={["tm-decision-buttons", detailed && !deadline && "tm-decision-buttons-top"].filter(Boolean).join(" ")}>
      {onSend && (
        <span className="tm-reveal">
          <SendButton item="the decision" onClick={onSend} />
        </span>
      )}
      {action}
    </span>
  );

  return (
    <ListRow
      {...rest}
      data-row
      metaFirst
      strong={detailed}
      title={question ?? took}
      meta={
        <>
          {issue && <span className="tm-decision-issue">{issue}</span>}
          <span>{at ? `${by} · ${at}` : by}</span>
          {/* Low is most decisions' cost, so only a costlier one says it. */}
          {cost && cost !== "low" && (
            <Tag minimal icon={<WarningSign />}>
              {cost.charAt(0).toUpperCase() + cost.slice(1)} undo cost
            </Tag>
          )}
          {!detailed && deadline}
          {/* With no deadline of its own to sit beside, a long decision's buttons go at the right of this line. */}
          {detailed && !deadline && buttons}
        </>
      }
      end={!detailed && (action || onSend) && (
        <>
          {onSend && (
            <span className="tm-reveal">
              <SendButton item="the decision" onClick={onSend} />
            </span>
          )}
          {action}
        </>
      )}
    >
      {detailed ? (
        <>
          <PropertyList
            labelWidth={question != null ? "normal" : "narrow"}
            items={[
              ...(question != null ? [{ label: "Took", value: took }] : []),
              ...(weighed?.length
                ? [{ label: "Weighed", value: weighed.map((w) => <Tag minimal multiline key={w}>{w}</Tag>) }]
                : question != null && options?.length
                  ? [{ label: "Others", value: options.map((o) => <Tag minimal multiline key={o.id}>{o.label}</Tag>) }]
                  : []),
              ...(why != null ? [{ label: "Why", value: why }] : []),
              ...(overturned && overturnedTo != null ? [{ label: "Switched to", value: overturnedTo }] : []),
              ...(overturned && overturnReason ? [{ label: "Reason", value: overturnReason }] : []),
            ]}
          />
          {deadline && (
            <div className="tm-decision-act">
              {deadline}
              {buttons}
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
