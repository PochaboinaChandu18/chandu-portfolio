import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function timeAgo(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const seconds = Math.floor((now.getTime() - d.getTime()) / 1000)

  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  }

  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit)
    if (interval >= 1) {
      return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`
    }
  }

  return 'just now'
}

export function generateGradient(index: number): string {
  const gradients = [
    'from-blue-500 to-purple-600',
    'from-purple-600 to-pink-500',
    'from-pink-500 to-rose-500',
    'from-blue-400 to-cyan-500',
    'from-emerald-500 to-teal-600',
  ]
  return gradients[index % gradients.length]
}

export function shimmer(width: number, height: number, radius: number = 8) {
  return `
    <div
      style="
        width: ${width}px;
        height: ${height}px;
        border-radius: ${radius}px;
        background: linear-gradient(90deg,
          ${'#1e293b'} 0%,
          ${'#334155'} 50%,
          ${'#1e293b'} 100%);
        background-size: 200% 100%;
        animation: shimmer-1.5s infinite linear;
      "
    >
      <style>
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      </style>
    </div>
  `
}
