import { useEffect, useRef, useState, type ReactNode } from 'react'
import './App.css'

type DashboardIconName =
  | 'search'
  | 'building'
  | 'social'
  | 'health'
  | 'star'
  | 'identity'
  | 'car'
  | 'medical'
  | 'child'
  | 'globe'
  | 'dependents'
  | 'wallet'
  | 'scan'
  | 'bell'
  | 'settings'
  | 'home'
  | 'document'

const dashboardIconElements: Record<DashboardIconName, ReactNode> = {
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
  building: <><path d="M3 21h18M5 21V8h14v13M3 8h18L12 3 3 8Z" /><path d="M8 11v6m4-6v6m4-6v6" /></>,
  social: <><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" /><circle cx="12" cy="11" r="2" /><path d="M8.5 17c.7-2 2-3 3.5-3s2.8 1 3.5 3" /></>,
  health: <><path d="M12 21s-8-4.4-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.6-8 11-8 11Z" /><path d="M5 12h4l2-3 2.5 6 1.5-3h4" /></>,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
  identity: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="10" r="2" /><path d="M5.5 16c.7-2 1.7-3 3-3s2.3 1 3 3m2-5h4m-4 4h4" /></>,
  car: <><path d="m5 11 1.5-5h11L19 11l2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5l2-2Z" /><path d="M6.5 11h11M6 15h.1m11.8 0h.1" /></>,
  medical: <><path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" /><path d="M12 9v6m-3-3h6" /></>,
  child: <><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-2a7 7 0 0 1 14 0v2M9 8h.1m5.8 0h.1M10 10.5c1.2 1 2.8 1 4 0" /></>,
  globe: <><circle cx="11" cy="12" r="8.5" /><path d="M2.8 12h16.4M11 3.5c2.2 2.3 3.3 5.1 3.3 8.5s-1.1 6.2-3.3 8.5c-2.2-2.3-3.3-5.1-3.3-8.5S8.8 5.8 11 3.5Zm6.2 11.2 4.7 5.8 1.2-3.7 3.7-1.2-5.8-4.7" /></>,
  dependents: <><path d="M12 21s-7-4-7-9.5A4.2 4.2 0 0 1 12 9a4.2 4.2 0 0 1 7 2.5C19 17 12 21 12 21Z" /><circle cx="8" cy="7" r="2" /><circle cx="16" cy="7" r="2" /><path d="M3 15c-1-.7-1.5-1.5-1.5-2.5A2.5 2.5 0 0 1 5 10m16 5c1-.7 1.5-1.5 1.5-2.5A2.5 2.5 0 0 0 19 10" /></>,
  wallet: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 9h18M7 6V4h11v2m-1 8h.1" /></>,
  scan: <><path d="M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4m-6 0H5a1 1 0 0 1-1-1v-4" /><path d="M7 12h10" /></>,
  bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4" /></>,
  settings: <><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>,
  home: <><path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1v-9Z" /></>,
  document: <><path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M8 12h8m-8 4h8" /></>,
}

const bannerImages = [
  '/banner/photo_2026-10-01_03-27-10.jpg',
  '/banner/photo_2026-10-01_03-27-52.jpg',
  '/banner/photo_2026-10-01_03-28-23.jpg',
  '/banner/photo_2026-10-01_03-28-50.jpg',
]

type ShortcutProfile = {
  name: string
  loginNumber: string
  avatarImage: string
  avatarFileName: string
  frontCardImage: string
  frontCardFileName: string
  backCardImage: string
  backCardFileName: string
  electronicCardImage: string
  electronicCardFileName: string
  citizenQrImage: string
  citizenQrFileName: string
}

const initialShortcutProfile: ShortcutProfile = {
  name: 'NGUYỄN KIỀU LINH',
  loginNumber: '03*********44',
  avatarImage: '',
  avatarFileName: '',
  frontCardImage: '',
  frontCardFileName: '',
  backCardImage: '',
  backCardFileName: '',
  electronicCardImage: '',
  electronicCardFileName: '',
  citizenQrImage: '',
  citizenQrFileName: '',
}

function DashboardIcon({ name, className }: { name: DashboardIconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dashboardIconElements[name]}
    </svg>
  )
}

function ArrowCircleIcon() {
  return (
    <span aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </svg>
    </span>
  )
}

