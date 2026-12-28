import type { Metadata } from 'next';
import { Fragment } from 'react';
import { Lato } from 'next/font/google';
import { versioned } from '../asset';
import CopyEmail from '../components/CopyEmail';
import { amount } from '../components/format';
import {
  allPapers,
  authorLinks,
  bio,
  education,
  experience,
  honors,
  miscellaneous,
  news,
  profile,
  selectedPapers,
  SELF,
  type Publication,
} from '../content';
import PaperLists from './PaperLists';
import './classic.css';

// The plain one-column homepage, in the manner of Jon Barron's template:
// Lato, 800px wide, blue links, bracketed dates, figure-left paper rows.
const lato = Lato({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-lato',
});

export const metadata: Metadata = {
  title: 'Yujia Zeng',
  description:
    'Yujia Zeng is an undergraduate at USTC and a visiting scholar at UC Berkeley, working on robotics and computer vision.',
  alternates: { canonical: '/classic' },
};

// Co-authors with a known homepage are links, as in the template; the site
// owner stays bold and unlinked.
function Authors({ names }: { names: string[] }) {
  return (
    <>
      {names.map((entry, index) => {
        const equal = entry.endsWith('*');
        const name = equal ? entry.slice(0, -1) : entry;
        const href = name === SELF ? undefined : authorLinks[name];
        return (
          <Fragment key={name}>
            {index > 0 ? ', ' : null}
            {name === SELF ? (
              <strong>{name}</strong>
            ) : href ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            ) : (
              name
            )}
            {equal ? '*' : null}
          </Fragment>
        );
      })}
    </>
  );
}

function PaperRow({ paper }: { paper: Publication }) {
  const primary = paper.links.find((link) => link.label === 'Project page') ?? paper.links[0];
  return (
    <article className="classic-paper">
      {paper.image && primary ? (
        <a href={primary.href} target="_blank" rel="noopener noreferrer" className="classic-figure" tabIndex={-1} aria-hidden="true">
          <img src={paper.image} alt="" loading="lazy" decoding="async" />
        </a>
      ) : paper.image ? (
        <div className="classic-figure" aria-hidden="true">
          <img src={paper.image} alt="" loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className="classic-figure classic-figure-pending" aria-hidden="true">
          Figure coming soon
        </div>
      )}
      <div>
        <h3>
          {primary ? (
            <a href={primary.href} target="_blank" rel="noopener noreferrer">
              {paper.title}
            </a>
          ) : (
            paper.title
          )}
        </h3>
        <p>
          <Authors names={paper.authors} />
        </p>
        {/* Venue (with location and award) on one line; a status such as
            "Under review" on its own line below, or alone when there is no venue. */}
        <p>
          {paper.venue ? (
            <>
              <em title={paper.venueDetail}>{paper.venue}</em>
              {paper.location ? <>, {paper.location}</> : null}
              {paper.highlight ? (
                <>
                  , <strong className="classic-award">{paper.highlight}</strong>
                </>
              ) : null}
            </>
          ) : null}
          {paper.venue && paper.status ? <br /> : null}
          {paper.status ? <em>{paper.status}</em> : null}
        </p>
        {paper.links.length ? (
          <p className="classic-paper-links">
            {paper.links.map((link, index) => (
              <Fragment key={link.label}>
                {index > 0 ? ' / ' : null}
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label.toLowerCase()}
                </a>
              </Fragment>
            ))}
          </p>
        ) : null}
        <p className="classic-summary">{paper.summary}</p>
      </div>
    </article>
  );
}

export default function ClassicPage() {
  return (
    <div className={`classic ${lato.variable}`}>
      <main className="classic-page">
        <section className="classic-intro" aria-labelledby="classic-name">
          <div className="classic-intro-text">
            <h1 id="classic-name">{profile.name}</h1>
            <div className="classic-bio">{bio}</div>
            <p className="classic-links">
              <CopyEmail parts={profile.email.split('@')} />
              {profile.links.map((link) => (
                <Fragment key={link.label}>
                  <span className="classic-bar" aria-hidden="true">
                    |
                  </span>
                  <a href={versioned(link.href)} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </Fragment>
              ))}
            </p>
            <p className="classic-switch">
              <a href="/">View the illustrated homepage</a>
            </p>
          </div>
          <div className="classic-photo">
            <img src={versioned('/photo.jpg')} alt={`Photo of ${profile.name}`} width={1420} height={1920} />
          </div>
        </section>

        <section aria-labelledby="classic-news">
          <h2 id="classic-news">News</h2>
          <ul className="classic-news">
            {news.map((item, index) => (
              <li key={`${item.date}-${index}`}>
                <span className="classic-date">[{item.date}]</span> {item.plain ?? item.body}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="classic-research">
          <PaperLists
            selected={selectedPapers.map((paper) => (
              <PaperRow key={paper.title} paper={paper} />
            ))}
            all={allPapers.map((paper) => (
              <PaperRow key={paper.title} paper={paper} />
            ))}
          />
        </section>

        <section aria-labelledby="classic-experience">
          <h2 id="classic-experience">Experience</h2>
          {/* Each entry with its institution's logo in a column on the left. */}
          <ul className="classic-orgs">
            {experience.map((entry) => (
              <li key={`${entry.org}-${entry.period}`}>
                <span className="classic-org-logo" aria-hidden="true">
                  {entry.logo ? <img src={entry.logo} alt="" width={128} height={128} loading="lazy" decoding="async" /> : null}
                </span>
                <div>
                  <strong>{entry.org}</strong>, {entry.role}
                  {entry.place ? <>, {entry.place}</> : null}
                  <span className="classic-when"> · {entry.period}</span>
                  {entry.note ? <span className="classic-sub">{entry.note}</span> : null}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="classic-education">
          <h2 id="classic-education">Education</h2>
          <ul className="classic-list">
            {education.map((entry) => (
              <li key={entry.org}>
                <strong>{entry.org}</strong>, {entry.role}
                <span className="classic-when"> · {entry.period}</span>
                {entry.note ? <span className="classic-sub">{entry.note}</span> : null}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="classic-awards">
          <h2 id="classic-awards">Awards</h2>
          <ul className="classic-list">
            {honors.map((item) => {
              // Award amounts are left out on this page.
              const [, rest] = amount(item.detail);
              return (
                <li key={item.title}>
                  {item.title}
                  {rest ? <span className="classic-note">, {rest.split(' · ').join(', ')}</span> : null}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="classic-misc">
          <h2 id="classic-misc">Service and Miscellaneous</h2>
          <ul className="classic-list">
            {miscellaneous.map((group) => (
              <li key={group.label}>
                <strong>{group.label}:</strong>{' '}
                {group.items.map((item, index) => (
                  <Fragment key={index}>
                    {index > 0 ? ' ' : null}
                    {item}
                  </Fragment>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <footer className="classic-footer">
          <a href="/">Illustrated homepage</a>
          <span aria-hidden="true"> · </span>
          Layout after{' '}
          <a href="https://jonbarron.info/" target="_blank" rel="noopener noreferrer">
            Jon Barron’s website
          </a>
          .
        </footer>
      </main>
    </div>
  );
}
