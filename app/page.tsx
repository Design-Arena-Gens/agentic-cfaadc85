import styles from "./page.module.css";

const featureItems = [
  {
    icon: "✨",
    title: "Une salutation élégante",
    description: "Offrez une expérience chaleureuse et moderne avec un design épuré."
  },
  {
    icon: "⚡",
    title: "Performances optimisées",
    description: "Basé sur Next.js 14 pour des chargements rapides et un rendu côté serveur."
  },
  {
    icon: "🌍",
    title: "Pensé pour le monde",
    description: "Prêt à être localisé et accessible partout, dès le premier jour."
  }
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <header className={styles.headlineGroup}>
          <h1 className={styles.headline}>Salut 👋</h1>
          <p className={styles.tagline}>
            Bienvenue sur votre nouvelle vitrine numérique. Une base raffinée pour imaginer la suite.
          </p>
        </header>

        <div className={styles.ctaGroup}>
          <a className={styles.primaryCta} href="#features">
            Découvrir
          </a>
          <a className={styles.secondaryCta} href="mailto:contact@example.com">
            Entrer en contact
          </a>
        </div>

        <ul className={styles.featureList} id="features">
          {featureItems.map((feature) => (
            <li key={feature.title} className={styles.featureItem}>
              <span aria-hidden className={styles.featureIcon}>
                {feature.icon}
              </span>
              <div>
                <strong>{feature.title}</strong>
                <p>{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
