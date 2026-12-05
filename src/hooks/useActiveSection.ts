import { useEffect, useState } from "react"
import { navItems, type SectionId } from "../data/content"

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("accueil")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId)
          }
        })
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    )

    navItems.forEach(({ id }) => {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  return active
}
