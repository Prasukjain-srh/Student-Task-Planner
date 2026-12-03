# StudyFlow — Student Task Planner

A small responsive website for organizing university assignments, exams, study goals and deadlines.

## Run the website
1. Extract this ZIP file.
2. Open the `student-task-planner` folder.
3. Double-click `index.html` to open it in a modern browser.
4. Add, complete, filter and delete tasks. Refresh the page to confirm that tasks persist.

No installation, server, database or API key is required. Google Fonts are loaded from the internet; the site still works with system fonts if offline.

## Features
- Dashboard statistics: total, pending, completed and progress percentage.
- Create tasks with a title, category, priority and deadline.
- Mark tasks complete or pending.
- Delete tasks.
- Filter all, pending and completed tasks.
- Persist tasks in browser Local Storage.
- Responsive layout for desktop and mobile.
- Accessible labels, dialog semantics and keyboard Escape-to-close.

## Technology
- HTML5: page structure and form.
- CSS3: layout, styling and responsive breakpoints.
- Vanilla JavaScript: events, rendering, filtering and task logic.
- Browser Local Storage: persistence on the same browser/device.

## Data note
Tasks are saved only in the browser that is being used. They are not uploaded to a server and will not automatically sync to another device. The first launch includes three sample tasks; users can delete them.

## Suggested demonstration
1. Open the dashboard and point out the summary cards.
2. Add an assignment with a deadline and High priority.
3. Mark it completed and show the progress number changing.
4. Select Pending and Completed filters.
5. Delete a task.
6. Refresh the page and show that the remaining tasks are still saved.

## Project explanation
The app starts by reading the task array from Local Storage. If there is no saved array, it loads sample tasks. The `render()` function calculates the dashboard statistics and creates the visible task list. Event listeners handle form submission, filters, completion toggles and deletion. After each change, `saveTasks()` writes the updated array back to Local Storage, so the data remains after a refresh.

## IBM Bob workflow (important for the assignment)
Use IBM Bob during your own development session. The included `IBM_BOB_PROMPTS.md` contains prompts to ask Bob to plan, inspect, improve and test this project. Review Bob's suggestions, apply at least one useful change through Bob, and keep screenshots or notes of your prompts and the resulting changes. Do not claim that Bob generated the whole project unless that is what actually happened.
