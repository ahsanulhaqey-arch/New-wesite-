"use client"; // Runs in the browser, because the ticks are kept there.

import { useSyncExternalStore } from "react";
import SourceLine from "@/components/SourceLine";
import { tasks } from "@/content/tasks";

// Ticks are kept in "localStorage", a small store inside the visitor's own
// browser. They are saved as task ids with commas between, e.g. "dates,interim".
const STORAGE_KEY = "ifrs18-checklist";
const CHANGE_EVENT = "checklist-changed";

function readTicks() {
  return window.localStorage.getItem(STORAGE_KEY) ?? "";
}

function saveTicks(ids: string[]) {
  window.localStorage.setItem(STORAGE_KEY, ids.join(","));
  window.dispatchEvent(new Event(CHANGE_EVENT)); // Tells the page to redraw
}

// Redraw when a tick changes here, or in another tab ("storage").
function watchTicks(redraw: () => void) {
  window.addEventListener(CHANGE_EVENT, redraw);
  window.addEventListener("storage", redraw);
  return () => {
    window.removeEventListener(CHANGE_EVENT, redraw);
    window.removeEventListener("storage", redraw);
  };
}

export default function TaskList() {
  // The last argument means "nothing ticked" until the browser has loaded.
  const saved = useSyncExternalStore(watchTicks, readTicks, () => "");
  const savedIds = saved.split(",");
  const doneIds = tasks
    .map((task) => task.id)
    .filter((id) => savedIds.includes(id));

  function toggle(id: string) {
    saveTicks(
      doneIds.includes(id)
        ? doneIds.filter((doneId) => doneId !== id)
        : [...doneIds, id],
    );
  }

  return (
    <>
      <p className="task-count" role="status">
        {doneIds.length} of {tasks.length} tasks done
      </p>

      <ul className="tasks">
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              id={task.id}
              checked={doneIds.includes(task.id)}
              onChange={() => toggle(task.id)}
            />
            <div>
              <label htmlFor={task.id}>{task.title}</label>
              <p>{task.detail}</p>
              <SourceLine references={[task.reference]} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
