# To-Do List (React)

A to-do app built with React and Vite. You can add, edit, finish and delete
tasks, filter them, and clear the finished ones. Tasks are saved in your
browser, so they are still there after a refresh.

**Live:** https://todo-react-six-pink.vercel.app

## Run it

```
npm install
npm run dev
```

`npm run build` makes the final version in `dist`, and `npm run lint` checks
the code for mistakes.

## How it fits together

```
App
├── TodoForm      the text box and Add button
├── FilterBar     the All, Active and Done buttons
├── TodoList      the list, or a message when it's empty
│   └── TodoItem  one task, with its checkbox, Edit and Delete
└── TodoFooter    the count and Clear completed
```

`App` keeps the list of tasks and the chosen filter.

- **Data goes down.** `App` gives each component what it needs to show.
  These values are called props.
- **Changes go up.** `App` also hands down functions, such as `onDelete`.
  A component calls one to say what happened, and `App` changes the list.

Then React redraws the page with the new list.