function IdentityCardScreen({
  onBack,
  onElectronicIdentity,
  frontCardImage,
  backCardImage,
}: {
  onBack: () => void
  onElectronicIdentity: () => void
  frontCardImage: string
  backCardImage: string
}) {
  return (
    <div className="app-shell identity-card-shell">
      <div className="identity-card-screen">
        <header className="identity-detail-header">
          <button type="button" aria-label="Quay lại" onClick={onBack}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
          </button>
          <h1>Thông tin thẻ Căn cước công dân</h1>
        </header>

        <main className="identity-card-content">
          <section>
            <h2>Mặt trước</h2>
            <div className="identity-card-face identity-card-front" aria-label="Mặt trước thẻ Căn cước">
              {frontCardImage && <img src={frontCardImage} alt="Mặt trước thẻ Căn cước" />}
            </div>
          </section>

          <section>
            <h2>Mặt sau</h2>
            <div className="identity-card-face identity-card-back" aria-label="Mặt sau thẻ Căn cước">
              {backCardImage && <img src={backCardImage} alt="Mặt sau thẻ Căn cước" />}
            </div>
          </section>

          <div className="identity-card-links">
            <button type="button" onClick={onElectronicIdentity}><ArrowCircleIcon />Căn cước điện tử</button>
            <button type="button"><ArrowCircleIcon />Lịch sử cấp thẻ CC/CCCD/CMND</button>
          </div>
        </main>
      </div>
    </div>
  )
}

function ElectronicIdentityScreen({
  onBack,
  image,
}: {
  onBack: () => void
  image: string
}) {
  return (
    <div className="app-shell electronic-id-shell">
      <div className="electronic-id-screen">
        <header className="electronic-id-header">
          <button type="button" aria-label="Quay lại" onClick={onBack}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
          </button>
          <h1>Căn cước điện tử</h1>
        </header>

        <main className="electronic-id-image-area">
          {image ? (
            <img src={image} alt="Ảnh Căn cước điện tử" />
          ) : (
            <p>Ảnh sau này sẽ thêm từ trang lối tắt truy cập</p>
          )}
        </main>

        <footer className="electronic-id-footer">
          <div className="electronic-id-updated">
            <span>Cập nhật lần cuối</span>
            <time>08:43 07-07-2026</time>
          </div>
          <button type="button"><ArrowCircleIcon />Thẻ Căn cước công dân</button>
          <button type="button"><ArrowCircleIcon />Lịch sử cấp thẻ CC/CCCD/CMND</button>
          <button type="button"><ArrowCircleIcon />Lịch sử yêu cầu khóa/mở khóa Căn cước điện tử</button>
        </footer>
      </div>
    </div>
  )
}

