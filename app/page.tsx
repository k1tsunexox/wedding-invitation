const email = "darwindagami@gmail.com";
const rsvpDeadline = "February 26, 2027";
const rsvpSubject = "Wedding RSVP - Darwin & Ginalyn";
const rsvpBody = `Dear Darwin and Ginalyn,

We are happy to RSVP for your wedding.

Names of all attendees:

Food allergies or dietary restrictions:

`;

const rsvpLink = `mailto:${email}?subject=${encodeURIComponent(rsvpSubject)}&body=${encodeURIComponent(rsvpBody)}`;

const ceremonyMap =
  "https://www.google.com/maps/search/?api=1&query=Minor+Basilica+of+San+Sebastian+Manila";
const receptionMap =
  "https://www.google.com/maps/search/?api=1&query=Patio+Victoria+Intramuros+Manila";
const routeMap =
  "https://www.google.com/maps/dir/Minor+Basilica+of+San+Sebastian+and+Shrine+of+Our+Lady+of+Mount+Carmel+(Archdiocese+of+Manila),+Pasaje+del+Carmen+Street,+Quiapo,+Manila,+Metro+Manila,+Philippines/Patio+Victoria+Intramuros,+5435+General+Luna+Street,+Intramuros,+Manila,+Metro+Manila,+Philippines/data=!4m14!4m13!1m5!1m1!19sChIJG6WEGPjJlzMRQouYY2zJvYQ!2m2!1d120.9890595!2d14.5997001!1m5!1m1!19sChIJa7jiKCPKlzMRRPCdiBgJoX8!2m2!1d120.976907!2d14.5879754!3e0?entry=gemini&utm_source=gemini&utm_campaign=gem-default";

const schedule = [
  { time: "8:30 AM", title: "Guest arrival", detail: "Seating at the Basilica" },
  {
    time: "9:00 AM – 12:00 PM",
    title: "Wedding ceremony",
    detail: "Followed by post-ceremony photos",
  },
  {
    time: "12:00 PM – 12:30 PM",
    title: "Travel to Intramuros",
    detail: "From the Basilica to Patio Victoria",
  },
  {
    time: "12:30 PM onwards",
    title: "Reception & lunch",
    detail: "Wedding reception and lunch program",
  },
];

