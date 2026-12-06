// Isi form "Create yours". Disimpan di provider (bukan di komponen form) biar
// gak hilang kalau pengunjung pindah halaman lalu balik lagi ke form.
export const emptySkill = () => ({ title: '', tags: '' })
export const emptyProject = () => ({ title: '', description: '', tags: '' })
export const emptyExperience = () => ({ date: '', title: '', company: '', description: '' })

export const createEmptyDraft = () => ({
  name: '',
  role: '',
  photoFile: null,
  headline: '',
  about1: '',
  about2: '',
  skills: [emptySkill(), emptySkill()],
  projects: [emptyProject()],
  experience: [emptyExperience()],
  email: '',
  github: '',
  linkedin: '',
  instagram: '',
  whatsapp: '',
})

const splitTags = (text) =>
  text
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)

const pad = (n) => String(n).padStart(2, '0')

const isUrl = (v) => /^https?:\/\//i.test(v)

// Terima username ATAU URL penuh. Selain URL penuh, selalu dirakit ke domain
// tetap, jadi input aneh (mis. "javascript:...") gak bisa jadi href.
const toLink = (value, build) => {
  const v = value.trim()
  if (!v) return ''
  return isUrl(v) ? v : build(v.replace(/^@/, ''))
}

export function draftToProfile(draft, photoUrl) {
  const name = draft.name.trim()

  return {
    isCustom: true,
    name,
    role: draft.role.trim(),
    photo: photoUrl,
    about: {
      headline: draft.headline.trim() || `Hi, I'm ${name}.`,
      paragraphs: [draft.about1, draft.about2].map((p) => p.trim()).filter(Boolean),
    },
    skills: draft.skills
      .filter((s) => s.title.trim())
      .map((s, i) => ({ number: pad(i + 1), title: s.title.trim(), tags: splitTags(s.tags) })),
    projects: draft.projects
      .filter((p) => p.title.trim())
      .map((p, i) => ({
        number: pad(i + 1),
        title: p.title.trim(),
        description: p.description.trim(),
        tags: splitTags(p.tags),
        image: null,
      })),
    experience: draft.experience
      .filter((x) => x.title.trim() || x.company.trim())
      .map((x) => ({
        date: x.date.trim(),
        title: x.title.trim(),
        company: x.company.trim(),
        description: x.description.trim(),
      })),
    contact: { email: draft.email.trim() },
    links: {
      github: toLink(draft.github, (v) => `https://github.com/${v}`),
      linkedin: toLink(draft.linkedin, (v) => `https://www.linkedin.com/in/${v}`),
      instagram: toLink(draft.instagram, (v) => `https://www.instagram.com/${v}`),
      whatsapp: toLink(draft.whatsapp, (v) => `https://wa.me/${v.replace(/\D/g, '')}`),
    },
  }
}
