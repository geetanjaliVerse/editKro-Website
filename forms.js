const emailForm = document.getElementById('email-form');
const msg = document.getElementById('email-msg');
const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_APPS_SCRIPT_ID/exec'; // REPLACE

emailForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  if (!email) return;
  msg.textContent = 'Sending...';
  try {
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'email', email })
    });
    const data = await res.json();
    if (data.status === 'success') {
      msg.textContent = 'Thanks — you are subscribed!';
      emailForm.reset();
    } else {
      msg.textContent = 'Sorry, something went wrong.';
    }
  } catch (err) {
    console.error(err);
    msg.textContent = 'Failed to send. Try again later.';
  }
});
