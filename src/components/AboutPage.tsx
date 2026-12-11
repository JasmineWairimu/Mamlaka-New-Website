import { ArrowRight, BarChart3, Globe2, Network, ShieldCheck, Users } from 'lucide-react';
import { AboutHistoryTimeline } from './AboutHistoryTimeline';
import { YeraPageFlow } from './YeraPageFlow';
import { Reveal } from './Reveal';

const historyMilestones = [
  {
    year: '2019',
    title: 'Where it started',
    body: 'Mamlaka began in Nairobi with a simple question: why should Kenyan businesses rebuild payments for every partner they add?',
  },
  {
    year: '2021',
    title: 'First connections live',
    body: 'We connected mobile money and card rails into one operational hub, so early customers could launch without juggling multiple integrations.',
  },
  {
    year: '2023',
    title: 'Hub & Spoke launches',
    body: 'Collections, payouts, and developer tools on one platform built for African commerce.',
  },
  {
    year: '2025',
    title: 'Scaling with customers',
    body: 'Aggregators, platforms, and growing brands across East Africa on the same hub.',
  },
];

const teamMembers = [
  {
    name: 'Amina Wanjiku',
    role: 'Co-founder & CEO',
    bio: 'Fintech operator; led payment partnerships across Kenya and the region.',
    image:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  },
  {
    name: 'James Otieno',
    role: 'Co-founder & CTO',
    bio: 'Engineering lead building high-volume payment and reconciliation systems.',
    image:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  },
  {
    name: 'Grace Mwangi',
    role: 'Head of Partnerships',
    bio: 'Connects banks, telcos, and merchants to the hub with transparent relationships.',
    image:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  },
  {
    name: 'David Kamau',
    role: 'Head of Customer Success',
    bio: 'Guides customers from onboarding through scale with clear answers and fast resolution.',
    image:
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&h=400&w=400',
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: 'Trust first',
    body: 'Security, uptime, and honest status when something goes wrong.',
  },
  {
    icon: Globe2,
    title: 'Built locally',
    body: 'Mobile money, cards, and bank rails shaped by how the region pays.',
  },
  {
    icon: Users,
    title: 'People over tickets',
    body: 'Specialists who know your flow, not a faceless queue.',
  },
];

const missionPillars = [
  {
    icon: Network,
    title: 'One hub',
    body: 'Collections, payouts, and APIs on a single integration surface your teams can operate.',
  },
  {
    icon: BarChart3,
    title: 'Clear operations',
    body: 'Reconciliation, status, and settlement timing you can explain to finance and customers.',
  },
  {
    icon: Globe2,
    title: 'African scale',
    body: 'Local payment methods and partner rails built for how the region actually transacts.',
  },
];

const storyBullets = [
  'One merchant relationship instead of a patchwork of processors',
  'Real-time status and webhooks your ops and engineering teams can trust',
  'Reporting finance can close on without manual SMS or spreadsheet matching',
];

const heroImage =
  'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200';

const storyImage =
  'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&h=700&w=1000';

const heroStats = ['Since 2019', 'Hub & Spoke', 'East Africa'];

