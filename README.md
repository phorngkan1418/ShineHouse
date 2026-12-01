# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## group 1: { "id": 2, "name": "Santik" },{ "id": 5, "name": "Bunna" },{ "id": 7, "name": "kan" }

## Editing the cooking roster

Edit `member.json` to add, remove, or rename members. The `weekday` list controls the weekday rotation. The `group1` and `group2` lists control the names shown on Shine House's Saturday turns. Use a unique `id` within each list and a nonempty `name` for each member. Saturday host dates follow the four-week rotation regardless of changes to either group's members.

Weekday assignments follow the list order. The rotation starts with member ID `1` on November 2, 2026. If that ID is absent, it starts with the first member in the list. Changing the weekday roster recalculates the calendar using that reference date.

During `npm run dev`, saved roster changes appear automatically. `npm run build` copies the roster to `dist/member.json`. After deploying this version, you can replace the deployed `member.json` with your edited file. The site reloads the roster when opened, when its tab regains focus, and once a minute while open.

## Editing dinner ideas

Edit the `meals` list at the top of `src/MealSuggestionModal.jsx`. Each idea has an `id`, cooking time in `minutes`, and English (`en`) and Khmer (`km`) text. Recipe edits appear during development and are included when you rebuild and redeploy the site.
