import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, CreateRecordForm, OptionPicker } from "@yourworkspace/ui";

const meta = { title: "Patterns/Create record", component: CreateRecordForm } satisfies Meta<
  typeof CreateRecordForm
>;
export default meta;
function Example({ fail = false, pending = false }: { fail?: boolean; pending?: boolean }) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("task");
  const [space, setSpace] = useState("production");
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState(false);
  return (
    <div style={{ maxWidth: 560, padding: 16 }}>
      <CreateRecordForm
        label="Create ticket"
        pending={pending}
        error={error}
        onDismissError={() => setError(null)}
        titleField={{ label: "Title", value: title, onChange: setTitle, required: true, maxLength: 500 }}
        selectors={
          <>
            <OptionPicker
              label="Type"
              value={type}
              onChange={setType}
              options={[
                { value: "task", label: "Task", icon: <span>☑</span> },
                { value: "bug", label: "Bug", icon: <span>◆</span> },
              ]}
            />
            <OptionPicker
              label="Space"
              value={space}
              onChange={setSpace}
              options={[
                { value: "production", label: "Production" },
                { value: "design", label: "Design and research" },
              ]}
            />
          </>
        }
        onSubmit={(event) => {
          event.preventDefault();
          if (fail && !error) setError("Could not create ticket. Your draft is preserved. Try again.");
          else {
            setError(null);
            setCreated(true);
          }
        }}
        actions={
          <>
            <Button
              variant="secondary"
              disabled={pending}
              onClick={() => {
                setTitle("");
                setError(null);
                setCreated(false);
              }}
            >
              Cancel
            </Button>
            <Button type="submit" loading={pending} disabled={!title.trim()}>
              {error ? "Retry" : "Create ticket"}
            </Button>
          </>
        }
      />
      {created ? <p role="status">Ticket created: {title}</p> : null}
    </div>
  );
}
export const Default: StoryObj = { render: () => <Example /> };
export const RetryPreservesDraft: StoryObj = { render: () => <Example fail /> };
export const Pending: StoryObj = { render: () => <Example pending /> };
