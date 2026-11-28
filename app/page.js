import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="tiny-line" /> A LITTLE ORDER, BEAUTIFULLY KEPT
          </p>
          <h1>
            Every stitch.
            <br />
            Every order.
            <br />
            <em>In place.</em>
          </h1>
          <p className="hero-description">
            From the first measurement to the final seam. Keep every customer,
            every garment, and every due day in one thoughtful order book.
          </p>
          <Link className="button primary" href="/orders">
            Open the order book <span aria-hidden="true">↗</span>
          </Link>
          <p className="hero-note">
            Less searching for slips. More time for the craft.
          </p>
        </div>
        <div
          className="atelier-art"
          role="img"
          aria-label="Illustration of a carefully stitched green kurta hanging in the atelier"
        >
          <span className="art-label">THE ART OF MAKING</span>
          <svg viewBox="0 0 420 410" fill="none" aria-hidden="true">
            <path
              d="M66 91H354M88 80v22M332 80v22"
              stroke="#b2c7ad"
              strokeWidth="2"
            />
            <path
              d="M210 91v26m0-26c0-18 22-16 22-2 0 9-13 12-22 28"
              stroke="#e4b871"
              strokeWidth="3"
            />
            <path
              d="m210 117-91 43h182l-91-43Z"
              stroke="#e4b871"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="m161 150-39 14-49 91 41 20 36-57-9 164h138l-9-164 36 57 41-20-49-91-39-14-20 19h-28l-20-19Z"
              fill="#dce6ce"
              stroke="#b5c7a5"
              strokeWidth="2"
            />
            <path
              d="m190 152 20 21 20-21M210 173v65m-63 132h126M88 252l24 12m197 0 24-12"
              stroke="#679276"
              strokeWidth="2"
              strokeDasharray="4 5"
            />
            <path
              d="M235 222h28v29c-9 10-19 10-28 0v-29Z"
              stroke="#679276"
              strokeWidth="2"
            />
            <circle cx="215" cy="190" r="2" fill="#679276" />
            <circle cx="215" cy="206" r="2" fill="#679276" />
            <circle cx="215" cy="222" r="2" fill="#679276" />
            <path
              d="M47 348c-23-49 0-72 18-57 23 18-35 46-29 75 7 28 50 16 50-5"
              stroke="#e4b871"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
          </svg>
          <span className="art-caption">
            Measured with precision. Finished with care.
          </span>
          <span className="art-stamp">
            B<span>EST. IN THE BAZAAR</span>
          </span>
        </div>
      </section>
      <section className="craft-strip" aria-label="Our process">
        <div>
          <span>01</span>
          <h2>Keep the details</h2>
          <p>A name, a garment, a promise.</p>
        </div>
        <div>
          <span>02</span>
          <h2>Know what is due</h2>
          <p>Every delivery day, accounted for.</p>
        </div>
        <div>
          <span>03</span>
          <h2>Finish with confidence</h2>
          <p>Mark each order when it is stitched.</p>
        </div>
      </section>
    </>
  );
}
