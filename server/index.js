import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

dotenv.config()

const app = express()
const port = Number(process.env.PORT || 3000)

app.use(cors())
app.use(express.json({ limit: '35mb' }))

const profileSchema = new mongoose.Schema(
  {
    name: String,
    loginNumber: String,
    avatarImage: String,
    avatarFileName: String,
    frontCardImage: String,
    frontCardFileName: String,
    backCardImage: String,
    backCardFileName: String,
    electronicCardImage: String,
    electronicCardFileName: String,
    citizenQrImage: String,
    citizenQrFileName: String,
  },
  { timestamps: true },
)

const Profile = mongoose.model('Profile', profileSchema)

const defaultProfile = {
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

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI
  if (!mongoUri) {
    throw new Error('MONGODB_URI is not configured in .env')
  }

  await mongoose.connect(mongoUri)
  console.log('Connected to configured MongoDB database')
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/images', async (req, res) => {
  const apiKey = process.env.IMGBB_API_KEY
  const image = req.body?.image

  if (!apiKey) {
    return res.status(503).json({ error: 'Chưa cấu hình IMGBB_API_KEY trong file .env' })
  }

  if (typeof image !== 'string') {
    return res.status(400).json({ error: 'Ảnh tải lên không hợp lệ' })
  }

  const imageMatch = /^data:image\/[a-zA-Z0-9.+-]+;base64,([A-Za-z0-9+/]+={0,2})$/.exec(image)
  const base64Image = imageMatch?.[1]
  if (!base64Image) {
    return res.status(400).json({ error: 'Ảnh tải lên không hợp lệ' })
  }

  if (base64Image.length > 32 * 1024 * 1024) {
    return res.status(413).json({ error: 'Ảnh vượt quá giới hạn 24 MB' })
  }

  try {
    const formData = new URLSearchParams({ image: base64Image })
    const uploadResponse = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData,
    })
    const result = await uploadResponse.json()

    if (!uploadResponse.ok || !result.success || typeof result.data?.url !== 'string') {
      console.error('ImgBB upload rejected the image:', result.error?.message || uploadResponse.status)
      return res.status(502).json({ error: 'ImgBB không thể lưu ảnh. Hãy kiểm tra API key và thử lại.' })
    }

    res.json({ url: result.data.url })
  } catch (error) {
    console.error('ImgBB upload failed:', error)
    res.status(502).json({ error: 'Không thể kết nối ImgBB để lưu ảnh' })
  }
})

app.get('/api/profile', async (_req, res) => {
  try {
    const profile = await Profile.findOne().sort({ createdAt: -1 })

    if (!profile) {
      const newProfile = await Profile.create(defaultProfile)
      return res.json(newProfile)
    }

    res.json(profile)
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({ error: 'Không thể đọc thông tin hồ sơ' })
  }
})

app.put('/api/profile', async (req, res) => {
  try {
    const profileData = { ...defaultProfile, ...req.body }
    const profile = await Profile.findOneAndUpdate(
      {},
      profileData,
      { new: true, upsert: true, setDefaultsOnInsert: true },
    )

    res.json(profile)
  } catch (error) {
    console.error('Save profile error:', error)
    res.status(500).json({ error: 'Không thể lưu thông tin hồ sơ' })
  }
})

async function startServer() {
  await connectDatabase()

  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})
