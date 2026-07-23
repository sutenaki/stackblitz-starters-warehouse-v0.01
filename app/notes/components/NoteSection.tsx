"use client";

import NoteCard from "./NoteCard";


export default function NoteSection({
  title,
  notes,
  onToggle,
  onDelete,
  onPin
}: {
  title: string;
  notes: any[];
  onToggle: (id:number)=>void;
  onDelete: (id:number)=>void;
  onPin: (id:number)=>void;
}) {


  return (
    <div className="space-y-3">


      <h2 className="text-lg font-semibold text-white">
        {title}
      </h2>



      {
        notes.length === 0 ? (

          <p className="text-gray-500">
            Tidak ada catatan.
          </p>

        ) : (


          notes.map(note => (

            <NoteCard

              key={note.id}

              note={{
                ...note,
                pinned: note.pinned ?? false,
                priority: note.priority ?? "normal",
                category: note.category ?? "back office"
              }}

              onToggle={onToggle}

              onDelete={onDelete}

              onPin={onPin}

            />

          ))

        )
      }


    </div>
  );
}