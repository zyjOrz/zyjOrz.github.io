import { games, gamesIntro, SELF } from '../content';
import { pad2, stagger } from './format';
import Section from './Section';

// The Games section of the homepage: one banner per game, each opening the game.
export default function Games() {
  return (
    <Section
      id="games"
      index="07"
      title="Games"
      tag="Games"
      script="Come and play"
      bar="Developed by me"
      count={`Nº ${pad2(games.length)}`}
    >
      <p className="games-intro">{gamesIntro}</p>
      <ol className="pubs">
        {games.map((game, index) => (
          <li key={game.title} className="pub game" data-reveal="" style={stagger(index)}>
            <a
              href={game.href}
              target="_blank"
              rel="noopener noreferrer"
              className="game-banner"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img src={game.banner} alt="" width={1280} height={460} loading="lazy" decoding="async" />
            </a>

            <div className="pub-text">
              <p className="chips">
                <span className="chip chip-ink">{game.genre}</span>
              </p>
              <h3 className="pub-title">
                <a href={game.href} target="_blank" rel="noopener noreferrer">
                  {game.title}
                </a>
              </h3>
              <p className="pub-authors">
                Developed by <span className="pub-self">{SELF}</span>
              </p>
              <p className="pub-summary">{game.summary}</p>
              <p className="pub-links">
                <a href={game.href} target="_blank" rel="noopener noreferrer" className="chip-link">
                  Play<span className="sr-only"> {game.title}</span>
                  <span aria-hidden="true"> ↗</span>
                </a>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
