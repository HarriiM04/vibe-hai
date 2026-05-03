import { notFound } from 'next/navigation'
import { getTemplate } from '@/data/templates'
import GeneratorForm from '@/components/GeneratorForm'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const template = getTemplate(id)
  if (!template) return {}
  return {
    title: `${template.emoji} ${template.label} Vibe — Basshai`,
    description: `Create a ${template.label} animated meme and share it on WhatsApp!`,
  }
}

export default async function CreatePage({ params }: PageProps) {
  const { id } = await params
  const template = getTemplate(id)
  if (!template) notFound()

  return <GeneratorForm template={template} />
}
