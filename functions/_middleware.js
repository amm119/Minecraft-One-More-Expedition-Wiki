// Injects the wiki master key into every HTML page before wiki-guard.js
// runs, so visitors are not prompted for the key on each visit.
//
// The key comes from the MASTER_KEY environment variable (Pages project
// settings). NOTE: anything injected into the page is visible in the page
// source, so this makes the guard's encryption cosmetic only. Remove the
// MASTER_KEY variable (or this file) to restore the key prompt.
export async function onRequest(context) {
  const response = await context.next();
  const key = context.env.MASTER_KEY;
  if (!key) return response;

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("text/html")) return response;

  const script =
    `<script>try{sessionStorage.setItem("ome_master_key",` +
    `${JSON.stringify(key)})}catch(e){}</script>`;

  return new HTMLRewriter()
    .on("head", {
      element(el) {
        el.prepend(script, { html: true });
      },
    })
    .transform(response);
}
