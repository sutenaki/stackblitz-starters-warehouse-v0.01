"use client";

import {useState} from "react";
import NoteInput from "./components/NoteInput";
import NoteItems from "./components/NoteItems";


export default function NotesPage(){

const [refresh,setRefresh]=useState(false);


return(
<div className="p-6 space-y-6">

<h1 className="text-3xl font-bold">
Notes
</h1>


<NoteInput
onAdd={()=>setRefresh(!refresh)}
/>


<NoteItems
refresh={refresh}
/>


</div>
)

}