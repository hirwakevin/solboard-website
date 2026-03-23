// SectionHeader
export function SectionHeader({ eyebrow, title, accent, center = false }) {
  return (
    <div className={center ? 'text-center' : ''}>
      <span className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</span>
      <h2 className="section-title">
        {title}
        {accent && <><br /><span style={{ color: 'var(--text-faint)' }}>{accent}</span></>}
      </h2>
    </div>
  )
}
export default SectionHeader
