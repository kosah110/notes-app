import React from "react";
import NoteItem from "./NoteItem";

function NoteList({ notes, onDelete, onUpdate }) {
  if (notes.length === 0) {
    return <p className="text-center text-gray-500">No notes yet. Add one above!</p>;
  }

  return (
    <div>
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default NoteList;
