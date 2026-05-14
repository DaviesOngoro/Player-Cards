 Player cards exercise

This document explains the files added or changed for the **props + React Bootstrap cards** assignment.

## Dependencies

- **`bootstrap`**: supplies Bootstrap 5 CSS (grid, cards, utilities) used by React Bootstrap.
- **`react-bootstrap`**: React components (`Card`, `Container`, `Row`, `Col`, etc.) built on top of Bootstrap’s markup and classes.

Bootstrap’s stylesheet is imported once in `src/index.js` so every component can use Bootstrap styling without extra imports in each file.

## `src/players.js`

- Exports a **default array** named logically as `players` (imported as `players` in `PlayersList.js`).
- Each entry is a plain object with: `name`, `team`, `nationality`, `jerseyNumber`, `age`, `imageUrl`.
- There are **four** sample players (fictional roster for variety).
- `imageUrl` values use `https://picsum.photos/seed/...` so images stay stable per player and load reliably for demos.

## `src/Player.js`

- **Imports** `Card` and `ListGroup` from `react-bootstrap`.
- The component **destructures** all six attributes from its props in the function parameter list.
- Renders a **React Bootstrap `Card`** that shows:
  - The player photo (`Card.Img`).
  - Name, team, and compact badges for jersey, nationality, and age (inline `style` objects for layout and emphasis).
  - A flush `ListGroup` repeating the same fields in a readable list so every attribute from `players.js` is clearly represented on the card.
- **`Player.defaultProps`**: fallback values if a prop is missing (`undefined`), so the UI still renders something sensible.

## `src/PlayersList.js`

- **Imports** `Player` and the default export from `./players`.
- **Imports** `Container`, `Row`, and `Col` for a responsive grid.
- Uses **`players.map(...)`** to render one `Player` per array element.
- Passes data with the **spread operator**: `<Player {...player} />`, which is equivalent to passing each field as its own prop.
- Uses `player.name` as the React **`key`** during `map` (unique in this dataset).

## `src/App.js`

- **Imports** `PlayersList` and renders it as the root UI for this exercise (default CRA boilerplate removed).

## `src/index.js`

- Adds: `import 'bootstrap/dist/css/bootstrap.min.css';` so Bootstrap styles are bundled and the app compiles with React Bootstrap components.

## `src/App.css`

- Simplified styles so the page uses a light full-height background instead of the old centered “Learn React” header layout.

## `src/App.test.js`

- Updated the smoke test to assert that a player name from `players.js` appears after `App` renders `PlayersList`.

