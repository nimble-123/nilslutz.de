import Link from 'next/link'
import { profile } from '@/content/profile'

/** Contact and legal links below the content on small screens, where the sidebar footer is hidden. */
export function PageFooter() {
  return (
    <footer className="border-border text-muted-foreground mx-6 flex flex-col gap-2 border-t py-8 text-sm md:mx-14 lg:hidden">
      <a href={`mailto:${profile.socials.email}`} className="text-primary hover:underline">
        {profile.socials.email}
      </a>
      <span className="flex flex-wrap gap-x-3">
        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          GitHub
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          LinkedIn
        </a>
        <a href={profile.socials.community} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          SAP Community
        </a>
        <Link href="/legal-notice" className="hover:text-foreground">
          Legal
        </Link>
        <Link href="/privacy-policy" className="hover:text-foreground">
          Privacy
        </Link>
      </span>
    </footer>
  )
}
