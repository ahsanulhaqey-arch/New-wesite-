// Page 4: Checklist. The tasks are in content/tasks.ts.
import type { Metadata } from "next";
import TaskList from "./TaskList";

export const metadata: Metadata = { title: "Checklist" };

export default function ChecklistPage() {
  return (
    <>
      <h1>Checklist</h1>
      <p className="intro">
        Eight suggested tasks for the transition. Your ticks are saved in this
        browser only and are not sent anywhere.
      </p>
      <TaskList />
    </>
  );
}
