"use client";

import { useState } from "react";


export default function NoteInput({
  onAdd
}: {
  onAdd: () => void;
}) {


  const [text, setText] = useState("");

  const [priority, setPriority] = useState("normal");

  const [category, setCategory] = useState("inventory");



  function addNote() {


    if (!text.trim()) return;



    const notes = JSON.parse(
      localStorage.getItem("notes") || "[]"
    );



    notes.unshift({

      id: Date.now(),

      text,

      priority,

      category,

      completed:false,

      pinned:false,

      date:new Date().toISOString()

    });



    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );



    setText("");

    onAdd();

  }





  return (

    <div className="space-y-3">


      <input

className="
border
border-gray-600
rounded-lg
px-3 py-2
bg-gray-800
text-white
"

        placeholder="Write a note..."

        value={text}

        onChange={(e)=>setText(e.target.value)}

      />



      <div className="flex gap-3">



        <select

className="
border
border-gray-600
rounded-lg
px-3 py-2
bg-gray-800
text-white
"

          value={category}

          onChange={(e)=>
            setCategory(e.target.value)
          }

        >

          <option value="back office">
            Back Offfice
          </option>

          <option value="marketing">
            Marketing
          </option>

          <option value="admin">
            Admin
          </option>
        </select>




        <select

className="
border
border-gray-600
rounded-lg
px-3 py-2
bg-gray-800
text-white
"

          value={priority}

          onChange={(e)=>
            setPriority(e.target.value)
          }

        >

          <option value="urgent">
            Penting
          </option>

          <option value="normal">
            Normal
          </option>

          <option value="low">
            Kurang Penting
          </option>


        </select>



        <button

          onClick={addNote}

          className="
border
border-gray-600
rounded-lg
px-3 py-2
bg-gray-800
text-white
"

        >

          Tambah

        </button>



      </div>


    </div>

  );

}