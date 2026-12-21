// Tiedosto suoritetaan vain etusivulla ja laskureissa. Älä välitä jaettuja
// laskelmia tai käyttäjän syötteitä mainosverkkoon.
;(() => {
  const ad = document.querySelector('[data-publisher-slot]')
  if (!ad || location.search || location.hash.includes('=') || window.self !== window.top) return
  const publisher = ad.dataset.adClient
  const fc = window.googlefc = window.googlefc || {}
  fc.callbackQueue = fc.callbackQueue || []
  let requested = false
  fc.callbackQueue.push({
    CONSENT_API_READY: () => {
      if (typeof window.__tcfapi !== 'function') return
      window.__tcfapi('addEventListener', 2, (tc, success) => {
        if (!success || !tc) return
        const ready = ['tcloaded','useractioncomplete'].includes(tc.eventStatus)
        // 755 = Google Advertising Products. Google arvioi muut signaalit TCF:n mukaan.
        const allowed = tc.gdprApplies === false || (tc.gdprApplies === true && ready &&
          tc.purpose?.consents?.[1] === true && tc.vendor?.consents?.[755] === true)
        if (!allowed || requested || location.search) return
        requested = true
        ad.parentElement.hidden = false
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      })
    }
  })
  // AdSense käynnistää Google-tilillä julkaistun suostumusviestin.
  const tag = document.createElement('script')
  tag.async = true
  tag.crossOrigin = 'anonymous'
  tag.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + publisher
  tag.onerror = () => { ad.parentElement.hidden = true }
  document.head.appendChild(tag)
})()
