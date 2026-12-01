# The "Understanding" Receipt

[Open the public demo](https://saraelsh13.github.io/knowledgereceipt/). This demo implements the INF3017 research protocol for The "Understanding" Receipt. It explores how students respond to a portal’s account of their interpretive effort in AI-assisted learning. The course cases, replies and instructor are simulated.

## Run the demo

From the repository root, run `python3 -m http.server 8000`, then open `http://localhost:8000/`. Hosting needs only static files. There is no backend, analytics service or external AI API. Responses live in memory until refresh or tab close. Only condition order is written to session storage. The private JSON download is the participant’s copy. Use fictional details. Reading the introduction acknowledges the demo and does not constitute formal research consent.

## Session protocol

1. **Learn.** Save an initial forum explanation, optionally open scripted help and revise. The private sidebar records each distinct reply when first opened, with its text and time. Before viewing a contribution label, rate personal effort and AI contribution, and optionally add context or a mental demand rating.
2. **Apply.** Explain a new clinic scheduling case unaided before seeing three structured questions. Each correct answer earns one point. Help and drafts carry no points.
3. **Compare.** Review the proposed label for the rank-to-views move against drafts and replies. Each version starts from this same private record. Try edits, annotations and contest flags on individual fields. The portal-preselected version starts with every eligible field selected. The student-selected version starts empty. A blank note contributes no released content. Help text is eligible only when opened. Explanation text, help text, the reasoning label, score, and an optional note are individually selectable. Edits affect the sharing copy only. Either version can be kept private. The instructor view is simulated and only shows authorized content.
4. **Reflect.** Review actual selections and releases. Explain similarities or differences, evaluate a field, discuss potential misunderstandings, and identify possible changes. Compare fairness and willingness to share, and optionally classify each outstanding contest in your own terms. The final screen retains your private and both simulated instructor receipts.

### Assign condition order

Public visits randomize the first condition independently. Random assignment does not guarantee equal group sizes. To balance a planned sample of 12, assign six to each sequence using `?order=preselected` or `?order=student-selected`. Session records identify the order and assignment source. “Preview sample receipts” is a distinct path with fictional inputs, flagged for exclusion from study analysis.

## Export and analysis

The participant must explicitly download the JSON. No researcher receives a copy automatically. The random participant ID identifies a session. Stage 3 is an ordered array: use each record’s condition and position, never assume that the portal condition came first.

| Question | Evidence and interpretation |
|---|---|
| RQ1 · Learner accounts | Compare initial and revised explanations, timestamped replies, pre-receipt self-ratings, reviewed attribution and reflection. An opened script establishes exposure. Label selection records an account of use. |
| RQ2 · Unaided application | Evaluate the independent open explanation before viewing help history. Treat the three scored items as separate evidence of recognition. Neither measure establishes durable learning. |
| RQ3 · Contestation | Inspect original values, edits, field notes, flags, withdrawals and the learner’s optional appeal classification. A researcher may code the free text separately. Missing classifications are retained. |
| RQ4 · Disclosure and defaults | Compare each condition’s starting checks, final checks and authorized releases. The comparison reports changed field IDs. Examine order and stated reasons. Keeping a preset does not establish inattention. |

Pre-receipt effort and AI-contribution ratings capture perceived magnitude. Post-receipt questions capture fairness and preference. They are different constructs and should not be subtracted as a change score. Empty responses indicate missing data. Exclude sample sessions from participant analyses. Review research ethics, consent, recruitment, retention and collection arrangements before enrolling participants.

## Troubleshooting

- **No help recorded?** Save the initial explanation, open one of the assistant’s replies, and look for its label and opening time in the sidebar. Each distinct reply is recorded once.
- **Pending score?** Submit all three independent follow-up answers.
- **Share button disabled?** Select a field with content, write an optional note using its Edit button, or choose Keep private.
- **No appeal question?** It appears only for a field flagged as contested when that condition was finalized. Withdrawn flags remain in the event log.
- **Lost a response after refresh?** Answers stay in the current page only. Download before closing or restarting.
