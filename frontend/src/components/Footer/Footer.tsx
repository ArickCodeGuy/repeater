import './styles.scss';

const FOOTER_LINKS = [
  {
    img: 'author.webp',
    alt: 'Author',
    link: 'https://github.com/ArickCodeGuy',
  },
  {
    img: 'github.webp',
    alt: 'Github',
    link: 'https://github.com/ArickCodeGuy/repeater',
  },
] as {
  /** File in `public/images/`: 100×100 WebP */
  img: string;
  alt: string;
  link: string;
}[];

export function Footer() {
  return (
    <footer className="Footer banner">
      <div className="container">
        <div className="footer-links">
          {FOOTER_LINKS.map((i, k) => (
            <a href={i.link} target="_blank" className="footer-link" key={k}>
              <img
                className="footer-link__img"
                src={`${import.meta.env.BASE_URL}images/${i.img}`}
                alt={i.alt}
                width={40}
                height={40}
              />
              <div>{i.alt}</div>
            </a>
          ))}
        </div>
        <div className="footer-version">v{__APP_VERSION__}</div>
      </div>
    </footer>
  );
}
