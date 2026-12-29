# KUJO in the Essence Browser — add-on road

KUJO is a choice-based add-on. The Essence Browser can keep its bare
rolling-chassis core and turn KUJO on or off without changing the
browser's own dependencies.

## Add it

Add an option to the Essence Browser that embeds KUJO in a side panel,
tab, or sheet:

```html
<iframe
  src="https://minty-moe-d9aw--preview.freemilk.app/?addon=1"
  title="KUJO"
  style="width:100%;height:100%;border:0"
></iframe>
```

The `?addon=1` flag hides KUJO's own sidebar and top bar so only the
conversation and composer fill the add-on panel.

## Talk to it

The browser can send the page or selected text into KUJO with
`postMessage`:

```js
frame.contentWindow.postMessage({ type: 'kujo:context', text: selectedText }, '*');
frame.contentWindow.postMessage({ type: 'kujo:ask', text: 'Explain this page' }, '*');
frame.contentWindow.postMessage({ type: 'kujo:clear' }, '*');
```

KUJO answers back to the parent window:

```js
window.addEventListener('message', (event) => {
  if (event.data?.type === 'kujo:ready') { /* add-on is loaded */ }
  if (event.data?.type === 'kujo:reply') { /* { text, sources } */ }
});
```

Context sent with `kujo:context` appears as a chip above KUJO's composer
and travels with the next message as an attached text file named
"Essence Browser context". The Captain can remove the chip before
sending. The add-on is optional and stays off until the browser turns it
on.

## What the browser needs

- A panel or tab that can host an `<iframe>`.
- Nothing else. KUJO carries its own library, workspace, runner, and
  services inside the embedded page. If the browser's CSP blocks frames,
  allow this preview origin in `frame-src`.
