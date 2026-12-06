// Dipakai section yang datanya kosong (mis. pengunjung gak isi project).
function EmptySection({ id, className, number, title }) {
  return (
    <section id={id} className={className}>
      <div className="section-title">
        <span>{number}</span>
        <h2>{title}</h2>
      </div>
      <p className="section-empty">Belum diisi.</p>
    </section>
  )
}

export default EmptySection
