export function formatWarehouseDate(date:string){

  const target = new Date(date);

  const now = new Date();

  const diffTime =
    now.getTime() - target.getTime();


  const diffDays = Math.floor(
    diffTime / (1000 * 60 * 60 * 24)
  );


  if(diffDays === 0){
    return `Today, ${target.toLocaleTimeString(
      "en-ID",
      {
        hour:"2-digit",
        minute:"2-digit",
      }
    )}`;
  }


  if(diffDays === 1){
    return "Yesterday";
  }


  if(diffDays <= 7){
    return `${diffDays} days ago`;
  }


  return target.toLocaleDateString(
    "en-ID",
    {
      day:"2-digit",
      month:"short",
      year:"numeric",
    }
  );
}