import './Create.css'
import { useProfile } from '../../profile/profileContext'
import { emptyExperience, emptyProject, emptySkill } from '../../profile/draft'

const MAX_ROWS = 6

function Field({ label, hint, wide, children }) {
  return (
    <label className={`create-field${wide ? ' is-wide' : ''}`}>
      <span className="create-label">{label}</span>
      {children}
      {hint && <span className="create-hint">{hint}</span>}
    </label>
  )
}

function Create() {
  const { draft, setDraft, applyDraft, profile } = useProfile()

  const setField = (key, value) => setDraft((d) => ({ ...d, [key]: value }))
  const setRow = (key, index, field, value) =>
    setDraft((d) => ({
      ...d,
      [key]: d[key].map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    }))
  const addRow = (key, make) =>
    setDraft((d) => (d[key].length >= MAX_ROWS ? d : { ...d, [key]: [...d[key], make()] }))
  const removeRow = (key, index) =>
    setDraft((d) => ({ ...d, [key]: d[key].filter((_, i) => i !== index) }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!draft.name.trim()) return
    applyDraft(draft)
    window.location.hash = '#/'
  }

  const rowActions = (key, make, label) => (
    <button
      type="button"
      className="create-btn"
      disabled={draft[key].length >= MAX_ROWS}
      onClick={() => addRow(key, make)}
    >
      + Tambah {label}
    </button>
  )

  return (
    <section id="create" className="create section">
      <div className="section-title">
        <span>05</span>
        <h2>Create Yours</h2>
      </div>

      <p className="create-intro">
        Isi data kamu, lalu website ini berubah jadi portofolio kamu. Datanya hanya ada di browser
        ini dan sementara: kalau halaman di-refresh atau ditutup, semuanya balik ke portofolio asli.
      </p>

      <form className="create-form" onSubmit={onSubmit}>
        <fieldset>
          <legend>Profil</legend>
          <div className="create-grid">
            <Field label="Nama *">
              <input
                required
                maxLength={40}
                value={draft.name}
                onChange={(e) => setField('name', e.target.value)}
              />
            </Field>
            <Field label="Peran / tagline">
              <input
                maxLength={80}
                placeholder="Mis. Frontend Developer"
                value={draft.role}
                onChange={(e) => setField('role', e.target.value)}
              />
            </Field>
            <Field label="Foto (opsional)" hint="Tidak diunggah ke mana-mana, hanya dipakai di browser ini." wide>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setField('photoFile', e.target.files?.[0] ?? null)}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend>About</legend>
          <div className="create-grid">
            <Field label="Judul" hint="Kosong = “Hi, I'm {nama}.”" wide>
              <input
                maxLength={80}
                value={draft.headline}
                onChange={(e) => setField('headline', e.target.value)}
              />
            </Field>
            <Field label="Paragraf 1" wide>
              <textarea
                rows={3}
                maxLength={400}
                value={draft.about1}
                onChange={(e) => setField('about1', e.target.value)}
              />
            </Field>
            <Field label="Paragraf 2" wide>
              <textarea
                rows={3}
                maxLength={400}
                value={draft.about2}
                onChange={(e) => setField('about2', e.target.value)}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend>Skills</legend>
          {draft.skills.map((skill, i) => (
            <div className="create-row" key={i}>
              <div className="create-grid">
                <Field label="Kategori">
                  <input
                    maxLength={30}
                    placeholder="Mis. Frontend"
                    value={skill.title}
                    onChange={(e) => setRow('skills', i, 'title', e.target.value)}
                  />
                </Field>
                <Field label="Skill" hint="Pisahkan dengan koma.">
                  <input
                    placeholder="HTML, CSS, React"
                    value={skill.tags}
                    onChange={(e) => setRow('skills', i, 'tags', e.target.value)}
                  />
                </Field>
              </div>
              <button type="button" className="create-remove" onClick={() => removeRow('skills', i)}>
                Hapus
              </button>
            </div>
          ))}
          {rowActions('skills', emptySkill, 'kategori')}
        </fieldset>

        <fieldset>
          <legend>Projects</legend>
          {draft.projects.map((project, i) => (
            <div className="create-row" key={i}>
              <div className="create-grid">
                <Field label="Nama project">
                  <input
                    maxLength={50}
                    value={project.title}
                    onChange={(e) => setRow('projects', i, 'title', e.target.value)}
                  />
                </Field>
                <Field label="Teknologi" hint="Pisahkan dengan koma.">
                  <input
                    value={project.tags}
                    onChange={(e) => setRow('projects', i, 'tags', e.target.value)}
                  />
                </Field>
                <Field label="Deskripsi" wide>
                  <textarea
                    rows={2}
                    maxLength={200}
                    value={project.description}
                    onChange={(e) => setRow('projects', i, 'description', e.target.value)}
                  />
                </Field>
              </div>
              <button type="button" className="create-remove" onClick={() => removeRow('projects', i)}>
                Hapus
              </button>
            </div>
          ))}
          {rowActions('projects', emptyProject, 'project')}
        </fieldset>

        <fieldset>
          <legend>Experience</legend>
          {draft.experience.map((item, i) => (
            <div className="create-row" key={i}>
              <div className="create-grid">
                <Field label="Tahun">
                  <input
                    maxLength={30}
                    placeholder="2024 - Sekarang"
                    value={item.date}
                    onChange={(e) => setRow('experience', i, 'date', e.target.value)}
                  />
                </Field>
                <Field label="Judul">
                  <input
                    maxLength={40}
                    placeholder="Internship"
                    value={item.title}
                    onChange={(e) => setRow('experience', i, 'title', e.target.value)}
                  />
                </Field>
                <Field label="Instansi / organisasi" wide>
                  <input
                    maxLength={80}
                    value={item.company}
                    onChange={(e) => setRow('experience', i, 'company', e.target.value)}
                  />
                </Field>
                <Field label="Deskripsi" wide>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={item.description}
                    onChange={(e) => setRow('experience', i, 'description', e.target.value)}
                  />
                </Field>
              </div>
              <button type="button" className="create-remove" onClick={() => removeRow('experience', i)}>
                Hapus
              </button>
            </div>
          ))}
          {rowActions('experience', emptyExperience, 'pengalaman')}
        </fieldset>

        <fieldset>
          <legend>Kontak</legend>
          <div className="create-grid">
            <Field label="Email" wide>
              <input
                type="email"
                value={draft.email}
                onChange={(e) => setField('email', e.target.value)}
              />
            </Field>
            <Field label="GitHub" hint="Username atau URL.">
              <input value={draft.github} onChange={(e) => setField('github', e.target.value)} />
            </Field>
            <Field label="LinkedIn" hint="Username atau URL.">
              <input value={draft.linkedin} onChange={(e) => setField('linkedin', e.target.value)} />
            </Field>
            <Field label="Instagram" hint="Username atau URL.">
              <input value={draft.instagram} onChange={(e) => setField('instagram', e.target.value)} />
            </Field>
            <Field label="WhatsApp" hint="Nomor, mis. 62812xxxx.">
              <input
                inputMode="tel"
                value={draft.whatsapp}
                onChange={(e) => setField('whatsapp', e.target.value)}
              />
            </Field>
          </div>
        </fieldset>

        <div className="create-actions">
          <button type="submit" className="create-submit">
            {profile.isCustom ? 'Perbarui website' : 'Jadikan website saya'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default Create
