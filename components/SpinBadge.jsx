// A slowly turning ring of words in the hero's corner. Decorative only.
export default function SpinBadge({ className = '' }) {
  const text = 'dance ✦ faith ✦ mentorship ✦ community ✦ '
  return (
    <div aria-hidden="true" className={`gp-badge ${className}`}>
      <svg viewBox="0 0 200 200" className="gp-badge-ring">
        <defs>
          <path id="gp-badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="gp-badge-text">
          <textPath href="#gp-badge-circle" textLength="488">
            {text}
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="gp-badge-core">
        <path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0Z" />
      </svg>
    </div>
  )
}
