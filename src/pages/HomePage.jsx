import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import growth from '../blocks/films/growth.mp4';
import grown from '../blocks/films/growth.webp';
import GuideList from '../components/GuideList';
import { Arrow, Columns, Picture, Section, Title, calm, rich } from '../components/parts';
import { FACTS, HOME_STEPS } from '../data/copy';
import { GUIDES } from '../data/guides';

// The film behind the first lines: blocks grow into columns once, then the picture stands still.
// Where a film is not wanted or cannot play, its last picture shows right away.
function Growth() {
  const film = useRef(null);
  const [state, setState] = useState('empty');
  useEffect(() => {
    let gone = false;
    let url = '';
    const showStill = () => gone || setState('still');
    if (calm() || navigator.connection?.saveData) {
      showStill();
      return undefined;
    }
    // The whole film loads first, so that a slow line can't stop it half way.
    fetch(growth)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(r.statusText))))
      .then((file) => {
        if (gone) return undefined;
        url = URL.createObjectURL(file);
        film.current.src = url;
        film.current.muted = true;
        return film.current.play();
      })
      .catch(showStill);
    return () => {
      gone = true;
      URL.revokeObjectURL(url);
    };
  }, []);

  const still = <img src={grown} alt="" className="growth is-live" />;
  if (state === 'still') return still;
  return (
    <>
      {state === 'done' && still /* stays, even if the browser lets go of the film later */}
      <video
        ref={film}
        className={`growth ${state === 'empty' ? '' : 'is-live'}`}
        onLoadedData={() => setState('live')}
        onEnded={() => setState('done')}
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
      />
    </>
  );
}

function Areas() {
  const [picked, setPicked] = useState(0);
  return (
    <Section ground="paper" className="areas">
      <div>
        <Title>Five areas that keep a business running *well*</Title>
        <p className="lead">
          Our education covers five practical areas. Each one has a short guide that you can read
          right now.
        </p>
        <GuideList picked={picked} onPick={setPicked} />
      </div>
      <Picture name={GUIDES[picked].picture} tone="day" />
    </Section>
  );
}

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <Growth />
        <div className="wrap">
          <Title as="h1">Take control of _your_ business</Title>
          <p>
            Training, coaching and practical guidance for businesses that want to follow their
            numbers, organize their work and grow with confidence.
          </p>
          <div className="buttons">
            <Link to="/join" className="btn btn--main">
              Join now
            </Link>
            <Link to="/how-it-works" className="btn btn--line">
              See how it works
            </Link>
          </div>
        </div>
      </section>

      <section className="facts">
        <dl className="wrap">
          {FACTS.map(([value, text]) => (
            <div key={value}>
              <dt>{rich(value)}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section className="split thrive">
        <Picture name="palm" />
        <div className="copy">
          <Title>Here to help *you* thrive</Title>
          <Title as="p" className="statement">
            After a decade of personal and professional experience, we founded *Palm Consult* to
            educate businesses and help them grow.
          </Title>
          <p>
            Our comprehensive, guided resources give you the knowledge and renewed confidence to
            move yours forward.
          </p>
          <Link to="/about" className="btn btn--line">
            More about us
          </Link>
        </div>
      </Section>

      <Areas />

      <Section className="ways">
        <Title>Two services, *one direction*</Title>
        <p className="lead">
          Training gives you the knowledge. Customer care helps you put it to work in your own
          business.
        </p>
        <Link to="/services/training-xalc2" className="panel way">
          <h3>Training courses</h3>
          <p>
            More than 200 recorded lessons, with short quizzes along the way and a full interactive
            test at the end of each course.
          </p>
          <span className="more">
            See the courses
            <Arrow />
          </span>
          <Picture name="video" />
        </Link>
        <Link to="/services/coaching-npxcw" className="panel way">
          <h3>24/7 customer care</h3>
          <p>
            {rich(
              'Weekly 1-on-1 coaching, a dedicated account specialist and help with planning the future of your business.'
            )}
          </p>
          <span className="more">
            See how we support you
            <Arrow />
          </span>
          <Picture name="dial" />
        </Link>
      </Section>

      <Columns
        look="numbered"
        title="From first goal to *steady growth*"
        lead="Every business is different, and so is the path it takes."
        items={HOME_STEPS}
      />

      <Section ground="band" className="partner">
        <div className="partner-words">
          <h3>Partner with an industry expert</h3>
          <Title>
            Business can be daunting, whether you are just starting out or have years behind you.
          </Title>
          <p className="reply">We&rsquo;ll guide you through it.</p>
          <p>
            A new business meets questions it has never had to answer. An established one can
            outgrow the answers it has always relied on. In both cases, an expert at your side
            helps you see the situation clearly and choose your next step.
          </p>
        </div>
        <Picture name="join" />
      </Section>

      <Section ground="paper" className="who">
        <div>
          <Title>For the first step, and for *the next one*</Title>
          <p className="lead">
            Some businesses begin with an idea. Others have years of experience behind them. Both
            move forward with a clear goal.
          </p>
          <Link to="/who-we-help" className="btn btn--line">
            See who we help
          </Link>
        </div>
        <div>
          <Picture name="one" tone="day" />
          <h3>New businesses</h3>
          <p>
            You have an idea and the drive to make it work. We help you learn the fundamentals in a
            sensible order.
          </p>
        </div>
        <div>
          <Picture name="four" tone="day" />
          <h3>Established businesses</h3>
          <p>
            You have experience, and a feeling that more is possible. We help you take a fresh look
            and move past your current limits.
          </p>
        </div>
      </Section>

      <Section className="split closing">
        <div className="copy">
          <Title>Let&rsquo;s build a *bigger, stronger* business</Title>
          <p className="lead">We&rsquo;ll be with you at every step.</p>
          <Link to="/join" className="btn btn--main">
            Join now
          </Link>
        </div>
        <Picture name="peak" />
      </Section>
    </main>
  );
}
