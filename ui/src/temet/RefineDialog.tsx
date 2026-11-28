import { useEffect, useState } from "react";
import { Button, DialogBody, DialogFooter, FormGroup, TextArea } from "@blueprintjs/core";
import { Add, Edit, Trash } from "@blueprintjs/icons";
import { Dialog } from "../blueprint-wrapped";
import { InputGroup } from "./InputGroup";

/** One check of the plan as the person edits it. */
export interface RefineCheck {
  /** What has to be true for the work to be done. */
  doneWhen: string;
  /** The command or action that shows it. */
  provenBy: string;
}

export interface RefineDialogProps {
  /** Whether the dialog is open. */
  isOpen: boolean;
  /** The issue's key, in the dialog's title. */
  issueKey: string;
  /** The issue's title, to edit. */
  title: string;
  /** The plan's checks, to edit. Empty for an issue with no plan yet. */
  checks: RefineCheck[];
  /** Closes the dialog without saving: its close button, Escape and Cancel. */
  onClose: () => void;
  /** Saves the title and the checks with a done-when; `send` is true for "Save and send to refiner". */
  onSave: (title: string, checks: RefineCheck[], send: boolean) => void;
  /** Called once the dialog has closed. Put the focus back on the button that opened it there, since a menu item that opened it is gone. */
  onClosed?: () => void;
}

/**
 * An issue's title and the checks of its plan, for the person to edit: each check is what has to be
 * true and the command that proves it, and checks are added and deleted in place. Save keeps the
 * edit; Save and send to refiner also hands the issue to a refiner, which writes the plan from it.
 * The dialog closes with its close button, Escape or Cancel, and its buttons sit side by side.
 */
export function RefineDialog({ isOpen, issueKey, title, checks, onClose, onSave, onClosed }: RefineDialogProps) {
  const [draftTitle, setTitle] = useState(title);
  const [draft, setDraft] = useState(checks);
  // The fields size to their text; once the code face has loaded they are sized again, so a
  // command is not cut to the height it had in the fallback face.
  const [fonts, setFonts] = useState(false);
  useEffect(() => {
    let live = true;
    void document.fonts.ready.then(() => live && setFonts(true));
    return () => {
      live = false;
    };
  }, []);
  // A new issue, or the same one opened again, starts from what it has now.
  useEffect(() => {
    if (!isOpen) return;
    setTitle(title);
    setDraft(checks);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, issueKey]);
  const set = (n: number, part: Partial<RefineCheck>) => setDraft((c) => c.map((x, i) => (i === n ? { ...x, ...part } : x)));
  const save = (send: boolean) => onSave(draftTitle.trim(), draft.filter((c) => c.doneWhen.trim()), send);
  return (
    <Dialog isOpen={isOpen} onClose={onClose} onClosed={onClosed} title={`Refine ${issueKey}`} icon={<Edit />} className="tm-refine">
      <DialogBody>
        <FormGroup label="Title" labelFor="tm-refine-title">
          <InputGroup id="tm-refine-title" fill value={draftTitle} onChange={(e) => setTitle(e.target.value)} />
        </FormGroup>
        <div className="tm-refine-checks" role="group" aria-label="Checks">
          <div className="tm-refine-head" aria-hidden>
            <span>Done when</span>
            <span>Proven by</span>
          </div>
          {draft.map((c, n) => (
            <div key={`${n}:${fonts}`} className="tm-refine-row">
              <TextArea aria-label={`Check ${n + 1}: done when`} fill autoResize value={c.doneWhen} onChange={(e) => set(n, { doneWhen: e.target.value })} />
              <TextArea className="tm-mono" aria-label={`Check ${n + 1}: proven by`} fill autoResize value={c.provenBy} onChange={(e) => set(n, { provenBy: e.target.value })} />
              <Button variant="minimal" icon={<Trash />} aria-label={`Delete check ${n + 1}`} onClick={() => setDraft((x) => x.filter((_, i) => i !== n))} />
            </div>
          ))}
          {draft.length === 0 && <div className="tm-refine-none">No checks yet</div>}
          <Button variant="minimal" icon={<Add />} text="Add check" onClick={() => setDraft((c) => [...c, { doneWhen: "", provenBy: "" }])} />
        </div>
      </DialogBody>
      <DialogFooter
        actions={
          <>
            <Button text="Cancel" onClick={onClose} />
            <Button text="Save" disabled={!draftTitle.trim()} onClick={() => save(false)} />
            <Button intent="primary" text="Save and send to refiner" disabled={!draftTitle.trim()} onClick={() => save(true)} />
          </>
        }
      />
    </Dialog>
  );
}
