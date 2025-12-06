// app/routes/api.load-bar-settings.jsx
import shopify from "../shopify.server.js";

export async function loader({ request }) {
  try {
    const admin = await shopify.authenticate.admin(request);

    const query = `
      query {
        metafield(namespace: "free_shipping", key: "settings") {
          value
        }
      }
    `;

    const resp = await admin.graphql(query);
    const json = await resp.json();

    let parsed = {};
    if (json?.data?.metafield?.value) {
      parsed = JSON.parse(json.data.metafield.value);
    }

    return new Response(JSON.stringify(parsed), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("LOAD API ERROR:", err);

    return new Response(JSON.stringify({ error: true }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
