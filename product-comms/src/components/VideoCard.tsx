import { useState } from "react"
import { ExternalLink, Play } from "lucide-react"
import { Card } from "@/components/ui/card"
import { inArtifact } from "@/lib/config"
import type { Video } from "@/data/modules"

/**
 * One demo video. The thumbnail swaps to the YouTube player on click, so a
 * module with several videos loads fast. Claude artifacts block YouTube
 * players, so there the thumbnail links to YouTube instead.
 */
export function VideoCard({ video, onPlay }: { video: Video; onPlay: () => void }) {
  const [playing, setPlaying] = useState(false)
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`
  const thumb = (
    <>
      <img src={`${import.meta.env.BASE_URL}video/thumbs/${video.id}.jpg`} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
      <span className="absolute inset-0 grid place-items-center"><span className="grid size-16 place-items-center rounded-full bg-gold text-gold-ink shadow-xl transition-transform group-hover:scale-110"><Play className="size-7 fill-current" /></span></span>
    </>
  )
  const frame = "group relative block aspect-video w-full overflow-hidden bg-side"

  return (
    <Card className="overflow-hidden p-0">
      {playing ? (
        <iframe
          title={video.label}
          className="block aspect-video w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : inArtifact ? (
        <a href={watchUrl} target="_blank" rel="noreferrer" onClick={onPlay} aria-label={`Watch ${video.label} on YouTube`} className={frame}>{thumb}</a>
      ) : (
        <button type="button" onClick={() => { setPlaying(true); onPlay() }} aria-label={`Play ${video.label}`} className={frame}>{thumb}</button>
      )}
      <div className="flex items-center justify-between gap-3 px-5 py-3.5">
        <div className="min-w-0"><h3>{video.label}</h3><p className="num text-sm text-mut">{video.length}</p></div>
        <a href={watchUrl} target="_blank" rel="noreferrer" onClick={onPlay} className="inline-flex shrink-0 items-center gap-1 text-sm font-bold">YouTube <ExternalLink className="size-3.5" /></a>
      </div>
    </Card>
  )
}
