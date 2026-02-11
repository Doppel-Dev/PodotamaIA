// src/pages/api/items.ts

interface Item {
  id: string;
  name: string;
  description?: string;
}

// In-memory data store for items
const items: Item[] = [
  { id: "1", name: "Item One", description: "This is the first item." },
  { id: "2", name: "Item Two", description: "This is the second item." },
];

let nextId = items.length + 1; // Simple ID generation

// GET /api/items - Get all items
export const GET = () => {
  return new Response(
    JSON.stringify(items),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};

// POST /api/items - Create a new item
export const POST = async ({ request }: { request: Request }) => {
  try {
    const body = await request.json();
    if (!body.name) {
      return new Response(
        JSON.stringify({ error: "Item name is required." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const newItem: Item = {
      id: String(nextId++),
      name: body.name,
      description: body.description,
    };
    items.push(newItem);

    return new Response(
      JSON.stringify(newItem),
      {
        status: 201, // 201 Created
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || "Internal Server Error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};