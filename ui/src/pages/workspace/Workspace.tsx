// One workspace with three layouts of the same work: Tiles, Stage board and Docked. The person
// picks a layout in the top bar. The work (issues, agents, plans, the selected issue) lives in
// WorkProvider, so a card moved or an agent assigned in one layout is there in the others; each
// layout keeps its own arrangement. The choice of layout is kept in localStorage under "tw-layout".
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, SegmentedControl } from "@temet-ai/design";
import { Tiles } from "./Tiles";
import { Floor } from "./Floor";
import { Docked } from "./Docked";
import { useWork, WorkProvider } from "./work";

type LayoutName = "tiles" | "board" | "docked";
const KEY = "tw-layout";
const read = (): LayoutName => {
  const v = localStorage.getItem(KEY);
  return v === "tiles" || v === "board" || v === "docked" ? v : "tiles";
};

function Layouts() {
  const w = useWork();
  const [layout, setLayout] = useState<LayoutName>(read);
  const [open, setOpen] = useState<string | null>(null);
  const region = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => localStorage.setItem(KEY, layout), [layout]);

  // A new layout fades in where the old one was.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (region.current) motion.show(region.current);
  }, [layout]);

  const switcher = (
    <SegmentedControl
      size="small"
      value={layout}
      onValueChange={(v) => setLayout(v as LayoutName)}
      options={[
        { label: "Tiles", value: "tiles" },
        { label: "Stage board", value: "board" },
        { label: "Docked", value: "docked" },
      ]}
    />
  );

  return (
    <div ref={region} style={{ height: "100%" }}>
      {layout === "tiles" && <Tiles switcher={switcher} open={open} onOpen={setOpen} />}
      {layout === "board" && <Floor switcher={switcher} />}
      {layout === "docked" && <Docked switcher={switcher} project={open ?? w.issue(w.selected)?.project ?? "radar"} onProject={(id) => setOpen(id)} />}
    </div>
  );
}

/** temet-work's workspace for the area temet, in the layout the person chose. */
export function Workspace() {
  return (
    <WorkProvider>
      <Layouts />
    </WorkProvider>
  );
}
