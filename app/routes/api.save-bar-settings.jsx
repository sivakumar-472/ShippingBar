import shopify from "../shopify.server";

export async function action({ request }) {
  try {
    const admin = await shopify.authenticate.admin(request);

    const incoming = await request.json();
    const valueString = JSON.stringify(incoming).replace(/"/g, '\\"');

    const mutation = `
      mutation {
        metafieldsSet(
          metafields: [{
            namespace: "free_shipping",
            key: "settings",
            type: "json",
            value: "${valueString}"
          }]
        ) {
          userErrors { field message }
        }
      }
    `;

    const response = await admin.graphql(mutation);
    const result = await response.json();

    return new Response(JSON.stringify(result), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("save error:", err);

    return new Response(JSON.stringify({ error: true, msg: err?.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
