// A tilted gold ribbon of moving words under the hero. Decorative (the same words are already in the page
// copy), so it is hidden from screen readers; reduced-motion visitors get a still, wrapping row instead.
const WORDS = ['Dance', 'Worship', 'Mentorship', 'Creative expression', 'Community', 'Leadership']

function Spark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[0.55em] w-[0.55em] shrink-0 fill-current">
      <path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0Z" />
    </svg>
  )
}

export default function EnergyRibbon() {
  return (
    <div aria-hidden="true" className="gp-ribbon-wrap relative z-10 overflow-hidden py-9 md:py-12">
      <div className="gp-ribbon">
        <div className="gp-ribbon-track">
          {[0, 1].map((copy) => (
            <ul key={copy} className={`gp-ribbon-set ${copy === 1 ? 'gp-ribbon-dup' : ''}`}>
              {WORDS.map((word, index) => (
                <li key={word} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
                  <span className={index % 2 ? 'gp-ribbon-outline' : 'gp-ribbon-solid'}>{word}</span>
                  <Spark />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