function CitizenQrScreen({
  onClose,
  image,
}: {
  onClose: () => void
  image: string
}) {
  return (
    <div className="app-shell citizen-qr-shell">
      <div className="citizen-qr-screen">
        <header className="citizen-qr-header">
          <button type="button" aria-label="Đóng" onClick={onClose}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
          </button>
          <h1>QR code thẻ căn cước công dân</h1>
        </header>

        <main className="citizen-qr-content">
          <div className="citizen-qr-frame">
            <div className="citizen-qr-image">
              {image ? (
                <img src={image} alt="Ảnh QR thẻ căn cước công dân" />
              ) : (
                <p>Ảnh này sẽ được thay trong lối tắt truy cập</p>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function ShortcutAccessScreen({
  onBack,
  profile,
  onProfileChange,
  profileSyncError,
}: {
  onBack: () => void
  profile: ShortcutProfile
  onProfileChange: (updates: Partial<ShortcutProfile>) => void
  profileSyncError: string
}) {
  const [editingField, setEditingField] = useState<'name' | 'loginNumber' | null>(null)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imageUploadError, setImageUploadError] = useState('')
  const imageInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  const imageFields: {
    key: 'avatarImage' | 'frontCardImage' | 'backCardImage' | 'electronicCardImage' | 'citizenQrImage'
    fileNameKey: 'avatarFileName' | 'frontCardFileName' | 'backCardFileName' | 'electronicCardFileName' | 'citizenQrFileName'
    label: string
  }[] = [
    { key: 'avatarImage', fileNameKey: 'avatarFileName', label: 'chọn file upload ảnh avatar' },
    { key: 'frontCardImage', fileNameKey: 'frontCardFileName', label: 'chọn file upload ảnh xanh' },
    { key: 'backCardImage', fileNameKey: 'backCardFileName', label: 'chọn file upload ảnh đỏ' },
    { key: 'electronicCardImage', fileNameKey: 'electronicCardFileName', label: 'chọn ảnh Căn cước điện tử' },
    { key: 'citizenQrImage', fileNameKey: 'citizenQrFileName', label: 'chọn ảnh QR thẻ CCCD' },
  ]

  return (
    <div className="app-shell shortcut-shell">
      <div className="shortcut-screen">
        <button type="button" className="shortcut-back" onClick={onBack}>quay lại</button>

        <main className="shortcut-settings-content">
          <div className="shortcut-settings-row">
            <input
              className="shortcut-field"
              type="text"
              placeholder="họ tên"
              value={profile.name}
              readOnly={editingField !== 'name'}
              onChange={(event) => onProfileChange({ name: event.target.value })}
            />
            <button
              type="button"
              className="shortcut-edit"
              onClick={() => setEditingField(editingField === 'name' ? null : 'name')}
            >
              {editingField === 'name' ? 'xong' : 'sửa'}
            </button>
          </div>

          <div className="shortcut-settings-row">
            <input
              className="shortcut-field"
              type="text"
              placeholder="số đăng nhập"
              value={profile.loginNumber}
              readOnly={editingField !== 'loginNumber'}
              onChange={(event) => onProfileChange({ loginNumber: event.target.value })}
            />
            <button
              type="button"
              className="shortcut-edit"
              onClick={() => setEditingField(editingField === 'loginNumber' ? null : 'loginNumber')}
            >
              {editingField === 'loginNumber' ? 'xong' : 'sửa'}
            </button>
          </div>

          {imageFields.map((field) => (
            <div className="shortcut-settings-row" key={field.key}>
              <button
                type="button"
                className="shortcut-field shortcut-file-field"
                onClick={() => imageInputRefs.current[field.key]?.click()}
              >
                {profile[field.fileNameKey] || field.label}
              </button>
              <button
                type="button"
                className="shortcut-edit"
                onClick={() => imageInputRefs.current[field.key]?.click()}
              >
                sửa
              </button>
              <input
                className="shortcut-file-input"
                type="file"
                accept="image/*"
                aria-label={field.label}
                ref={(element) => { imageInputRefs.current[field.key] = element }}
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (!file) return

                  if (file.size > 24 * 1024 * 1024) {
                    setImageUploadError('Ảnh không được vượt quá 24 MB.')
                    event.target.value = ''
                    return
                  }

                  const reader = new FileReader()
                  reader.onerror = () => {
                    setImageUploadError('Không thể đọc ảnh đã chọn.')
                    event.target.value = ''
                  }
                  reader.onload = async () => {
                    setUploadingImage(true)
                    setImageUploadError('')

                    try {
                      const response = await fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}/api/images`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ image: reader.result }),
                      })
                      const result = await response.json() as { url?: string; error?: string }

                      if (!response.ok || !result.url) {
                        throw new Error(result.error || 'Không thể lưu ảnh lên ImgBB.')
                      }

                      onProfileChange({
                        [field.key]: result.url,
                        [field.fileNameKey]: file.name,
                      } as Partial<ShortcutProfile>)
                    } catch (error) {
                      setImageUploadError(error instanceof Error ? error.message : 'Không thể lưu ảnh lên ImgBB.')
                    } finally {
                      setUploadingImage(false)
                      event.target.value = ''
                    }
                  }
                  reader.readAsDataURL(file)
                }}
              />
            </div>
          ))}
          {(uploadingImage || imageUploadError || profileSyncError) && (
            <p className="image-upload-status" role="status" aria-live="polite">
              {uploadingImage ? 'Đang tải ảnh lên ImgBB...' : imageUploadError || profileSyncError}
            </p>
          )}
        </main>
      </div>
    </div>
  )
}

function HomeScreen({
  profile,
  onProfileChange,
  profileSyncError,
}: {
  profile: ShortcutProfile
  onProfileChange: (updates: Partial<ShortcutProfile>) => void
  profileSyncError: string
}) {
  const [activeBannerIndex, setActiveBannerIndex] = useState(0)
  const [isPasscodeOpen, setIsPasscodeOpen] = useState(false)
  const [isIdentityCardOpen, setIsIdentityCardOpen] = useState(false)
  const [isElectronicIdentityOpen, setIsElectronicIdentityOpen] = useState(false)
  const [isCitizenQrOpen, setIsCitizenQrOpen] = useState(false)
  const [isShortcutAccessOpen, setIsShortcutAccessOpen] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [isPasscodeLoading, setIsPasscodeLoading] = useState(false)
  const passcodeTransitionTimer = useRef<number | null>(null)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveBannerIndex((index) => (index + 1) % bannerImages.length)
    }, 3000)

    return () => {
      window.clearInterval(interval)
      if (passcodeTransitionTimer.current !== null) {
        window.clearTimeout(passcodeTransitionTimer.current)
      }
    }
  }, [])

  const openPasscode = () => {
    if (passcodeTransitionTimer.current !== null) {
      window.clearTimeout(passcodeTransitionTimer.current)
      passcodeTransitionTimer.current = null
    }
    setPasscode('')
    setIsPasscodeLoading(false)
    setIsPasscodeOpen(true)
  }

  const closePasscode = () => {
    if (passcodeTransitionTimer.current !== null) {
      window.clearTimeout(passcodeTransitionTimer.current)
      passcodeTransitionTimer.current = null
    }
    setIsPasscodeLoading(false)
    setIsPasscodeOpen(false)
  }

  const addPasscodeDigit = (digit: string) => {
    if (passcode.length >= 6) return

    const nextPasscode = `${passcode}${digit}`
    setPasscode(nextPasscode)

    if (nextPasscode.length === 6) {
      setIsPasscodeLoading(true)
      passcodeTransitionTimer.current = window.setTimeout(() => {
        passcodeTransitionTimer.current = null
        setIsPasscodeLoading(false)
        setIsPasscodeOpen(false)
        setIsIdentityCardOpen(true)
      }, 500)
    }
  }

  const services: { title: string; icon: DashboardIconName; isNew?: boolean }[] = [
    { title: 'Thủ tục hành chính', icon: 'building', isNew: true },
    { title: 'An sinh xã hội', icon: 'social', isNew: true },
    { title: 'Hồ sơ sức khỏe', icon: 'health', isNew: true },
    { title: 'Dịch vụ khác', icon: 'star', isNew: true },
    { title: 'Định danh người dưới 14 tuổi', icon: 'child', isNew: true },
    { title: 'Thông báo từ cơ quan nhà nước', icon: 'bell', isNew: true },
    { title: 'Lối tắt truy cập', icon: 'globe', isNew: true },
  ]

  const favorites: { title: string; icon: DashboardIconName }[] = [
    { title: 'Thẻ Căn cước/CCCD', icon: 'identity' },
    { title: 'Giấy phép lái xe', icon: 'car' },
    { title: 'Thẻ BHYT', icon: 'medical' },
    { title: 'Thông tin cư trú', icon: 'home' },
    { title: 'Đăng ký xe', icon: 'car' },
    { title: 'Người phụ thuộc', icon: 'dependents' },
  ]

  if (isElectronicIdentityOpen) {
    return (
      <ElectronicIdentityScreen
        onBack={() => setIsElectronicIdentityOpen(false)}
        image={profile.electronicCardImage}
      />
    )
  }

  if (isCitizenQrOpen) {
    return (
      <CitizenQrScreen
        onClose={() => setIsCitizenQrOpen(false)}
        image={profile.citizenQrImage}
      />
    )
  }

  if (isIdentityCardOpen) {
    return (
      <IdentityCardScreen
        onBack={() => setIsIdentityCardOpen(false)}
        onElectronicIdentity={() => setIsElectronicIdentityOpen(true)}
        frontCardImage={profile.frontCardImage}
        backCardImage={profile.backCardImage}
      />
    )
  }

  if (isShortcutAccessOpen) {
    return (
      <ShortcutAccessScreen
        onBack={() => setIsShortcutAccessOpen(false)}
        profile={profile}
        onProfileChange={onProfileChange}
        profileSyncError={profileSyncError}
      />
    )
  }

  return (
    <div className="app-shell home-shell">
      <div className="home-screen">
        <main className="home-scroll">
          <section className="home-hero">
            <div className="home-profile-row">
              <div className="home-avatar" aria-label={`Tài khoản ${profile.name}`}>
                {profile.avatarImage ? (
                  <img src={profile.avatarImage} alt="Ảnh đại diện" />
                ) : (
                  profile.name.split(/\s+/).map((part) => part[0]).slice(-2).join('').toUpperCase()
                )}
              </div>
              <div className="identity-level">
                <span>Định danh mức 2</span>
                <img src="/icon/codo.png" alt="" />
              </div>
              <button type="button" className="home-search" aria-label="Tìm kiếm">
                <DashboardIcon name="search" />
              </button>
            </div>

            <h1 className="home-brand">{profile.name || 'DÙNG VNeID'}</h1>

            <div className="home-quick-actions">
              <button type="button" className="quick-action" onClick={() => setIsCitizenQrOpen(true)}>
                <span className="mini-id-card"><img src="/icon/cccd.jpg" alt="" /></span>
                <span>Mã QR<br />Thẻ CCCD</span>
              </button>
              <button type="button" className="quick-action">
                <span className="mini-emblem"><img src="/icon/logovneid.jpg" alt="" /></span>
                <span>Mã QR<br />Định danh điện tử</span>
              </button>
            </div>
          </section>

          <section className="home-content">
            <section className="service-section">
              <h2>Nhóm dịch vụ</h2>
              <div className="service-scroller">
                {services.map((service) => (
                  <button
                    type="button"
                    className="service-item"
                    key={service.title}
                    onClick={service.title === 'Lối tắt truy cập' ? () => setIsShortcutAccessOpen(true) : undefined}
                  >
                    <span className="service-icon-wrap">
                      <DashboardIcon name={service.icon} />
                      {service.isNew && <span className="new-badge">Mới</span>}
                    </span>
                    <span className="service-title">{service.title}</span>
                  </button>
                ))}
              </div>
            </section>

            <button type="button" className="organization-banner">
              <span className="organization-mark"><img src="/icon/dddt.jpg" alt="" /></span>
              <span className="organization-copy"><strong>Định danh tổ chức</strong><em>(Nhấn để đổi vai trò sang tổ chức)</em></span>
              <span className="organization-switch"><img src="/icon/swap.jpg" alt="" /></span>
            </button>

            <div className="banner-carousel" aria-label="Banner thông tin">
              <img
                className="banner-slide"
                src={bannerImages[activeBannerIndex]}
                alt={`Banner thông tin ${activeBannerIndex + 1}`}
                key={bannerImages[activeBannerIndex]}
              />
            </div>

            <section className="favorite-section">
              <div className="favorite-heading"><h2>Tiện ích yêu thích</h2><button type="button">Chỉnh sửa <span aria-hidden="true">✎</span></button></div>
              <div className="favorite-grid">
                {favorites.map((favorite) => (
                  <button
                    type="button"
                    className="favorite-item"
                    key={favorite.title}
                    onClick={favorite.title === 'Thẻ Căn cước/CCCD' ? openPasscode : undefined}
                  >
                    <span className="favorite-icon"><DashboardIcon name={favorite.icon} /></span>
                    <span>{favorite.title}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="news-section">
              <div className="news-heading">
                <h2>Trang thông tin Báo Nhân Dân</h2>
                <button type="button">Xem thêm <span aria-hidden="true">›</span></button>
              </div>
              <div className="news-panel">
                <div className="news-campaign">★ ĐẠI HỘI ĐẢNG TOÀN QUỐC LẦN THỨ XIV</div>
                <div className="news-paper-brand">Nhân Dân</div>
                <div className="news-stories">
                  <article className="news-story">
                    <div className="news-story-image" aria-hidden="true" />
                    <p>Vai trò của du lịch trong phát triển kinh tế của các quốc gia trên thế giới</p>
                    <time>▢&nbsp; 21:29 29-09-2026</time>
                  </article>
                  <article className="news-story">
                    <div className="news-story-image" aria-hidden="true" />
                    <p>Quyền tự do ngôn luận trong thời đại số</p>
                    <time>▢&nbsp; 21:28 29-09-2026</time>
                  </article>
                </div>
              </div>
            </section>

            <section className="legal-news-section">
              <div className="news-heading">
                <h2>Cổng pháp luật Quốc gia</h2>
                <button type="button">Xem thêm <span aria-hidden="true">›</span></button>
              </div>
            </section>
          </section>
        </main>

        <nav className="home-bottom-nav" aria-label="Điều hướng chính">
          <button type="button" className="home-bottom-item is-active" aria-current="page">
            <svg className="home-bottom-icon home-bottom-home-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m3 10.5 9-7.5 9 7.5v9.2c0 .7-.6 1.3-1.3 1.3H4.3c-.7 0-1.3-.6-1.3-1.3z" />
              <path className="home-bottom-home-door" d="M10 21v-6h4v6z" />
            </svg>
            <span>Trang chủ</span>
          </button>
          <button type="button" className="home-bottom-item">
            <DashboardIcon name="wallet" className="home-bottom-icon" />
            <span>Ví giấy tờ</span>
          </button>
          <button type="button" className="home-bottom-scan" aria-label="Quét mã">
            <img className="home-bottom-scan-icon" src="/icon/footer-scan.png" alt="" />
          </button>
          <button type="button" className="home-bottom-item">
            <DashboardIcon name="document" className="home-bottom-icon" />
            <span>Tin tức</span>
          </button>
          <button type="button" className="home-bottom-item">
            <svg className="home-bottom-icon home-bottom-settings-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4z" />
              <circle cx="12" cy="12" r="2.2" />
            </svg>
            <span>Cài đặt</span>
          </button>
        </nav>

        {isPasscodeOpen && (
          <div className={`passcode-backdrop${isPasscodeLoading ? ' is-loading' : ''}`} onClick={closePasscode}>
            {isPasscodeLoading ? (
              <div className="passcode-loading" role="status" aria-label="Đang xác nhận passcode">
                <span className="passcode-spinner" />
              </div>
            ) : (
              <section
                className="passcode-sheet"
                role="dialog"
                aria-modal="true"
                aria-labelledby="passcode-title"
                onClick={(event) => event.stopPropagation()}
              >
                <header className="passcode-header">
                  <h2 id="passcode-title">Nhập passcode</h2>
                  <button type="button" aria-label="Đóng" onClick={closePasscode}>×</button>
                </header>

                <div className="passcode-dots" aria-label={`Đã nhập ${passcode.length} trên 6 số`}>
                  {Array.from({ length: 6 }, (_, index) => (
                    <span className={index < passcode.length ? 'passcode-dot is-filled' : 'passcode-dot'} key={index} />
                  ))}
                </div>

                <button type="button" className="forgot-passcode" onClick={() => setPasscode('')}>
                  Quên passcode
                </button>

                <div className="passcode-keypad">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'].map((key, index) => {
                    if (key === '') return <span className="passcode-key-empty" key={`empty-${index}`} />
                    if (key === 'delete') {
                      return (
                        <button
                          type="button"
                          className="passcode-key passcode-delete"
                          aria-label="Xóa số cuối"
                          onClick={() => setPasscode((current) => current.slice(0, -1))}
                          key={key}
                        >
                          ⌫
                        </button>
                      )
                    }

                    return <button type="button" className="passcode-key" onClick={() => addPasscodeDigit(key)} key={key}>{key}</button>
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoginLoading, setIsLoginLoading] = useState(false)
  const [isHomeVisible, setIsHomeVisible] = useState(false)
  const [shortcutProfile, setShortcutProfile] = useState(initialShortcutProfile)
  const [profileSyncError, setProfileSyncError] = useState('')
  const shortcutProfileRef = useRef(initialShortcutProfile)
  const profileSaveQueue = useRef<Promise<void>>(Promise.resolve())

  const saveProfile = async (profileToSave: ShortcutProfile) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}/api/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profileToSave),
    })

    if (!response.ok) {
      throw new Error('Máy chủ không thể lưu hồ sơ dùng chung.')
    }
  }

  const updateShortcutProfile = (updates: Partial<ShortcutProfile>) => {
    const nextProfile = { ...shortcutProfileRef.current, ...updates }
    shortcutProfileRef.current = nextProfile
    setShortcutProfile(nextProfile)
    profileSaveQueue.current = profileSaveQueue.current.then(async () => {
      try {
        await saveProfile(nextProfile)
        setProfileSyncError('')
      } catch (error) {
        console.error('Profile save failed:', error)
        setProfileSyncError(error instanceof Error ? error.message : 'Không thể lưu hồ sơ dùng chung.')
      }
    })
  }

  const handleLogin = () => {
    if (isLoginLoading) return

    setIsLoginLoading(true)
    window.setTimeout(() => {
      setIsHomeVisible(true)
    }, 1000)
  }

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL ?? 'http://localhost:3000'}/api/profile`)
        if (!response.ok) {
          throw new Error('Failed to load profile from MongoDB')
        }

        const data = await response.json() as ShortcutProfile
        if (data && Object.keys(data).length > 0) {
          shortcutProfileRef.current = data
          setShortcutProfile(data)
        }
      } catch (error) {
        console.error('Profile load failed:', error)
        setProfileSyncError('Không thể tải hồ sơ dùng chung. Kiểm tra API và MongoDB.')
      }
    }

    void loadProfile()
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsSplashVisible(false)
    }, 3000)

    return () => window.clearTimeout(timer)
  }, [])

  if (isSplashVisible) {
    return (
      <div className="app-shell splash-shell">
        <div className="splash-screen">
          <img src="/img/start.jpg" alt="Splash" className="splash-image" />
        </div>
      </div>
    )
  }

  if (isHomeVisible) {
    return (
      <HomeScreen
        profile={shortcutProfile}
        onProfileChange={updateShortcutProfile}
        profileSyncError={profileSyncError}
      />
    )
  }

  return (
    <div className="app-shell login-shell">
      <div className="login-screen">
        <div className="top-pattern" aria-hidden="true" />

        <header className="login-header">
          <button type="button" className="icon-button" aria-label="Back">
            <img src="/icon/quaylai.png" alt="Quay lại" />
          </button>

          <div className="header-right">
            <div className="flag-badge" aria-label="Vietnam flag">
              <img src="/icon/codo.png" alt="Cờ Việt Nam" />
            </div>
            <button type="button" className="caret-button" aria-label="More options">
              ▾
            </button>
          </div>
        </header>

        <main className="login-body">
          <h1 className="login-title">Vui lòng nhập thông tin đăng nhập để tiếp tục</h1>

          <div className="account-card">
            <div className="account-text">
              <div className="account-name">{shortcutProfile.name}</div>
              <div className="account-number">{shortcutProfile.loginNumber}</div>
            </div>

            <div className="account-logo" aria-label="VNID logo">
              <img src="/icon/logovneid.jpg" alt="Logo VNID" />
            </div>
          </div>

          <label className="field-label">Mật khẩu</label>

          <div className="password-box">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Nhập mật khẩu"
            />
            <button
              type="button"
              className="eye-button"
              aria-label="Toggle password visibility"
              onClick={() => setShowPassword((value) => !value)}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3.2" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                  <path d="M4 4l16 16" />
                  <circle cx="12" cy="12" r="3.2" />
                </svg>
              )}
            </button>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={handleLogin}
            disabled={isLoginLoading}
          >
            {isLoginLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>

          <div className="secondary-links">
            <button type="button" className="text-link">Quên mật khẩu</button>
            <button type="button" className="text-link text-link--right" style={{ color: '#383232' }}>
              Đổi tài khoản
              <span aria-hidden="true">↻</span>
            </button>
          </div>

          <button type="button" className="face-id-button">
            <img className="face-id-icon" src="/icon/faceid.jpg" alt="" aria-hidden="true" />
            <span>Đăng nhập bằng Face ID</span>
          </button>

          <div className="support-grid">
            <div className="support-item">
              <img className="support-icon" src="/icon/hdsd.jpg" alt="" aria-hidden="true" />
              <div>Hướng dẫn sử dụng</div>
            </div>
            <div className="support-item">
              <img className="support-icon" src="/icon/chtg.jpg" alt="" aria-hidden="true" />
              <div>Câu hỏi thường gặp</div>
            </div>
            <div className="support-item">
              <img className="support-icon" src="/icon/lh.jpg" alt="" aria-hidden="true" />
              <div>Hotline hỗ trợ</div>
            </div>
          </div>

          <div className="privacy-line" style={{ textDecoration: 'underline' }}>Chính sách quyền riêng tư</div>
          <div className="version-line">Phiên bản 2.2.10</div>
        </main>
      </div>
    </div>
  )
}

export default App
