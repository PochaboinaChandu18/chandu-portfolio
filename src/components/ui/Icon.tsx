import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils.tsx'

interface IconProps {
  icon: LucideIcon
  size?: number
  className?: string
}

export const Icon: React.FC<IconProps> = ({ icon: Icon, size = 24, className }) => {
  return <Icon className={cn('flex-shrink-0', className)} size={size} />
}
