import './styles.scss';

const FOOTER_LINKS = [
  {
    img: 'https://github.com/ArickCodeGuy/ArickCodeGuy/blob/main/arick_code_guy_profile_picture.jpg?raw=true',
    alt: 'Author',
    link: 'https://github.com/ArickCodeGuy',
  },
  {
    img: 'https://github.com/ArickCodeGuy/ArickCodeGuy/blob/main/github.jpg?raw=true',
    alt: 'Github',
    link: 'https://github.com/ArickCodeGuy/figma-clone',
  },
] as { img: string; alt: string; link: string }[];

export function Footer() {
  return (
    <footer className="Footer banner">
      <div className="container">
        <div className="footer-links">
          {FOOTER_LINKS.map((i, k) => (
            <a href={i.link} target="_blank" className="footer-link" key={k}>
              <img className="footer-link__img" src={i.img} alt={i.alt} />
              <div>{i.alt}</div>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
