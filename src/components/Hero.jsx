export default function Hero({ resultCount }) {
  return (
    <section className="hero">
      <p className="hero__eyebrow">India · 500 stays and counting</p>
      <h1 className="hero__title">
        Find a room that <em>feels</em> right, not just one that's available.
      </h1>
      <p className="hero__subtitle">
        {resultCount.toLocaleString('en-IN')} stays currently on the board — filter by city, price and rating to
        narrow it down.
      </p>
    </section>
  )
}
