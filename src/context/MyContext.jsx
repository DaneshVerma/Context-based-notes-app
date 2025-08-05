import { nanoid } from "nanoid";
import { createContext, useState } from "react";

export let MyNotes = createContext();

export const MyNotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || []
  );
  const [toggel, setToggel] = useState(false);

  function addNote(note) {
    const newNote = { ...note, id: nanoid() };
    setNotes([...notes, newNote]);
    localStorage.setItem("notes", JSON.stringify([...notes, newNote]));
  }
  function deleteNote(id) {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes.filter((item) => item.id !== id))
    );
    setNotes(notes.filter((item) => item.id !== id));
  }
  function updateNote(id, updatedData) {
    const updatedNotes = notes.map((item) => {
      if (item.id === id) {
        return { ...item, ...updatedData };
      }
      return item;
    });
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  }
  
  return (
    <MyNotes.Provider
      value={{
        note: notes,
        addNote,
        setToggel,
        toggel,
        setNotes,
        deleteNote,
        updateNote,
      }}
    >
      {children}
    </MyNotes.Provider>
  );
};
