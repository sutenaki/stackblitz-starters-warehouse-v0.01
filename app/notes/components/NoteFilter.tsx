"use client";


export default function NoteFilter({
  filter,
  setFilter
}:{
  filter:string;
  setFilter:(value:string)=>void;
}) {


  const filters = [
    "semua",
    "back office",
    "marketing",
    "admin"
  ];


  return (

    <div className="flex gap-3 flex-wrap">


      {
        filters.map(item => (

          <button

            key={item}

            onClick={() => setFilter(item)}

            className={`
              px-4
              py-2
              rounded-lg
              border

              ${
                filter === item
                ?
                "bg-blue-600 text-white"
                :
                "bg-gray-800 text-white"
              }

            `}

          >

            {
              item
              .replace(
                /\b\w/g,
                c => c.toUpperCase()
              )
            }

          </button>

        ))
      }


    </div>

  );

}