import { useEffect } from "react"
import { useTypewriter } from "../hooks/useTypewriter"

interface Props {
  onContinue: () => void
}

export function StoryIntro({ onContinue }: Props) {
  const line1 = useTypewriter("The station is losing power.", 60, 400)
  const line2 = useTypewriter("The only oxygen left... is", 70, 2500)
  const line3 = useTypewriter("outside.", 250, 4500)

  useEffect(() => {
    const timer = setTimeout(() => {
      onContinue()
    }, 7800)

    return () => clearTimeout(timer)
  }, [onContinue])

  return (
    <div className="absolute top-10 left-12 translate-x-0 z-30 max-w-lg">

      <p
        className="text-base text-slate-200 mb-1 font-mono tracking-wide text-shadow-xs"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {line1}
      </p>

      <p
        className="text-base text-slate-300 font-mono text-shadow-xs"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {line2}
      </p>

      <p
        className="text-base text-red-500 font-bold tracking-wider text-shadow-xs"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {line3}
      </p>
    </div>
  )
}