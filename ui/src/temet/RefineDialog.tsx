import { Fragment, useEffect, useRef, useState } from "react";
import { Button, DialogBody, DialogFooter, FormGroup, TextArea } from "@blueprintjs/core";
import { Add, Edit, Trash } from "@blueprintjs/icons";
import { Dialog } from "../blueprint-wrapped";
import { stay, useStay } from "../motion/react";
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

type DraftCheck = RefineCheck & { id: number };

/** The checks being edited, each opening in when added and collapsing when deleted. */
function Checks({ draft, fonts, set, remove }: { draft: DraftCheck[]; fonts: boolean; set: (id: number, part: Partial<RefineCheck>) => void; remove: (id: number) => void }) {
  const rows = useStay(draft, (c) => String(c.id), stay.collapse());
  let n = 0;
  return rows.map(({ key, item: c, leaving, ref }) => {
    const label = leaving ? "" : `Check ${++n}`;
    return (
      <div key={key} ref={ref} className="tm-refine-row" inert={leaving || undefined}>
        {/* Sized again once the code face has loaded. */}
        <Fragment key={String(fonts)}>
          <TextArea aria-label={`${label}: done when`} fill autoResize value={c.doneWhen} onChange={(e) => set(c.id, { doneWhen: e.target.value })} />
          <TextArea className="tm-mono" aria-label={`${label}: proven by`} fill autoResize value={c.provenBy} onChange={(e) => set(c.id, { provenBy: e.target.value })} />
          <Button variant="minimal" icon={<Trash />} aria-label={`Delete ${label.toLowerCase()}`} onClick={() => remove(c.id)} />
        </Fragment>
      </div>
    );
  });
}

/**
 * An issue's title and the checks of its plan, for the person to edit: each check is what has to be
 * true and the command that proves it, and checks are added and deleted in place. Save keeps the
 * edit; Save and send to refiner also hands the issue to a refiner, which writes the plan from it.
 * The dialog closes with its close button, Escape or Cancel, and its buttons sit side by side.
 * A check added opens in and one deleted collapses, the checks below moving with it (motion.ts
 * collapse).
 */
export function RefineDialog({ isOpen, issueKey, title, checks, onClose, onSave, onClosed }: RefineDialogProps) {
  // Each check carries an id while it is edited, so a deleted one is the one that leaves. A new
  // opening starts a new list (`round`), which shows at once.
  const ids = useRef(0);
  const withIds = (cs: RefineCheck[]) => cs.map((c) => ({ ...c, id: ids.current++ }));
  const [draftTitle, setTitle] = useState(title);
  const [draft, setDraft] = useState(() => withIds(checks));
  const [round, setRound] = useState(0);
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
    setDraft(withIds(checks));
    setRound((r) => r + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, issueKey]);
  const set = (id: number, part: Partial<RefineCheck>) => setDraft((c) => c.map((x) => (x.id === id ? { ...x, ...part } : x)));
  const save = (send: boolean) =>
    onSave(
      draftTitle.trim(),
      draft.filter((c) => c.doneWhen.trim()).map(({ doneWhen, provenBy }) => ({ doneWhen, provenBy })),
      send,
    );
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
          <Checks key={round} draft={draft} fonts={fonts} set={set} remove={(id) => setDraft((x) => x.filter((c) => c.id !== id))} />
          {draft.length === 0 && <div className="tm-refine-none">No checks yet</div>}
          <Button variant="minimal" icon={<Add />} text="Add check" onClick={() => setDraft((c) => [...c, ...withIds([{ doneWhen: "", provenBy: "" }])])} />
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
