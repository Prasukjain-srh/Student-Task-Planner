# StudyFlow — Demonstration and oral explanation

## 2-minute demo script
"Hello, this is my individual project called StudyFlow. It is a student task planner designed to help students organize assignments, exams and study goals.

The dashboard shows four values: total tasks, pending tasks, completed tasks and overall progress. I can add a task by entering its title, category, priority and deadline. After saving, it appears in the task list.

I can mark a task as completed. The completed count and progress percentage update automatically. I can also filter the list to show all tasks, only pending tasks or only completed tasks. I can delete a task when I no longer need it.

The website saves the task list in browser Local Storage. This means that if I refresh the page in the same browser, my tasks remain. The project uses HTML for structure, CSS for design and responsive layout, and JavaScript for the interactions and calculations."

## How the system works
1. `index.html` contains the dashboard, task list, filter buttons and add-task form.
2. `styles.css` controls colors, spacing, cards, modal and mobile layout.
3. `script.js` stores tasks in a JavaScript array.
4. `render()` calculates the statistics and displays the tasks.
5. Event listeners react to clicks and form submission.
6. `saveTasks()` stores the updated task array as JSON in Local Storage.
7. When the page opens, `loadTasks()` reads the saved JSON back into the app.

## Likely instructor questions
**1. What is the difference between HTML, CSS and JavaScript?**  
HTML creates the page structure, CSS controls its appearance, and JavaScript makes it interactive.

**2. What is Local Storage?**  
It is browser storage that saves key-value data on the user's device. This project stores the task array as JSON, so it survives a page refresh in the same browser.

**3. Is this website connected to a database?**  
No. It uses browser Local Storage. It does not have a server, user accounts or cloud synchronization.

**4. What happens when I mark a task completed?**  
JavaScript changes that task's `done` property, saves the updated array, and calls `render()` to refresh the list and statistics.

**5. How did you use IBM Bob?**  
Answer based on your real IBM Bob session. Explain the prompts you used for planning, code review, improvement and testing. Show the actual suggestion and change you accepted. Do not claim work you did not do.

## Limitations and possible future improvements
- Data is stored locally in one browser and does not sync across devices.
- There is no login or multi-user support.
- There are no notifications or calendar integration.
- Future work could add editing tasks, search, recurring tasks, cloud sync and user authentication.
