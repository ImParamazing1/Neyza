export default {
  async fetch(request, env, ctx) {
    // 1. Handle CORS Preflight Requests
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    if (request.method === "POST") {
      try {
        const body = await request.json();

        // 2. Map form data to Notion properties
        // Ensure your Notion Database has these exact property names and types:
        // - "Name": Title
        // - "Email": Email
        // - "Phone": Phone
        // - "Subject": Text
        // - "Message": Text
        // - "Services": Multi-select
        const notionData = {
          parent: { database_id: env.NOTION_DATABASE_ID },
          properties: {
            Name: {
              title: [
                {
                  text: {
                    content: body.name || "No Name Provided",
                  },
                },
              ],
            },
            Email: {
              email: body.email || null,
            },
            Phone: {
              phone_number: body.phone || null,
            },
            Subject: {
              rich_text: [
                {
                  text: {
                    content: body.subject || "",
                  },
                },
              ],
            },
            Message: {
              rich_text: [
                {
                  text: {
                    content: body.message || "",
                  },
                },
              ],
            },
            Services: {
              multi_select: (body.services || []).map((service) => ({
                name: service,
              })),
            },
          },
        };

        // 3. Send request to Notion API
        const response = await fetch("https://api.notion.com/v1/pages", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${env.NOTION_API_KEY}`,
            "Content-Type": "application/json",
            "Notion-Version": "2022-06-28", // Use a valid Notion API version
          },
          body: JSON.stringify(notionData),
        });

        const result = await response.json();

        if (response.ok) {
          // Success Response
          return new Response(
            JSON.stringify({
              success: true,
              message: "Lead successfully added to Notion!",
            }),
            {
              headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
              },
            }
          );
        } else {
          // Notion API Error Response
          return new Response(
            JSON.stringify({
              success: false,
              message: `Notion Error: ${result.message || "Unknown error"}`,
            }),
            {
              status: 400,
              headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
              },
            }
          );
        }
      } catch (err) {
        // Internal Server Error Response
        return new Response(
          JSON.stringify({
            success: false,
            message: `Server Error: ${err.message}`,
          }),
          {
            status: 500,
            headers: {
              "Content-Type": "application/json",
              "Access-Control-Allow-Origin": "*",
            },
          }
        );
      }
    }

    return new Response("Method not allowed", { status: 405 });
  },
};
