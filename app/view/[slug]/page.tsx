import { redirect } from 'next/navigation'

// Old slug-based URLs are no longer used — redirect home
export default function OldViewPage() {
  redirect('/')
}
