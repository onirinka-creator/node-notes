const fs = require("fs/promises");
const path = require("path");
const chalk = require("chalk");

const notesPath = path.join(__dirname, "db.json");

async function addNote(title) {
  const notes = await getNotes();
  const newNote = {
    title,
    id: Date.now().toString(),
  };
  notes.push(newNote);
  await fs.writeFile(notesPath, JSON.stringify(notes));
}

async function getNotes() {
  const notes = JSON.parse(await fs.readFile(notesPath, { encoding: "utf-8" }));
  return Array.isArray(notes) ? notes : [];
}

async function removeNote(id) {
  const notes = await getNotes();
  const filtered = notes.filter((note) => note.id !== id);
  await fs.writeFile(notesPath, JSON.stringify(filtered));
}

async function editNote(id, title) {
  const notes = await getNotes();
  const note = notes.find((note) => note.id === id);
  note.title = title;
  await fs.writeFile(notesPath, JSON.stringify(notes));
}
module.exports = {
  addNote,
  removeNote,
  editNote,
  getNotes,
};
