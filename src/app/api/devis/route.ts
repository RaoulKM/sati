// Réception des demandes de devis.
// À brancher sur un service d'e-mail (Resend, Brevo, SMTP…) pour transmettre
// la demande à infos@sati-sarl.com. Pour l'instant, la demande est validée puis journalisée.

const MAX = 2000;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide" }, { status: 400 });
  }

  const text = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, MAX) : "");
  const demande = {
    nom: text("nom"),
    entreprise: text("entreprise"),
    telephone: text("telephone"),
    email: text("email"),
    produit: text("produit"),
    cannelure: text("cannelure"),
    message: text("message"),
  };

  if (!demande.nom || !demande.telephone || !demande.message) {
    return Response.json({ error: "Nom, téléphone et message sont obligatoires." }, { status: 422 });
  }

  // TODO : envoyer la demande par e-mail à l'équipe commerciale SATI.
  console.info("[devis] nouvelle demande", demande);

  return Response.json({ ok: true });
}
