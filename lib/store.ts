import { customAlphabet } from 'nanoid'

const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 8)

export interface MemeData {
  slug: string
  templateId: string
  name: string
  message: string
  createdAt: number
}

// In-memory store (MVP) — swap for Redis in production
const store = new Map<string, MemeData>()

export function createMeme(
  templateId: string,
  name: string,
  message: string
): MemeData {
  const slug = nanoid()
  const data: MemeData = {
    slug,
    templateId,
    name: name.trim().slice(0, 50),
    message: message.trim().slice(0, 200),
    createdAt: Date.now(),
  }
  store.set(slug, data)
  return data
}

export function getMeme(slug: string): MemeData | undefined {
  return store.get(slug)
}
