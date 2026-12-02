# clawd-world requirements

Last updated: 2026-12-01

## Goal

A Claude Code mod that puts a little pixel world in the band above the prompt. Clawd lives there and acts out what Claude is doing. It must look equally good in the **terminal** and in the **Code tab of the Claude desktop app**, inside the app window, not as a separate desktop pet.

## Versions

| Version | Scope |
| --- | --- |
| v1 | Everything under "v1 features" below. No usage display. |
| v2 | Add the plan usage display (5-hour and weekly limits, cache, cost) beside the world. |

## v1 features

### 1. Changes live with Claude's state

Clawd's scene follows what Claude is doing right now, and switches as soon as the state changes.

| State | Comes from |
| --- | --- |
| Idle | No turn running |
| Thinking | A turn running, no tool yet, or text streaming |
| Reading | `Read` |
| Searching | `Grep`, `Glob` |
| Editing | `Edit`, `Write`, `NotebookEdit` |
| Running a command | `Bash`, `PowerShell` |
| On the web | `WebFetch`, `WebSearch` |
| Delegating | `Agent` and other hand-offs |
| Waiting for permission | A permission prompt is open |
| Asking you | `AskUserQuestion`, plan approval |
| Error | A tool failed, or the turn stopped on an error |
| Done | The turn completed; a short celebration, then idle |

Priority when several apply: waiting for permission > asking you > error > the current tool > thinking > idle.

### 2. Scenes and costumes

Each state has its own scene: a costume or hat for Clawd, props, and, where it helps, a background. For example, glasses and a book for reading, a hard hat and tools for editing, a terminal for running commands. The final set is chosen from the prototype.

### 3. Friends for subagents

- One little Clawd per running subagent, in the **same orange as Clawd** (no other colors).
- A friend walks in when its subagent starts and leaves when it finishes.
- There is an upper limit on how many show at once; the rest show as a count.

### 4. Interaction

- Clicking Clawd makes it react: hearts, a jump, or a speech bubble.
- `/clawd` commands, for example `/clawd pet`, `/clawd feed`, `/clawd hide`, `/clawd show`. The final list is chosen with the prototype.
- If a surface cannot deliver clicks, Clawd is reached by keyboard focus and Enter, plus `/clawd`.

### 5. Idle life

While Claude is idle, Clawd lives on its own:

- naps after a while, and wakes up when a turn starts;
- stretches, looks around, wanders;
- the sky follows the time of day (morning, day, sunset, night);
- rare small surprises.

## Look

- Pixel art in Clawd's orange (`#D77757`), with the same proportions on both surfaces.
- Clawd's shape follows the small flat pixel Clawd on the desktop app's New session screen: a wide body, two black eyes, short arms on the sides, four short legs. Our sprite is drawn fresh in that style.
- Smooth motion: no sliding feet, no sudden jumps.
- Works in light and dark themes.
- Fits the band without crowding the prompt; it hides when the window is too narrow.

## Technical direction (from the probe, 2026-11-30)

- Draw with the mod API's `Client` element on both surfaces. A `Client` runs on its own frame clock and receives pointer events, so one renderer can serve both surfaces.
- In the desktop app, a probe `Client` ticked every 50 ms on average (65 ms at most) and received clicks with their cell positions.
- Pixels drawn as half-block characters keep Clawd's proportions; one box per pixel stretched it too tall.
- `Button` holds only text, so clicking the art itself goes through the `Client`'s pointer events.

Still to check:
- whether clicks reach a `Client` in the terminal;
- the best way to count running subagents (start events alone did not count them);
- smoothness in the terminal.

## Out of scope

- A window floating on the desktop (that is a desktop pet, not this mod).
- Other colors for the subagent friends.
- Usage display in v1.

## Acceptance

- `tsc -p .`, `claude plugin validate .` and `claude plugin test .` pass, and the tests fail when the key rules are broken: state-to-scene mapping, state priority, the friend count following subagents, and feet that never slide.
- Every v1 feature has been seen working in the desktop Code tab and in a terminal, and the owner says it is good.

## Decisions

| Decision | Status |
| --- | --- |
| A new mod named clawd-world, not an upgrade of an older one | Confirmed by the owner |
| The v1 feature list above; desktop and terminal equally good | Confirmed by the owner |
| No usage display in v1; add it in v2 | Confirmed by the owner |
| Subagent friends use the same orange | Confirmed by the owner |
| Public repository | Confirmed by the owner |
| Draw with `Client` and half-block pixels | Confirmed by the owner (2026-12-01) |
| The state list and its priority order | Confirmed by the owner (2026-12-01) |
| A cap on friends shown at once, with a count for the rest | Confirmed by the owner (2026-12-01) |
| The example `/clawd` commands | Confirmed by the owner (2026-12-01) |
| Clawd looks like the flat pixel Clawd on the desktop New session screen | Confirmed by the owner (2026-12-01) |
