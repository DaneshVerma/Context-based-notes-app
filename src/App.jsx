import { useContext, useState } from "react";
import NotesForm from "./components/NotesForm";
import NotesCard from "./components/NotesCard";
import { MyNotes } from "./context/MyContext";

const App = () => {
  let { note, toggel, setToggel } = useContext(MyNotes);
  const [editingNote, setEditingNote] = useState(null);

 
 const handleEditClick = (noteToEdit) => {
    setEditingNote(noteToEdit);
    setToggel(true);
  };
  return (
    <div className='min-h-screen relative w-full bg-gray-100'>
      <div className='flex justify-between items-center p-6 bg-gray-200 shadow-md'>
        <h1 className='text-3xl font-bold text-gray-800'>Notes app</h1>
        <button
          onClick={() => {
            setEditingNote(null);
            setToggel(true);
          }}
          className={`px-6 py-3 ${
            toggel ? "hidden" : "block"
          } cursor-pointer rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors`}
        >
          Add Note
        </button>
      </div>
      {toggel ? (
        <div className='flex absolute top-0 left-0 justify-center items-center w-full h-full bg-opacity-50'>
          <NotesForm editNote={editingNote} />
          <div
            onClick={() => {
              setToggel(false);
              setEditingNote(null);
            }}
            className='top-5 right-10 text-5xl cursor-pointer absolute text-white'
          >
            X
          </div>
        </div>
      ) : (
        <></>
      )}
      <div className='p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
        {note.map((item) => (
          <NotesCard val={item} handleEditClick={handleEditClick}  key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default App;
