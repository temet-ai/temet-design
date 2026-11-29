import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button, Callout, DialogBody, DialogFooter, Radio, TextArea } from "@blueprintjs/core";
import { SendMessage } from "@blueprintjs/icons";
import { Dialog } from "../blueprint-wrapped";
import { change } from "../motion/motion";
import { stay, useStayOne } from "../motion/react";
import { InputGroup } from "./InputGroup";
import { PropertyList } from "./PropertyList";
import { StatusTag } from "./StatusTag";
import { Tag } from "./Tag";

/** A session the item can go to. */
export interface SendSession {
  /** The session's id, passed back to onSend. */
  id: string;
  /** Its name, such as author-71 or a person's own session's name. */
  name: string;
  /** Muted text after the name, such as "author · clacks#212 · opus". */
  detail?: string;
  /** The heading it is listed under, such as "On clacks#212", "Running" or "Yours". Sessions are listed in the order given, a heading where it changes. */
  group: string;
}

/** Where the person sends the item: a running session, or a new one started in a folder. */
export type SendTarget = { session: string } | { folder: string };

export interface SendToSessionProps {
  /** Whether the dialog is open. */
  isOpen: boolean;
  /** What is sent, in a few words, such as "Decision 2 on clacks#212". It titles the dialog. */
  item: string;
  /** The item's own text, such as the decision's question or the check's done-when. */
  preview?: ReactNode;
  /** What goes with it, such as the issue, its plan and its decisions, each as a tag. */
  context?: string[];
  /** The sessions that run now, in order. With none, only New session is offered. */
  sessions: SendSession[];
  /** The folder New session starts in, to change. */
  defaultFolder?: string;
  /** Where the send stands: being sent, sent, or failed. */
  state?: "sending" | "sent" | "failed";
  /** The session it went to, shown once sent. */
  sentTo?: string;
  /** Why it failed, such as the daemon's reply; the choice and the note are kept, so Send sends again. */
  error?: ReactNode;
  /** Sends the item, with the note the person typed (empty for none). */
  onSend: (to: SendTarget, note: string) => void;
  /** Closes the dialog: its close button, Escape, Cancel or Close. */
  onClose: () => void;
  /** Called once the dialog has closed, to put the focus back on the button that opened it. */
  onClosed?: () => void;
}

const NEW = "\u0000new";

/**
 * Sends an item on the screen (an issue, a decision, a review point, a plan check, a problem) with
 * its full context to a session: one that runs, picked by name, role and issue, or a new one started
 * in a folder, with an optional note from the person. Sending shows on the Send button; once sent
 * the dialog says where it went and offers Close; a failed send says why above the buttons and
 * keeps the choice and the note. It closes with its close button, Escape or Cancel, and its buttons
 * sit side by side. Open it from SendButton or an item's menu. Once sent, the body changes in
 * place to where it went and the dialog's height eases to it (motion.ts change); the failure note
 * opens and closes above the buttons (collapse).
 */
export function SendToSession({ isOpen, item, preview, context, sessions, defaultFolder = "", state, sentTo, error, onSend, onClose, onClosed }: SendToSessionProps) {
  const [to, setTo] = useState<string | null>(null);
  const [folder, setFolder] = useState(defaultFolder);
  const [note, setNote] = useState("");
  // Each opening starts afresh: the first running session chosen, or New session when none runs.
  useEffect(() => {
    if (!isOpen) return;
    setTo(sessions[0]?.id ?? NEW);
    setFolder(defaultFolder);
    setNote("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, item]);

  // Sent, the form stays until the change puts the result in its place.
  const sentNow = state === "sent";
  const [sent, setSent] = useState(sentNow);
  const body = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (sent === sentNow) return;
    const el = body.current;
    if (!isOpen || !el || !sentNow) return setSent(sentNow);
    const dialog = el.closest<HTMLElement>(".bp6-dialog");
    const footer = dialog?.querySelector(".bp6-dialog-footer");
    change(el, () => flushSync(() => setSent(true)), () => [...el.children, ...(footer ? [footer] : [])], { frame: dialog ?? undefined });
  }, [sentNow, isOpen, sent]);
  const pending = state === "sending" || (sentNow && !sent);
  // The Send button is busy while it sends, so the focus has nowhere to stay: once sent it goes to
  // Close, and after a failure back to Send.
  const sendButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (state === "failed") sendButton.current?.focus();
  }, [state]);
  const ready = to != null && (to !== NEW || folder.trim() !== "");
  const send = () => ready && onSend(to === NEW ? { folder: folder.trim() } : { session: to! }, note.trim());
  const failure = useStayOne(state === "failed" && error != null ? error : null, stay.collapse());

  const choices = (
    <div role="radiogroup" aria-label="Send to" className="tm-send-to">
      {sessions.map((s, n) => (
        <Fragment key={s.id}>
          {s.group !== sessions[n - 1]?.group && <div className="tm-send-group">{s.group}</div>}
          <Radio
            name="tm-send-to"
            value={s.id}
            checked={to === s.id}
            disabled={pending}
            onChange={() => setTo(s.id)}
            labelElement={
              <span className="tm-send-option">
                <span className="tm-mono">{s.name}</span>
                {s.detail && <span className="tm-send-detail">{s.detail}</span>}
              </span>
            }
          />
        </Fragment>
      ))}
      <Radio className={sessions.length ? "tm-send-new" : undefined} name="tm-send-to" value={NEW} checked={to === NEW} disabled={pending} onChange={() => setTo(NEW)} label="New session" />
      {to === NEW && (
        <InputGroup className="tm-send-folder" aria-label="Folder for the new session" fill value={folder} disabled={pending} onChange={(e) => setFolder(e.target.value)} />
      )}
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      onClosed={onClosed}
      // The focus starts on the chosen session, so the arrow keys move the choice at once.
      onOpened={(el) => el.querySelector<HTMLElement>(".tm-send-to input:checked")?.focus()}
      title={`Send ${item}`}
      icon={<SendMessage />}
      className="tm-send"
    >
      <DialogBody>
        <div ref={body}>
          <PropertyList
            items={[
              ...(preview != null ? [{ label: "Item", value: <div className="tm-send-preview">{preview}</div> }] : []),
              ...(context?.length ? [{ label: "With", value: context.map((c) => <Tag key={c} minimal multiline>{c}</Tag>) }] : []),
              ...(sent
                ? [{ label: "Sent to", value: <StatusTag status="passed">{sentTo ?? "the session"}</StatusTag> }]
                : [
                    { label: "To", value: choices },
                    {
                      label: <label htmlFor="tm-send-note">Note</label>,
                      value: <TextArea id="tm-send-note" fill autoResize value={note} disabled={pending} placeholder="Optional" onChange={(e) => setNote(e.target.value)} />,
                    },
                  ]),
            ]}
          />
          {failure && (
            <div ref={failure.ref} className="tm-send-error">
              <Callout intent="danger" compact title="Not sent">
                {failure.item}
              </Callout>
            </div>
          )}
        </div>
      </DialogBody>
      <DialogFooter
        actions={
          sent ? (
            <Button intent="primary" text="Close" ref={(el) => el?.focus()} onClick={onClose} />
          ) : (
            <>
              <Button text="Cancel" disabled={pending} onClick={onClose} />
              <Button ref={sendButton} intent="primary" icon={<SendMessage />} text="Send" disabled={!ready} loading={pending} onClick={send} />
            </>
          )
        }
      />
    </Dialog>
  );
}
