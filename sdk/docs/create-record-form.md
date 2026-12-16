# Shared creation forms

`@yourworkspace/ui` 1.4.0 exports `CreateRecordForm`, `OptionPicker`, `useRecordSubmission`, and their TypeScript interfaces. Import `@yourworkspace/ui/styles.css` once in the application entry point.

`CreateRecordForm` is a controlled, labelled form with an optional `titleField`, responsive `selectors`, an `intro`, domain-specific `children`, and `actions`. It forwards its form ref and standard form attributes. Set `pending` during submission: the fieldset disables native fields and the shared picker closes its list and disables interaction. Submit and cancel actions belong to the consumer and should also reflect the pending state.

Use `useRecordSubmission` to validate the current draft, prevent concurrent submissions, and handle pending, error and success states. Pass its `submit` handler and states to the form. Call `reset()` when starting another record. For a complete integration, see [the ticket example](../examples/create-ticket.tsx).

The consumer owns draft values, data loading, permission checks, domain validation, API calls and success handling. Keep those values mounted after an API error. Pass an error string to `error` for an alert banner; dismissing it does not clear the draft. Retry the same draft through the consumer's existing mutation. Custom selectors do not participate in native required-field validation, so validate required selections before submitting.

`OptionPicker` takes `label`, `value`, `onChange(value)` and `options: { value, label, icon?, disabled? }[]`. An icon is a decorative slot rendered identically in the trigger and option row. Keep meaning in the text label. `hint`, `error`, `disabled` and `emptyLabel` cover unavailable and invalid states. Empty option lists disable the trigger.

Keyboard behavior: Enter or Space opens and confirms, arrows move through enabled choices, Home/End reach the first/last enabled choice, and typing searches by label. Escape cancels the tentative selection without closing a surrounding creation surface; Tab closes without committing. Focus stays on the labelled combobox, with the active option exposed through `aria-activedescendant`. The expanded list stays in document flow and scrolls inside its maximum height.

Examples live in Storybook under **Patterns / Create record**: normal creation, pending state, and an error followed by retry. Runtime keyboard, draft preservation and pending interaction regressions are also exercised by YourTask's `create-record-form.test.tsx`.