export function AboutPage() {
  return (
    <YeraPageFlow className="yera-about-page yera-industry-page">
      <section className="yera-industry-hero yera-about-hero" aria-labelledby="yera-about-title">
        <div
          className="yera-industry-hero-bg"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div className="yera-industry-hero-overlay yera-about-hero-overlay" aria-hidden="true" />
        <div className="container yera-industry-hero-layout yera-about-hero-layout">
          <Reveal>
            <div className="yera-industry-hero-copy">
              <h1 id="yera-about-title">
                Payment infrastructure
                <br />
                <span className="yera-industry-hero-accent">built for clarity.</span>
              </h1>
              <p className="yera-industry-hero-lede">
                Mamlaka Hub &amp; Spoke connects collections, payouts, and partner rails in one place, so African
                businesses and aggregators can scale without rebuilding for every method.
              </p>
              <div className="yera-industry-hero-actions">
                <a className="yera-btn yera-btn-primary" href="#onboarding">
                  Start onboarding <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className="yera-industry-back" href="#home">
                  Back to home
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <ul className="yera-industry-hero-stats yera-about-hero-stats" aria-label="Company highlights">
              {heroStats.map((stat) => (
                <li key={stat}>
                  <strong>{stat}</strong>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="yera-about-mission yera-flow-section yera-flow-tone-cream">
        <div className="container">
          <Reveal>
            <header className="yera-industry-section-head yera-industry-section-head--center yera-industry-section-head--wide">
              <h2>
                Hub &amp; Spoke is how we <span className="yera-gradient-text">connect Africa to pay.</span>
              </h2>
            </header>
          </Reveal>
          <div className="yera-about-mission-grid">
            {missionPillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={i * 50}>
                  <article className="yera-about-mission-card">
                    <span className="yera-about-mission-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={2.1} />
                    </span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="yera-about-story yera-flow-section yera-flow-tone-white" id="our-story">
        <div className="container">
          <article className="yera-about-story-row">
            <Reveal>
              <figure className="yera-about-story-figure">
                <img src={storyImage} alt="" loading="lazy" decoding="async" />
              </figure>
            </Reveal>
            <Reveal delay={80}>
              <div className="yera-about-story-copy">
                <h2>
                  Clarity is <span className="yera-gradient-text">everything.</span>
                </h2>
                <p>
                  Payment infrastructure was fragmented. Teams stitched together mobile money, cards, and bank transfers
                  with separate contracts and dashboards, and still struggled to explain what happened when something
                  failed.
                </p>
                <p>
                  Hub &amp; Spoke is our answer: one place to connect partners, launch products, and see every
                  transaction clearly.
                </p>
                <ul className="yera-about-story-list">
                  {storyBullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </article>
        </div>
      </section>

      <section className="yera-about-history yera-flow-section yera-flow-tone-cream" id="our-history">
        <div className="container yera-about-history-wrap">
          <Reveal>
            <header className="yera-industry-section-head yera-industry-section-head--center yera-industry-section-head--wide">
              <h2>
                Milestones on the way to <span className="yera-gradient-text">one hub.</span>
              </h2>
              <p className="yera-industry-section-lede">
                From a Nairobi idea to a platform serving customers across East Africa, each step added depth to the hub,
                not another patchwork integration.
              </p>
            </header>
          </Reveal>
          <AboutHistoryTimeline milestones={historyMilestones} />
        </div>
      </section>

      <section className="yera-about-team yera-flow-section yera-flow-tone-white" id="our-team">
        <div className="container">
          <Reveal>
            <header className="yera-industry-section-head yera-industry-section-head--center">
              <h2>
                The people behind <span className="yera-gradient-text">the hub.</span>
              </h2>
              <p className="yera-industry-section-lede">
                Product, engineering, partnerships, and customer success in Nairobi, working with customers across the
                region.
              </p>
            </header>
          </Reveal>

          <div className="yera-about-team-grid">
            {teamMembers.map((member, i) => (
              <Reveal key={member.name} delay={i * 60}>
                <article className="yera-about-team-card">
                  <figure className="yera-about-team-photo">
                    <img src={member.image} alt="" loading="lazy" decoding="async" />
                  </figure>
                  <div className="yera-about-team-body">
                    <h3>{member.name}</h3>
                    <p className="yera-about-team-role">{member.role}</p>
                    <p>{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="yera-about-values-section yera-flow-section yera-flow-tone-cream">
        <div className="container">
          <Reveal>
            <header className="yera-industry-section-head yera-industry-section-head--center">
              <h2>Values that guide every integration</h2>
            </header>
          </Reveal>
          <div className="yera-about-values-grid">
            {values.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 50}>
                  <article className="yera-about-value-card">
                    <span className="yera-about-value-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2.1} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </YeraPageFlow>
  );
}
