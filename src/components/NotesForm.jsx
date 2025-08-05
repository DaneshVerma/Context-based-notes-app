import { useState, useContext, useEffect } from "react";
import { MyNotes } from "../context/MyContext";

const NotesForm = ({ editNote = null }) => {
  const [notesData, setNotesData] = useState({ title: "", description: "" });
  const { addNote, updateNote, setToggel } = useContext(MyNotes);

  useEffect(() => {
    if (editNote) {
      setNotesData({
        title: editNote.title,
        description: editNote.description,
      });
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editNote) {
      updateNote(editNote.id, notesData);
    } else {
      addNote(notesData);
    }
    setNotesData({ title: "", description: "" });
    setToggel(false);
  };
  return (
    <div className='w-[40%] flex flex-col items-center bg-white p-8 rounded-xl shadow-lg'>
      <h1 className='text-2xl font-bold mb-6 text-gray-800'>Add note</h1>
      <form onSubmit={handleSubmit} className='flex flex-col w-full gap-5'>
        <input
          required
          className='border-2 border-gray-200 rounded-lg outline-none p-4 focus:border-blue-500 transition-colors'
          type='text'
          placeholder='Enter title...'
          onChange={(e) =>
            setNotesData({ ...notesData, title: e.target.value })
          }
          value={notesData.title}
        />
        <input
          required
          className='border-2 border-gray-200 rounded-lg outline-none p-4 focus:border-blue-500 transition-colors min-h-[120px]'
          type='text'
          placeholder='Enter your note...'
          onChange={(e) =>
            setNotesData({ ...notesData, description: e.target.value })
          }
          value={notesData.description}
        />

        <input
          className='bg-blue-500 rounded-lg text-white font-semibold py-4 px-6 hover:bg-blue-600 transition-colors cursor-pointer'
          type='submit'
          value={editNote ? "Update Note" : "Add Note"}
        />
      </form>
    </div>
  );
};

export default NotesForm;
