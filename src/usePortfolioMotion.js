import { useEffect, useState } from 'react'

export default function usePortfolioMotion() {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const main = document.querySelector('main')
    const sections = [...main.querySelectorAll('section[id]')]
    let frame = 0
    const updateSection = () => {
      frame = 0
      const guide = window.innerHeight * 0.35
      const current = sections.find(section => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= guide && bounds.bottom > guide
      })
      setActiveSection(current?.id || '')
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateSection)
    }
    updateSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!('IntersectionObserver' in window)) return
    const main = document.querySelector('main')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.06 })
    const prepare = () => {
      if (preference.matches) return
      main.querySelectorAll('.section-heading, .work-card, .technology-tile, .experience-details article, .about-copy, .about-practice').forEach(element => {
        if (element.classList.contains('reveal-ready')) return
        const siblings = [...element.parentElement.children]
        const index = siblings.indexOf(element)
        element.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 65}ms`)
        // Keep content already in view visible; animate only on arrival.
        if (element.getBoundingClientRect().top < window.innerHeight) {
          element.classList.add('revealed')
        }
        element.classList.add('reveal-ready')
        observer.observe(element)
      })
    }
    const revealFocused = event => {
      event.target.closest('.reveal-ready')?.classList.add('revealed')
    }
    const onPreferenceChange = () => {
      if (preference.matches) main.querySelectorAll('.reveal-ready').forEach(element => element.classList.add('revealed'))
      else prepare()
    }
    prepare()
    const mutations = new MutationObserver(prepare)
    mutations.observe(main, { childList: true, subtree: true })
    main.addEventListener('focusin', revealFocused)
    preference.addEventListener('change', onPreferenceChange)
    return () => {
      observer.disconnect()
      mutations.disconnect()
      main.removeEventListener('focusin', revealFocused)
      preference.removeEventListener('change', onPreferenceChange)
      main.querySelectorAll('.reveal-ready').forEach(element => element.classList.remove('reveal-ready', 'revealed'))
    }
  }, [])

  return activeSection
}
