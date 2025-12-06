// import shopify from "../shopify.server.js";

// export async function loader({ request }) {
//   try {
//     const admin = await shopify.authenticate.admin(request);

//     const query = `
//       query {
//         shop {
//           metafield(namespace: "free_shipping", key: "settings") {
//             value
//           }
//         }
//       }
//     `;

//     const response = await admin.graphql(query);
//     const raw = await response.json();

//     let parsed = {};

//     if (raw?.data?.shop?.metafield?.value) {
//       try {
//         parsed = JSON.parse(raw.data.shop.metafield.value);
//       } catch {
//         parsed = {};
//       }
//     }

//     return new Response(JSON.stringify(parsed), {
//       headers: { "Content-Type": "application/json" },
//     });
//   } catch (err) {
//     console.error("Status API error:", err);

//     return new Response(JSON.stringify({ error: true }), {
//       status: 500,
//       headers: { "Content-Type": "application/json" },
//     });
//   }
// }
