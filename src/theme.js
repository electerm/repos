// Apply the preference before loading CSS so navigation doesn't flash the other theme.
{
  const root = document.documentElement
  const system = window.matchMedia('(prefers-color-scheme: dark)')
  const storageKey = 'electerm-theme'
  let preference
  let button

  function applyTheme () {
    const dark = preference ? preference === 'dark' : system.matches
    root.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]').content = dark ? '#10161d' : '#ffffff'
    button?.setAttribute('aria-pressed', String(dark))
  }

  try {
    const saved = window.localStorage.getItem(storageKey)
    if (saved === 'dark' || saved === 'light') preference = saved
  } catch {
    // Storage may be disabled. The switch still works on this page.
  }
  applyTheme()
  system.addEventListener('change', applyTheme)
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle')
    applyTheme()
    button.hidden = false
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark'
      applyTheme()
      try {
        window.localStorage.setItem(storageKey, preference)
      } catch {
        // The theme is already applied even if it can't be saved.
      }
    })
  })
}
