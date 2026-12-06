import { useCallback, useMemo, useRef, useState } from 'react'
import { ProfileContext } from './profileContext'
import { DEFAULT_PROFILE } from './defaultProfile'
import { createEmptyDraft, draftToProfile } from './draft'

// Semua data "profil aktif" cuma hidup di memori. Sengaja gak ada
// localStorage/server: refresh atau tutup tab = balik ke portofolio asli.
export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE)
  const [draft, setDraft] = useState(createEmptyDraft)
  const photoUrlRef = useRef(null)

  const releasePhoto = () => {
    if (photoUrlRef.current) URL.revokeObjectURL(photoUrlRef.current)
    photoUrlRef.current = null
  }

  const applyDraft = useCallback((d) => {
    releasePhoto()
    const photoUrl = d.photoFile ? URL.createObjectURL(d.photoFile) : null
    photoUrlRef.current = photoUrl
    setProfile(draftToProfile(d, photoUrl))
  }, [])

  const resetProfile = useCallback(() => {
    releasePhoto()
    setProfile(DEFAULT_PROFILE)
  }, [])

  const value = useMemo(
    () => ({ profile, draft, setDraft, applyDraft, resetProfile }),
    [profile, draft, applyDraft, resetProfile],
  )

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}
