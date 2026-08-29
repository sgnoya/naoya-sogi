const links = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=5qqg2eYAAAAJ" },
  { label: "DBLP", href: "https://dblp.org/pid/220/5672.html" },
  { label: "GitHub", href: "https://github.com/NEC-N-SOGI" },
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="wordmark" href="#top">Naoya Sogi</a>
        <nav aria-label="Primary navigation">
          <a href="#about">About</a>
        </nav>
      </header>

      <div className="page" id="top">
        <aside className="sidebar">
          <h1>Naoya Sogi</h1>
          <p className="nameJa" lang="ja">枌 尚弥</p>
          <p className="role">
            Researcher<br />
            <a className="affiliationLink" href="https://www.nec.com/en/global/rd/" target="_blank" rel="noreferrer">
              NEC Corporation<span aria-hidden="true">↗</span>
            </a>
          </p>
          <p className="location">Kanagawa, Japan</p>

          <nav className="profileLinks" aria-label="Academic profiles and contact">
            {links.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                {link.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
            <span className="profileEmail">naoya-sogi{"<at-mark>"}nec.com</span>
          </nav>
        </aside>

        <div className="content">
          <section className="intro" id="about" aria-labelledby="about-heading">
            <p className="kicker">Computer Vision · Vision–Language Models</p>
            <h2 id="about-heading">About</h2>
            <div className="prose">
              <p>
                I am a researcher at NEC Corporation in Kanagawa, working on computer
                vision and vision–language models. I received my Ph.D. in Engineering
                from the University of Tsukuba in 2022, where I was a member of the{" "}
                <a className="inlineLink" href="https://en.home.cvlab.cs.tsukuba.ac.jp/" target="_blank" rel="noreferrer">
                  Computer Vision Laboratory
                </a>.
              </p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
