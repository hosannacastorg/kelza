const text = {
  fr: {
    other: { href: "/en/parcours", label: "English" },
    motto: "Avoir soif de Dieu",
    mission:
      "Aider chacun à aimer Dieu, à prier, à étudier sa Parole, à avoir soif de Lui et à partager l'Évangile, pour la joie du Père.",
    today: "Le parcours du jour",
    verse:
      "« Comme une biche soupire après des courants d'eau, ainsi mon âme soupire après toi, ô Dieu ! Mon âme a soif de Dieu, du Dieu vivant. »",
    ref: "Psaume 42.2-3 (Louis Segond 1910)",
    steps: [
      ["Lire", "Ouvre ta Bible et lis le Psaume 42 en entier, lentement."],
      ["Méditer", "Qu'est-ce que ce psaume te montre sur Dieu ? De quoi ton âme a-t-elle soif ?"],
      ["Prier", "Parle à Dieu avec tes propres mots : adore-le, dis-lui ta soif, remercie-le."],
      ["Obéir", "Choisis un geste concret à vivre aujourd'hui."],
      ["Témoigner", "Prie pour une personne, puis bénis-la par une parole ou un geste."],
    ],
    end: "Maintenant, pose ton téléphone et reste un moment en silence devant Dieu.",
  },
  en: {
    other: { href: "/fr/parcours", label: "Français" },
    motto: "Thirst for God",
    mission:
      "Helping people love God, pray, study His Word, thirst for Him and share the Gospel, for the Father's joy.",
    today: "Today's path",
    verse:
      "“As the hart panteth after the water brooks, so panteth my soul after thee, O God. My soul thirsteth for God, for the living God.”",
    ref: "Psalm 42:1-2 (King James Version)",
    steps: [
      ["Read", "Open your Bible and read the whole of Psalm 42, slowly."],
      ["Meditate", "What does this psalm show you about God? What is your soul thirsty for?"],
      ["Pray", "Talk to God in your own words: worship Him, tell Him your thirst, thank Him."],
      ["Obey", "Choose one concrete thing to live out today."],
      ["Witness", "Pray for one person, then bless them with a word or a deed."],
    ],
    end: "Now put your phone down and be still before God for a while.",
  },
};

export default async function Home({ params }) {
  const { locale } = await params;
  const t = text[locale];
  return (
    <main>
      <nav>
        <a href={`/${locale}`}>← Kelza</a>{" · "}
        <a href={t.other.href}>{t.other.label}</a>
      </nav>
      <header>
        <h1>Kelza</h1>
        <p className="motto">{t.motto}</p>
        <p>{t.mission}</p>
      </header>
      <blockquote>
        <p>{t.verse}</p>
        <cite>{t.ref}</cite>
      </blockquote>
      <h2>{t.today}</h2>
      <ol>
        {t.steps.map(([name, body]) => (
          <li key={name}>
            <h3>{name}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <p className="end">{t.end}</p>
    </main>
  );
}
