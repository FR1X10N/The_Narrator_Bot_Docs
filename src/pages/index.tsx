import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home() {
  return (
    <Layout description="Documentation for The Narrator, a Discord moderation bot.">
      <main className="home">
        <header className="home-hero">
          <div className="container">
            <p className="home-brand">DreamInMadness</p>
            <h1>The Narrator</h1>
            <p className="home-intro">
              A Discord moderation bot. Explore its message filters, automated
              actions, and staff exemptions.
            </p>
            <Link className="button button--primary button--lg" to="/docs/overview">
              Read the documentation
            </Link>
          </div>
        </header>
        <section className="container home-links" aria-label="Explore the documentation">
          <Link to="/docs/moderation"><h2>Moderation</h2><p>Spam, repeated messages, invites, mentions, and text moderation.</p></Link>
          <Link to="/docs/feature-status"><h2>Feature status</h2><p>See which proposals still need confirmation.</p></Link>
          <Link to="/docs/privacy"><h2>Privacy</h2><p>Read what is known about message processing and what remains to be verified.</p></Link>
        </section>
      </main>
    </Layout>
  );
}
