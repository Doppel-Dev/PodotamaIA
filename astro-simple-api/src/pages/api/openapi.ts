// astro-simple-api/src/pages/api/openapi.ts
export const GET = () => {
  const openApiSpec = {
    "openapi": "3.0.0",
    "info": {
      "title": "Simple Items API",
      "version": "1.0.0",
      "description": "A simple API for managing items built with Astro."
    },
    "servers": [
      {
        "url": "http://localhost:4321",
        "description": "Local Development Server"
      }
    ],
    "tags": [
      {
        "name": "Items",
        "description": "Operations related to items"
      }
    ],
    "paths": {
      "/api/items": {
        "get": {
          "tags": ["Items"],
          "summary": "Get all items",
          "operationId": "getAllItems",
          "responses": {
            "200": {
              "description": "A list of items.",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "array",
                    "items": {
                      "$ref": "#/components/schemas/Item"
                    }
                  }
                }
              }
            }
          }
        },
        "post": {
          "tags": ["Items"],
          "summary": "Create a new item",
          "operationId": "createItem",
          "requestBody": {
            "description": "Item object to be created",
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "required": ["name"],
                  "properties": {
                    "name": {
                      "type": "string",
                      "example": "New Item"
                    },
                    "description": {
                      "type": "string",
                      "example": "Description of the new item"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "Item created successfully.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/Item"
                  }
                }
              }
            }
          }
        }
      },
      "/api/items/{id}": {
        "get": {
          "tags": ["Items"],
          "summary": "Get an item by ID",
          "operationId": "getItemById",
          "parameters": [
            {
              "name": "id",
              "in": "path",
              "required": true,
              "description": "ID of the item to retrieve",
              "schema": {
                "type": "string"
              }
            }
          ],
          "responses": {
            "200": {
              "description": "Item found.",
              "content": {
                "application/json": {
                  "schema": {
                    "$ref": "#/components/schemas/Item"
                  }
                }
              }
            }
          }
        }
      }
    },
    "components": {
      "schemas": {
        "Item": {
          "type": "object",
          "properties": {
            "id": {
              "type": "string",
              "readOnly": true,
              "example": "1"
            },
            "name": {
              "type": "string",
              "example": "Example Item"
            },
            "description": {
              "type": "string",
              "example": "This is an example item."
            }
          },
          "required": ["id", "name"]
        }
      }
    }
  };

  return new Response(JSON.stringify(openApiSpec), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
};