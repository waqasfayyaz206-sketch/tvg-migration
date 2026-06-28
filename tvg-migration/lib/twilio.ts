import twilio from 'twilio';

// WhatsApp notification helper — handoff brief Section 6 (lead flow).

function client() {
  return twilio(
    process.env.TWILIO_ACCOUNT_SID!,
    process.env.TWILIO_AUTH_TOKEN!,
  );
}

/** Send a WhatsApp message to a single number (E.164, e.g. +9715XXXXXXXX). */
export async function sendWhatsApp(to: string, body: string) {
  return client().messages.create({
    from: `whatsapp:${process.env.TWILIO_WA_NUMBER}`,
    to: `whatsapp:${to}`,
    body,
  });
}

/** Ping the whole TVG team group (comma-separated env list) about a new lead. */
export async function notifyTeam(body: string) {
  const numbers = (process.env.TVG_TEAM_WA_NUMBERS ?? '')
    .split(',')
    .map((n) => n.trim())
    .filter(Boolean);

  return Promise.allSettled(numbers.map((to) => sendWhatsApp(to, body)));
}
