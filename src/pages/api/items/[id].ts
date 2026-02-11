// src/pages/api/items/[id].ts

interface Item {
  id: string;
  name: string;
  description?: string;
}

// This is a simplified in-memory data store for demonstration purposes.
// In a real application, you would import this from a shared data source or connect to a database.
const items: Item[] = [
  { id: "1", name: "Item One", description: "This is the first item." },
  { id: "2", name: "Item Two", description: "This is the second item." },
];


export const GET = ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const item = items.find((i) => i.id === id);

  if (!item) {
    return new Response(
      JSON.stringify({ error: `Item with id ${id} not found.` }),
      {
        status: 404,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  return new Response(
    JSON.stringify(item),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};
