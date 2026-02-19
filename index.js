const yargs = require("yargs");
const chalk = require("chalk");
const { addNote, getNotes, removeNote } = require("./notes.controller");

yargs.command({
  command: "add",
  describe: "Add a new note",
  builder: {
    title: {
      describe: "Note title",
      demandOption: true,
      type: "string",
    },
  },
  async handler({ title }) {
    await addNote(title);
    console.log(`Adding note: ${title}`);
  },
});

yargs.command({
  command: "list",
  describe: "List all notes",
  async handler() {
    const notes = await getNotes();
    console.log(chalk.bgGreen("Here is the list of notes:"));
    notes.forEach((note) => {
      console.log(chalk.bgBlue(note.id), chalk.blue(note.title));
    });
  },
});

yargs.command({
  command: "remove",
  describe: "Remove a note",
  builder: {
    id: {
      describe: "Note id",
      demandOption: true,
      type: "string",
    },
  },
  async handler({ id }) {
    await removeNote(id);
  },
});

yargs.parse();
