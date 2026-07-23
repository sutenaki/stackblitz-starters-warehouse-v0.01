export function translateCategory(category: string) {
  const categories: Record<string, string> = {
    ATK: "ATK",
    Clothes: "Pakaian",
    Sandals: "Sandal",
    Shoes: "Sepatu",
  };

  return categories[category] ?? category;
}