const colors = [
  { name: "Sage", value: "#a7ad8a" },
  { name: "Olive", value: "#747c54" },
  { name: "Warm nude", value: "#c6a58e" },
  { name: "Beige", value: "#d8cbb5" },
  { name: "Taupe", value: "#a99c8b" },
  { name: "Brown", value: "#745c4b" },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Darwin and Ginalyn, home">
          D <span>&</span> G
        </a>
        <nav aria-label="Main navigation">
          <a href="#details">The day</a>
          <a href="#palette">Attire</a>
          <a href="#rsvp">RSVP</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Together with their families</p>
            <h1 id="hero-title">
              Darwin
              <span className="ampersand">&</span>
              Ginalyn
            </h1>
            <p className="hero-invitation">joyfully invite you to celebrate their wedding</p>
            <div className="hero-rule" aria-hidden="true">
              <span />
              <span className="rule-diamond" />
              <span />
            </div>
            <p className="hero-date">Friday, March 26, 2027</p>
            <p className="hero-time">Ceremony begins at 9:00 in the morning</p>
            <a className="button button-dark" href="#details">
              Explore the celebration <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-note">a day to remember</p>
          <p className="hero-location">San Sebastian · Intramuros · Manila</p>
        </section>

        <section className="intro-band" aria-label="Invitation message">
          <span className="section-kicker">With love</span>
          <p>
            We can&apos;t wait to share this meaningful day with the people who make
            our lives so special. Your presence is the greatest gift.
          </p>
        </section>

        <section className="section details-section" id="details" aria-labelledby="details-title">
          <div className="section-heading">
            <p className="eyebrow">The celebration</p>
            <h2 id="details-title">A day, in good company</h2>
            <p className="section-lede">
              Friday, March 26, 2027 <span>·</span> Manila, Philippines
            </p>
          </div>

          <div className="schedule" aria-label="Schedule of events">
            {schedule.map((item, index) => (
              <article className="schedule-item" key={item.time}>
                <span className="schedule-index">0{index + 1}</span>
                <div>
                  <p className="schedule-time">{item.time}</p>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="venue-grid">
            <article className="venue-card venue-card-ceremony">
              <span className="card-kicker">The ceremony</span>
              <span className="venue-number" aria-hidden="true">01</span>
              <h3>Minor Basilica of San Sebastian</h3>
              <p className="venue-subtitle">
                Shrine of Our Lady of Mount Carmel
              </p>
              <p className="venue-address">Pasaje del Carmen St, Quiapo, Manila</p>
              <p className="parking-note">
                Limited parking is available inside the church compound. We
                recommend arriving by 8:30 AM.
              </p>
              <a className="text-link" href={ceremonyMap} target="_blank" rel="noreferrer">
                Open ceremony map <span aria-hidden="true">↗</span>
              </a>
            </article>

            <article className="venue-card venue-card-reception">
              <span className="card-kicker">The reception</span>
              <span className="venue-number" aria-hidden="true">02</span>
              <h3>Patio Victoria Intramuros</h3>
              <p className="venue-subtitle">Reception & lunch program</p>
              <p className="venue-address">5435 General Luna St, Intramuros, Manila</p>
              <p className="parking-note">
                Paid parking is available on-site, with additional public
                parking lots around Intramuros.
              </p>
              <a className="text-link" href={receptionMap} target="_blank" rel="noreferrer">
                Open reception map <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>

          <a className="travel-link" href={routeMap} target="_blank" rel="noreferrer">
            <span className="travel-icon" aria-hidden="true">↗</span>
            <span>
              <strong>From the Basilica to Patio Victoria</strong>
              <small>About 14 minutes · 4.4 km · View driving route</small>
            </span>
          </a>
        </section>

        <section className="palette-section" id="palette" aria-labelledby="palette-title">
          <div className="palette-content">
            <p className="eyebrow">What to wear</p>
            <h2 id="palette-title">Earthy, with a touch of warmth</h2>
            <p>
              We kindly invite you to dress in earthy and nude tones. Think
              sage or olive green, warm skin tones, beige, taupe, and brown.
            </p>
            <div className="swatches" aria-label="Suggested attire colors">
              {colors.map((color) => (
                <div className="swatch" key={color.name}>
                  <span className="swatch-color" style={{ backgroundColor: color.value }} />
                  <span>{color.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="palette-note">
            <span className="leaf-mark" aria-hidden="true">✳</span>
            <p>A little color inspiration for a day full of love.</p>
          </div>
        </section>

        <section className="rsvp-section" id="rsvp" aria-labelledby="rsvp-title">
          <div className="rsvp-heading">
            <p className="eyebrow">Save your seat</p>
            <h2 id="rsvp-title">Will you join us?</h2>
            <p>
              Kindly let us know by <strong>{rsvpDeadline}</strong>. Each
              invitation includes one additional guest, and children are
              welcome.
            </p>
            <a className="button button-light" href={rsvpLink}>
              RSVP by email <span aria-hidden="true">↗</span>
            </a>
            <p className="email-note">
              Please include the full names of everyone attending, including
              your +1 and any children.
            </p>
          </div>

          <div className="guest-notes">
            <article>
              <span className="note-number">01</span>
              <div>
                <h3>Food allergies & dietary needs</h3>
                <p>
                  Please include any food allergens or dietary restrictions for
                  you and your guests in your RSVP email. For urgent food
                  concerns closer to the wedding, contact Darwin at{" "}
                  <a href={`mailto:${email}`}>{email}</a>.
                </p>
              </div>
            </article>
            <article>
              <span className="note-number">02</span>
              <div>
                <h3>A note about pets</h3>
                <p>
                  To keep the celebration comfortable for everyone, pets are
                  not allowed at either venue.
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>With love, Darwin & Ginalyn</p>
        <a href="#home">Back to top ↑</a>
        <span>March 26, 2027 · Manila</span>
      </footer>
    </>
  );
}
