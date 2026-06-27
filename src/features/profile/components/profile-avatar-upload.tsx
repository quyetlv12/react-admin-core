import { Camera } from 'lucide-react'
import { useMemo } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import type { Profile } from '../types/profile.type'

type ProfileAvatarUploadProps = {
  profile: Profile
  loading?: boolean
  onUpload: (file: File) => void
}

export function ProfileAvatarUpload({ profile, loading, onUpload }: ProfileAvatarUploadProps) {
  const initials = useMemo(() => profile.fullName.slice(0, 2).toUpperCase(), [profile.fullName])

  return (
    <div className="flex flex-col items-center gap-3">
      <Avatar className="h-24 w-24">
        <AvatarImage src={profile.avatarUrl} alt={profile.fullName} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <Button variant="outline" size="sm" disabled={loading} asChild>
        <label className="cursor-pointer">
          <Camera className="h-4 w-4" />
          {loading ? 'Uploading...' : 'Change avatar'}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            disabled={loading}
            onChange={(event) => {
              const file = event.target.files?.[0]
              if (file) onUpload(file)
              event.currentTarget.value = ''
            }}
          />
        </label>
      </Button>
    </div>
  )
}
