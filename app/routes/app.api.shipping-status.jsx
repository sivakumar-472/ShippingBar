import shopify from "../shopify.server";

export async function loader({ request }) {
  try {
    const admin = await shopify.authenticate.admin(request);

    const query = `
      query {
        shop {
          metafield(namespace: "free_shipping", key: "settings") {
            value
          }
        }
      }
    `;

    const response = await admin.graphql(query);
    const result = await response.json();

    let data = {};
    try {
      data = JSON.parse(result.data.shop.metafield.value || "{}");
    } catch {
      data = {};
    }

    return new Response(JSON.stringify(data), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Shipping status error:", err);
    return new Response(JSON.stringify({ error: true }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
