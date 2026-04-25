import { use, useState } from "react";
import "./App.css";
/* 
notes = [ {id :1,tittle: note1} , {.... }]
*/
function NotoCreate() {
  const [noteTitle, setNoteTitle] = useState("");
  const [notes, setNotes] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editableNote, setEditableNote] = useState(null);
  const creteNote = (e) => {
    e.preventDefault();
    if (!noteTitle) {
      return alert("please enter a valid text!");
    }

    const newNote = {
      id: Date.now() + "",
      title: noteTitle,
    };

    setNotes([...notes, newNote]);
    setNoteTitle("");
  };
  const removeNote = (id) => {
    const newNotes = notes.filter((item) => item.id !== id);
    setNotes(newNotes);
  };
  const editHandler = (id) => {
    const tobeeditable = notes.find((item) => item.id === id);

    setEditMode(true);
    setEditableNote(tobeeditable);
    setNoteTitle(tobeeditable.title);
  };
  const updateHandler = (e) => {
    e.preventDefault();
    if (!noteTitle) {
      return alert("please provide a valid title");
    }
    const newrnotes = notes.map((item) => {
      if (item.id === editableNote.id) {
        item.title = noteTitle;
      }
      return item;
    });

    setNotes(newrnotes);
    setEditMode(false);
    setNoteTitle("");
    setEditableNote(null);
  };
  return (
    <div className="App">
      <form onSubmit={(e) => (editMode ? updateHandler(e) : creteNote(e))}>
        <input
          value={noteTitle}
          type="text"
          onChange={(event) => setNoteTitle(event.target.value)}
        />
        <button onClick={(e) => (editMode ? updateHandler(e) : creteNote(e))}>
          {editMode ? "Update note" : "Add Note"}
        </button>
      </form>
      <ul>
        {notes.map((item) => (
          <li key={item.id}>
            <span>{item.title}</span>
            <button onClick={() => editHandler(item.id)}>Edit</button>
            <button onClick={() => removeNote(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotoCreate;
