# Notes App - Mini Project

This is my mini project for the exam. My group was assigned the **Notes Application**
topic. It's a simple digital notebook where a user can write, edit, organize and
delete personal notes, right in the browser.

## What it does

You can:
- Add a new note (title + content)
- See all your saved notes on the page
- Edit a note you already made
- Delete a note you don't need anymore
- Search your notes by title or by a keyword in the content
- Your notes stay saved even if you close the tab, because they're stored in
  the browser's Local Storage

## My requirements (Step 2 - Plan)

I wrote these before I started coding, based on the project description:

1. The app must let me add a note with a title and content, and it should not
   let me save a note if either field is empty.
2. The app must display every saved note on the page automatically.
3. The app must let me edit a note I already created.
4. The app must let me delete a note.
5. The app must let me search my notes by typing a keyword that matches the
   title or the content.

## Classes / functions I expected to need

- `Note` class - represents a single note (title, content, date, id)
- `NotesApp` class - handles the list of notes: adding, editing, deleting,
  searching, and saving/loading from Local Storage
- `renderNotes()` - draws the notes onto the page
- `refreshList()` - re-runs the search/filter and re-renders
- helper functions for switching the form in/out of "edit mode"

## Input / Output sketch

| Feature | Input | Output |
|---|---|---|
| Add note | title text, content text (typed by user) | new note card appears at the bottom of the list, saved to Local Storage |
| Edit note | user clicks Edit, changes text, clicks Update | note card updates with new text and an "(edited)" timestamp |
| Delete note | user clicks Delete, confirms | note card disappears from the list and from Local Storage |
| Search | keyword typed in search box | note list filters live to only show matching notes |
| Empty note | title or content left blank, user clicks Save | red error message shown, nothing is saved |

## How to run it

1. Download/clone the folder (`index.html`, `style.css`, `script.js`).
2. Just open `index.html` in your browser (double click it, or right click ->
   Open With -> your browser). No installation or server needed since it's
   plain HTML/CSS/JS.
3. Start typing a title and some content, then click **Save Note**.
4. Try editing, deleting, and searching a couple of notes to see it all work.

Your notes are saved in your browser's Local Storage under the key
`myNotes`, so they'll still be there if you refresh the page or come back
later (as long as you use the same browser and don't clear your browser
data).

## Setting this up on GitHub (Step 3 - Version Control)

This part I had to do myself, but here's what I did, roughly, in case anyone
else in the group needs the steps:

```bash
# 1. Create the repo folder and add just the plan/README first
git init
git add README.md
git commit -m "Initial commit: project plan"

# 2. Push to GitHub (after creating an empty repo on github.com)
git remote add origin https://github.com/your-username/notes-app.git
git branch -M main
git push -u origin main

# 3. As I built each feature, I committed separately, e.g:
git add index.html script.js
git commit -m "Add note creation and display"

git add script.js
git commit -m "Add edit and delete functionality"

git add script.js
git commit -m "Add search feature"

git add style.css
git commit -m "Make the layout responsive"
```

I made sure not to do one giant commit at the end - I committed after each
feature actually worked, like the workflow doc says.

## Notes about the code (Step 4 - Build)

- Used a `Note` class and a `NotesApp` class (satisfies the "at least one
  class with a method" requirement).
- Used `for` loops in `editNote()`, `getNoteById()`, `searchNotes()`, and
  `renderNotes()`.
- Used `if` statements throughout, e.g. checking for empty fields before
  saving, and checking if we're adding vs editing.
- Added basic input validation - can't save a note with an empty title or
  content, and there's an `escapeHtml()` helper so weird characters typed
  into a note don't break the page.
