import './PreviewBanner.css'
import { useProfile } from '../../profile/profileContext'

// Pengingat bahwa yang tampil data sementara + jalan keluar satu klik.
function PreviewBanner() {
  const { profile, resetProfile } = useProfile()
  if (!profile.isCustom) return null

  const back = () => {
    resetProfile()
    window.location.hash = '#/'
  }

  return (
    <div className="preview-banner" role="status">
      <span>
        Pratinjau sementara: portofolio <strong>{profile.name}</strong>. Hilang kalau halaman
        di-refresh atau ditutup.
      </span>
      <button type="button" onClick={back}>
        Kembali ke asli
      </button>
    </div>
  )
}

export default PreviewBanner
