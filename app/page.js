import CardGrid from "@/components/CardGrid";
import Nav from "@/components/Nav";
import Section from "@/components/Section";

const topics = [
  {
    title: "What Dementia Looks Like When You Are a Child",
    description:
      "A personal perspective on watching dementia reshape a parent-child relationship and what young people need from adults around them."
  },
  {
    title: "The Hidden Reality of Younger Onset Dementia",
    description:
      "Why frontotemporal degeneration is often misunderstood, what families face in real time, and how earlier recognition can reduce harm."
  },
  {
    title: "Living With Genetic Risk and Choosing Purpose Anyway",
    description:
      "Navigating life with C9orf72 risk, uncertainty about the future, and practical ways purpose-driven advocacy can move fear into action."
  },
  {
    title: "Young Caregivers Are the Invisible Frontline of Dementia Care",
    description:
      "How children, teens, and young adults are affected by caregiving roles, and what systems can do to better acknowledge and support them."
  }
];

const experience = [
  "AFTD Hope Rising keynote speaker",
  "AFTD conference panel discussions",
  "University of South Carolina genetic counseling class",
  "All Home Care Matters podcast",
  "ABC World News Tonight with David Muir",
  "Babson Men's Basketball AFTD Awareness Game"
];

const audiences = [
  "Universities",
  "Medical schools",
  "Genetic counseling programs",
  "Healthcare conferences",
  "Caregiver organizations",
  "Podcasts and media",
  "Advocacy and nonprofit events"
];

const testimonials = [
  {
    quote:
      "Spencer connected immediately with our audience. His message was deeply human, clear, and exactly what our community needed.",
    name: "Event Organizer",
    role: "Conference Program Team"
  },
  {
    quote:
      "His perspective on younger-onset dementia and family impact gave our students practical insight they could carry into clinical work.",
    name: "Faculty Host",
    role: "University Health Program"
  }
];

const contact = {
  email: "you@example.com",
  linkedInUrl: "https://www.linkedin.com",
  linkedInLabel: "linkedin.com/in/spencercline",
  speakerReelUrl: "#",
  speakerReelLabel: "Add reel link"
};

export default function HomePage() {
  return (
    <main id="top">
      <Nav />

      <section className="hero section">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Speaker Website</p>
            <h1>Spencer Cline</h1>
            <p className="hero-subtitle">
              Speaker, AFTD Ambassador, and Advocate for Families Facing
              Frontotemporal Degeneration
            </p>
            <p className="hero-description">
              I speak about growing up with a parent with FTD, living with
              C9orf72 genetic risk, young caregiving, and why earlier awareness
              can change lives.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#book">
                Book Spencer to Speak
              </a>
              <a className="btn btn-secondary" href="#topics">
                View Speaking Topics
              </a>
            </div>
          </div>
          <aside className="profile-card" aria-label="Speaker photo placeholder">
            <div className="photo-placeholder">Professional Speaking Photo</div>
            <p className="profile-caption">
              AFTD Ambassador for Georgia, advocate, and national speaker on
              younger-onset dementia and family impact.
            </p>
          </aside>
        </div>
      </section>

      <Section
        id="about"
        eyebrow="About"
        title="A Voice Rooted in Lived Experience"
        intro="Spencer Cline is an AFTD Ambassador for the State of Georgia, speaker, and advocate for families affected by frontotemporal degeneration."
      >
        <p className="single-column-copy">
          Spencer grew up with a father living with behavioral variant FTD caused
          by the C9orf72 genetic mutation. Because of that mutation, Spencer and
          his siblings each carry a 50 percent risk of FTD or ALS. He has turned
          that uncertainty into purposeful advocacy through public speaking,
          fundraising, awareness events, and cycling across the United States to
          raise awareness for FTD. He speaks to help professionals, caregivers,
          and communities better understand the real human impact of disease and
          the urgency of earlier awareness.
        </p>
      </Section>

      <Section
        id="why"
        eyebrow="Why This Matters"
        title="Dementia's Impact Reaches Far Beyond What Most People Expect"
      >
        <div className="highlight-box">
          <p>
            Dementia does not only affect older adults. FTD can affect people in
            the prime of life, disrupting careers, parenting, finances, and
            family stability at once.
          </p>
          <p>
            Children, teens, and young adult family members are often overlooked
            in the caregiving conversation, even when they are carrying emotional
            and practical responsibilities every day.
          </p>
        </div>
      </Section>

      <Section
        id="topics"
        eyebrow="Speaking Topics"
        title="Talks That Inform, Humanize, and Mobilize"
      >
        <CardGrid items={topics} />
      </Section>

      <Section
        id="experience"
        eyebrow="Past Speaking and Media"
        title="Selected Experience"
      >
        <ul className="experience-grid" aria-label="Past speaking and media">
          {experience.map((item) => (
            <li key={item} className="experience-item">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="audiences"
        eyebrow="Audience Fit"
        title="Ideal Audiences"
      >
        <ul className="audience-list" aria-label="Ideal audiences">
          {audiences.map((audience) => (
            <li key={audience}>{audience}</li>
          ))}
        </ul>
      </Section>

      <Section
        id="testimonials"
        eyebrow="Testimonials"
        title="What Hosts and Organizers Often Value"
      >
        <div className="testimonial-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="testimonial-card">
              <p className="quote">"{testimonial.quote}"</p>
              <p className="testimonial-name">{testimonial.name}</p>
              <p className="testimonial-role">{testimonial.role}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="book"
        eyebrow="Booking"
        title="Bring Spencer's Story to Your Audience"
        intro="Reach out for keynotes, panels, classroom talks, podcast interviews, and advocacy events."
      >
        <div className="booking-grid">
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" autoComplete="name" />

            <label htmlFor="organization">Organization</label>
            <input
              id="organization"
              name="organization"
              type="text"
              autoComplete="organization"
            />

            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" />

            <label htmlFor="eventType">Event type</label>
            <input id="eventType" name="eventType" type="text" />

            <label htmlFor="eventDate">Event date</label>
            <input id="eventDate" name="eventDate" type="date" />

            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} />

            <button type="submit" className="btn btn-primary">
              Send Speaking Inquiry
            </button>
          </form>

          <aside className="contact-aside">
            <h3>Direct Contact</h3>
            <p>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <p>
              <strong>LinkedIn:</strong>{" "}
              <a href={contact.linkedInUrl} target="_blank" rel="noreferrer">
                {contact.linkedInLabel}
              </a>
            </p>
            <p>
              <strong>Speaker Reel:</strong>{" "}
              <a href={contact.speakerReelUrl} aria-label="Speaker reel placeholder link">
                {contact.speakerReelLabel}
              </a>
            </p>
            <p className="muted">
              Replace these placeholders with your preferred booking contact
              details.
            </p>
          </aside>
        </div>
      </Section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-name">Spencer Cline</p>
          <p className="footer-mission">
            Advancing awareness, support, and earlier understanding for families
            facing FTD.
          </p>
          <p className="footer-links">
            <a href={`mailto:${contact.email}`}>Email</a>
            <span aria-hidden="true">-</span>
            <a href={contact.linkedInUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
