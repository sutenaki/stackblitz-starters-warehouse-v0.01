"use client";


type Note = {
  id: number;
  text: string;
  priority: "urgent" | "normal" | "low";
  category: string;
  completed: boolean;
  pinned: boolean;
  date: string;
};



export default function NoteCard({
  note,
  onToggle,
  onDelete,
  onPin
}: {
  note: Note;
  onToggle: (id:number)=>void;
  onDelete: (id:number)=>void;
  onPin: (id:number)=>void;
}) {



  const priorityColor =
    note.priority === "urgent"
      ? "bg-red-600/70"
      : note.priority === "normal"
      ? "bg-yellow-600/70"
      : "bg-green-600/70";



  return (

    <div
      className="
      border
      rounded-xl
      overflow-hidden
      shadow-sm
      bg-gray-900/40
      "
    >


      {/* Priority bar */}

      <div
        className={`
        h-2
        ${priorityColor}
        `}
      />



      <div
        className="
        p-4
        flex
        justify-between
        items-center
        gap-4
        "
      >



        <div>


          <p
            className={`
            font-medium
            text-white

            ${
              note.completed
              ? "line-through text-gray-400"
              : ""
            }
            `}
          >

            {note.text}

          </p>




          <div
            className="
            text-sm
            text-gray-400
            mt-1
            "
          >

            {note.category}

            {" • "}

            {
              new Date(note.date)
              .toLocaleDateString()
            }


          </div>


        </div>





        <div
          className="
          flex
          gap-2
          "
        >



          <button
            onClick={()=>onPin(note.id)}
            className="
            bg-blue-600
            text-white
            px-3
            py-1
            rounded-lg
            "
          >

            {note.pinned ? "📌" : "Pin"}

          </button>





          <button
            onClick={()=>onToggle(note.id)}
            className="
            bg-green-600
            text-white
            px-3
            py-1
            rounded-lg
            "
          >

            ✓

          </button>





          <button
            onClick={()=>onDelete(note.id)}
            className="
            bg-red-600
            text-white
            px-3
            py-1
            rounded-lg
            "
          >

            ×

          </button>



        </div>


      </div>


    </div>

  );

}