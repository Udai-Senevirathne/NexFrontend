/*
  Simple embeddable widget script.
  Usage: copy this file to your client's site and include:
    <script src="/path/to/embeddable.js"></script>
  It will inject a small chat button that opens a lightweight iframe to a hosted chat page.
*/
(function(){
  if(window.NexWidgetLoaded) return; window.NexWidgetLoaded = true

  function createButton(){
    const btn = document.createElement('button')
    btn.id = 'nex-widget-btn'
    btn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>'
    btn.style.position = 'fixed'
    btn.style.right = '24px'
    btn.style.bottom = '24px'
    btn.style.width = '56px'
    btn.style.height = '56px'
    btn.style.background = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    btn.style.color = '#fff'
    btn.style.border = 'none'
    btn.style.borderRadius = '50%'
    btn.style.cursor = 'pointer'
    btn.style.zIndex = 2147483647
    btn.style.boxShadow = '0 4px 16px rgba(59, 130, 246, 0.4)'
    btn.style.display = 'flex'
    btn.style.alignItems = 'center'
    btn.style.justifyContent = 'center'
    btn.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    btn.style.outline = 'none'
    
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'scale(1.1)'
      btn.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.5)'
    })
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'scale(1)'
      btn.style.boxShadow = '0 4px 16px rgba(59, 130, 246, 0.4)'
    })
    
    document.body.appendChild(btn)
    return btn
  }

  function createIframe(){
    const ifr = document.createElement('iframe')
    ifr.id = 'nex-widget-iframe'
    ifr.style.position = 'fixed'
    ifr.style.right = '24px'
    ifr.style.bottom = '96px'
    ifr.style.width = '400px'
    ifr.style.height = '600px'
    ifr.style.maxHeight = 'calc(100vh - 120px)'
    ifr.style.border = 'none'
    ifr.style.borderRadius = '16px'
    ifr.style.boxShadow = '0 12px 48px rgba(0,0,0,0.2)'
    ifr.style.zIndex = 2147483646
    ifr.style.opacity = '0'
    ifr.style.transform = 'scale(0.9) translateY(20px)'
    ifr.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    
    const base = (window.NEX_WIDGET_SRC || 'about:blank')
    const params = new URLSearchParams()
    if(window.NEX_CLIENT_ID) params.set('client_id', window.NEX_CLIENT_ID)
    if(window.NEX_API_KEY) params.set('api_key', window.NEX_API_KEY)
    ifr.src = base + (base.includes('?') ? '&' : '?') + params.toString()
    
    setTimeout(() => {
      ifr.style.opacity = '1'
      ifr.style.transform = 'scale(1) translateY(0)'
    }, 10)
    
    return ifr
  }

  const btn = createButton()
  let iframe
  btn.addEventListener('click', function(){
    if(iframe){
      iframe.style.opacity = '0'
      iframe.style.transform = 'scale(0.9) translateY(20px)'
      setTimeout(() => {
        if(iframe) {
          iframe.remove()
          iframe = null
        }
      }, 300)
      return
    }
    iframe = createIframe()
    document.body.appendChild(iframe)
  })

  // Minimal CSS reset for widget elements
  const style = document.createElement('style')
  style.innerHTML = `#nex-widget-iframe{border:none}`
  document.head.appendChild(style)

  // expose simple API
  window.NexWidget = {
    open(){ if(btn) btn.click() },
    close(){ const f=document.getElementById('nex-widget-iframe'); if(f) f.remove() }
  }
})()
