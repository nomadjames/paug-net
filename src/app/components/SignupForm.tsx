export default function SignupForm() {
  return (
    <div className="signup-section">
      <h3>Get on the list</h3>
      <p>
        Updates on meetups, workshops, and Pittsburgh electronic music
        news. No spam. Unsubscribe whenever.
      </p>
      <form
        action="https://facebook.us13.list-manage.com/subscribe/post?u=bfc1fe92ac660f7667fbaa0f2&id=9b1cbf677a"
        method="post"
        className="signup-form"
        target="_blank"
      >
        <input
          type="email"
          name="EMAIL"
          placeholder="your@email.com"
          required
          aria-label="Email address"
        />
        {/* Mailchimp spam trap: real people never fill this in */}
        <div aria-hidden="true" style={{ position: "absolute", left: "-5000px" }}>
          <input
            type="text"
            name="b_bfc1fe92ac660f7667fbaa0f2_9b1cbf677a"
            tabIndex={-1}
            defaultValue=""
          />
        </div>
        <button type="submit" className="btn-neon">
          Subscribe
        </button>
      </form>
    </div>
  );
}
