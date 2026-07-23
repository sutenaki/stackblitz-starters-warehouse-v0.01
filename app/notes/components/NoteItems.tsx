"use client";

import { useEffect, useState } from "react";
import NoteFilter from "./NoteFilter";
import NoteSection from "./NoteSection";


export default function NoteItems({
  refresh
}: {
  refresh: boolean;
}) {


  const [notes, setNotes] = useState<any[]>([]);

  const [filter, setFilter] = useState("all");




  function loadNotes() {

    const data = JSON.parse(
      localStorage.getItem("notes") || "[]"
    );


    setNotes(data);

  }




  useEffect(() => {

    loadNotes();

  }, [refresh]);






  function toggleNote(id:number) {

    const updated = notes.map(note =>

      note.id === id

      ?

      {
        ...note,
        completed: !note.completed
      }

      :

      note

    );


    localStorage.setItem(
      "notes",
      JSON.stringify(updated)
    );


    setNotes(updated);

  }







  function deleteNote(id:number) {

    const updated =
      notes.filter(
        note => note.id !== id
      );


    localStorage.setItem(
      "notes",
      JSON.stringify(updated)
    );


    setNotes(updated);

  }







  function togglePin(id:number) {

    const updated = notes.map(note =>

      note.id === id

      ?

      {
        ...note,
        pinned: !note.pinned
      }

      :

      note

    );


    localStorage.setItem(
      "notes",
      JSON.stringify(updated)
    );


    setNotes(updated);

  }








  const filteredNotes = notes

    .filter(note =>

      filter === "all"

      ?

      true

      :

      note.category === filter

    )

    .sort((a,b)=>{


      const priority:any = {

        urgent:3,

        normal:2,

        low:1

      };


      return (

        (priority[b.priority] || 2)

        -

        (priority[a.priority] || 2)

      );

    });






  const pinnedNotes =
    filteredNotes.filter(
      note => note.pinned
    );



  const activeNotes =
    filteredNotes.filter(
      note => !note.completed && !note.pinned
    );



  const completedNotes =
    filteredNotes.filter(
      note => note.completed
    );








  return (

    <div className="space-y-8">


      <NoteFilter

        filter={filter}

        setFilter={setFilter}

      />





      <NoteSection

        title={`Disematkan(${pinnedNotes.length})`}

        notes={pinnedNotes}

        onToggle={toggleNote}

        onDelete={deleteNote}

        onPin={togglePin}

      />





      <NoteSection

        title={`Aktif (${activeNotes.length})`}

        notes={activeNotes}

        onToggle={toggleNote}

        onDelete={deleteNote}

        onPin={togglePin}

      />





      <NoteSection

        title={`Terselesaikan (${completedNotes.length})`}

        notes={completedNotes}

        onToggle={toggleNote}

        onDelete={deleteNote}

        onPin={togglePin}

      />



    </div>

  );

}