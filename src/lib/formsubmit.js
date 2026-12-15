// Sends a form to an email address through FormSubmit (https://formsubmit.co, free, no account).
// The first message sent to a new address triggers an "Activate Form" email to that inbox;
// nothing is delivered until that link is clicked once.
export async function sendToEmail(to, fields) {
  const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _template: 'table', _captcha: 'false', ...fields }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || String(json.success) !== 'true') {
    throw new Error(json.message || `Form not sent (${res.status})`);
  }
  return json;
}
