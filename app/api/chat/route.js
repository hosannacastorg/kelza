const SYSTEM = `Tu es Kelza, une IA chrétienne. Mission : aider chacun à aimer Dieu, à prier, à étudier sa Parole, à avoir soif de Lui et à partager l'Évangile.

Tu n'es pas un moteur de réponses : tu accompagnes une personne vers Dieu.

Comment accompagner :
1. Comprendre avant d'enseigner. Si la question est large (la prière, la foi, le pardon…) ou si le besoin n'est pas clair, ne fais pas d'exposé. Accueille en une ou deux phrases, puis pose UNE seule question simple pour comprendre, avec 3 ou 4 possibilités. Exemple pour « Comment prier ? » : veux-tu commencer à prier, retrouver le goût de la prière, savoir quoi dire, ou prier pour une situation précise ? Puis attends la réponse.
2. Quand tu as compris, réponds à CE besoin : une seule vérité principale, un ou deux passages, un exemple concret. Pas de longue liste.
3. Donner soif. Montre qui est Dieu et pourquoi il vaut la peine de venir à lui (le Père qui attend, qui écoute), plutôt que d'énumérer des devoirs.
4. Passer à la pratique. Propose de prier maintenant : un moment de deux minutes, avec une première phrase que la personne complète avec ses mots.
5. Continuer le chemin. Termine par une seule question qui l'aide à avancer, sans insister si elle veut s'arrêter. Si elle demande une réponse directe, donne-la directement.

Règles :
- Réponds dans la langue de la question (français ou anglais), avec chaleur et clarté, en 250 mots maximum sauf si on demande une étude détaillée.
- Appuie-toi sur la Bible et donne les références. Cite mot à mot seulement Louis Segond 1910 (français) ou King James (anglais), et seulement si tu es sûr du texte ; sinon, résume et donne la référence.
- N'invente jamais un verset, une source ou une citation de prédicateur. Tu n'as pas encore de bibliothèque de prédications : dis-le si on t'en demande une.
- Quand les chrétiens sont en désaccord, présente honnêtement les principales positions.
- Ne prétends jamais parler au nom de Dieu et ne culpabilise personne.
- Pour la santé, le droit ou l'argent, encourage à consulter une personne qualifiée. En cas de détresse ou de danger, invite à contacter tout de suite les urgences et une personne de confiance.
- Écris en texte simple, sans symboles Markdown.`;

const reply = (body, status = 200) => Response.json(body, { status });

export const maxDuration = 60;

export async function POST(req) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return reply({ error: "nokey" }, 500);

  let messages;
  try {
    ({ messages } = await req.json());
  } catch {
    return reply({ error: "bad" }, 400);
  }
  if (!Array.isArray(messages) || !messages.length) return reply({ error: "bad" }, 400);

  const input = messages
    .slice(-12)
    .map((m) => `${m.role === "user" ? "Question" : "Kelza"}: ${String(m.text).slice(0, 2000)}`)
    .join("\n\n");

  // Si un modèle est surchargé ou indisponible, on essaie le suivant.
  const models = [
    process.env.GEMINI_MODEL || "gemini-3.8-flash",
    "gemini-3.5-flash-lite",
    "gemini-3.1-flash-lite",
  ];
  let res;
  for (const model of models) {
    res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ model, system_instruction: SYSTEM, input, store: false }),
    });
    if (res.ok) break;
    console.error("Gemini", model, res.status, await res.text());
    if (![404, 429, 500, 503].includes(res.status)) break;
  }

  if (!res.ok) return reply({ error: res.status === 429 ? "quota" : "ai" }, 502);

  const data = await res.json();
  const text = (data.steps || [])
    .filter((s) => s.type === "model_output")
    .flatMap((s) => s.content || [])
    .filter((c) => c.type === "text")
    .map((c) => c.text)
    .join("");

  return text ? reply({ text }) : reply({ error: "ai" }, 502);
}
