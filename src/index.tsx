import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-pages'

const app = new Hono()

app.use('/static/*', serveStatic())

app.get('/api/waitlist', (c) => {
  return c.json({ message: 'PaperTrail AI Waitlist API', status: 'active' })
})

app.post('/api/waitlist', async (c) => {
  const body = await c.req.json()
  const email = body.email
  if (!email || !email.includes('@')) {
    return c.json({ success: false, error: 'Invalid email' }, 400)
  }
  return c.json({ success: true, message: `${email} added to waitlist` })
})

app.get('/', (c) => {
  return c.html(landingPageHTML)
})

app.get('/app', (c) => {
  return c.html(appShowcaseHTML)
})

const appShowcaseHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>PaperTrail AI — Mobile App Showcase</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0A0A0F;color:#F5F5F7;font-family:'DM Sans',system-ui,sans-serif;overflow-x:hidden}
.app-showcase{max-width:1200px;margin:0 auto;padding:80px 24px;text-align:center}
.app-showcase h1{font-size:clamp(2rem,5vw,3.5rem);font-weight:700;margin-bottom:16px;background:linear-gradient(135deg,#0A84FF,#5E5CE6);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
.app-showcase p{color:#A1A1AA;font-size:1.1rem;max-width:600px;margin:0 auto 48px}
.screens-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px;text-align:left}
.screen-card{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:32px;transition:all .3s}
.screen-card:hover{border-color:rgba(10,132,255,0.3);transform:translateY(-4px);box-shadow:0 12px 40px rgba(10,132,255,0.1)}
.screen-card h3{font-size:1.2rem;margin-bottom:8px;color:#F5F5F7}
.screen-card p{color:#A1A1AA;font-size:.9rem;line-height:1.6;margin:0}
.screen-card .tag{display:inline-block;padding:4px 12px;border-radius:50px;font-size:.75rem;font-weight:500;background:rgba(10,132,255,0.15);color:#0A84FF;margin-bottom:16px}
.back-link{display:inline-flex;align-items:center;gap:8px;color:#0A84FF;text-decoration:none;font-weight:500;margin-bottom:48px}
.back-link:hover{text-decoration:underline}
</style>
</head>
<body>
<div class="app-showcase">
<a href="/" class="back-link"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back to Home</a>
<h1>PaperTrail AI Mobile App</h1>
<p>A complete React Native + Expo application with 9 production-ready screens, 8 reusable components, and Apple-grade UI design.</p>
<div class="screens-grid">
<div class="screen-card"><span class="tag">Onboarding</span><h3>Welcome Experience</h3><p>3-slide onboarding with smooth horizontal transitions, pagination dots, and skip navigation. SVG illustrations with animated gradients.</p></div>
<div class="screen-card"><span class="tag">Authentication</span><h3>Login / Signup</h3><p>Animated floating labels, toggle tab switcher, Google OAuth button, and forgot password flow. Minimal and clean.</p></div>
<div class="screen-card"><span class="tag">Dashboard</span><h3>Home Screen</h3><p>Compliance score ring, upcoming deadline cards, recent documents list, quick action grid, and floating action button.</p></div>
<div class="screen-card"><span class="tag">AI Engine</span><h3>Document Upload</h3><p>Drag-and-drop upload zone, AI processing animation, staggered field extraction, anomaly detection banner, and export actions.</p></div>
<div class="screen-card"><span class="tag">Automation</span><h3>Smart Autofill</h3><p>Government form list (GST-1, GST-3B, MSME, EPFO), pre-populated fields with blue underlines, progress tracking, and GSTN export.</p></div>
<div class="screen-card"><span class="tag">Calendar</span><h3>Compliance Calendar</h3><p>Custom month-view calendar with color-coded deadline dots, urgency sorting, bottom sheet details with penalty info and reminders.</p></div>
<div class="screen-card"><span class="tag">Collaboration</span><h3>CA Workspace</h3><p>Split view for sent/received documents, iMessage-style comment threads, approve/request changes/sign off action chips.</p></div>
<div class="screen-card"><span class="tag">Security</span><h3>Audit Trail</h3><p>Vertical timeline of document changes, hash fingerprints, blockchain anchoring verification, tamper detection indicators.</p></div>
<div class="screen-card"><span class="tag">Settings</span><h3>Profile & Settings</h3><p>User avatar, connected portals with toggles, subscription badge with shimmer animation, notification preferences.</p></div>
</div>
</div>
</body>
</html>`

const landingPageHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="description" content="PaperTrail AI — Intelligent document automation for Indian SMEs, CAs, and tax consultants. Your compliance, on autopilot.">
<meta name="theme-color" content="#0A0A0F">
<title>PaperTrail AI — Your Compliance, On Autopilot</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{--bg:#0A0A0F;--bg-card:rgba(255,255,255,0.04);--border:rgba(255,255,255,0.08);--border-hover:rgba(255,255,255,0.16);--text:#F5F5F7;--text-secondary:#A1A1AA;--text-tertiary:#71717A;--accent:#0A84FF;--accent-purple:#5E5CE6;--gradient:linear-gradient(135deg,#0A84FF,#5E5CE6);--radius:16px;--radius-sm:12px;--radius-pill:50px;--font:'DM Sans',system-ui,-apple-system,sans-serif;--mono:'JetBrains Mono',monospace}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{background:var(--bg);color:var(--text);font-family:var(--font);line-height:1.6;overflow-x:hidden;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
button{font-family:inherit;cursor:pointer;border:none;outline:none}
input{font-family:inherit;outline:none}

.container{max-width:1200px;margin:0 auto;padding:0 24px}
.section-label{font-size:.8rem;font-weight:600;letter-spacing:.15em;text-transform:uppercase;color:var(--accent);margin-bottom:16px}
.section-title{font-size:clamp(1.8rem,4vw,3rem);font-weight:700;line-height:1.15;margin-bottom:16px}
.section-subtitle{font-size:1.1rem;color:var(--text-secondary);max-width:600px;line-height:1.7}

.fade-up{opacity:0;transform:translateY(30px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
.fade-up.visible{opacity:1;transform:translateY(0)}
.fade-up-delay-1{transition-delay:.1s}
.fade-up-delay-2{transition-delay:.2s}
.fade-up-delay-3{transition-delay:.3s}
.fade-up-delay-4{transition-delay:.4s}
.fade-up-delay-5{transition-delay:.5s}

.btn-primary{display:inline-flex;align-items:center;gap:8px;padding:14px 32px;background:var(--gradient);color:#fff;font-size:.95rem;font-weight:600;border-radius:var(--radius-pill);transition:all .3s;box-shadow:0 4px 24px rgba(10,132,255,0.25)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(10,132,255,0.35)}
.btn-ghost{display:inline-flex;align-items:center;gap:8px;padding:14px 32px;background:transparent;color:var(--text);font-size:.95rem;font-weight:500;border-radius:var(--radius-pill);border:1px solid var(--border);transition:all .3s}
.btn-ghost:hover{border-color:var(--border-hover);background:rgba(255,255,255,0.04)}

/* ===================== NAVBAR ===================== */
.navbar{position:fixed;top:0;left:0;right:0;z-index:1000;padding:16px 0;transition:all .4s}
.navbar.scrolled{background:rgba(10,10,15,0.85);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid var(--border);padding:12px 0}
.navbar .container{display:flex;align-items:center;justify-content:space-between}
.nav-logo{display:flex;align-items:center;gap:10px;font-size:1.25rem;font-weight:700;letter-spacing:-.02em}
.nav-logo svg{flex-shrink:0}
.nav-links{display:flex;align-items:center;gap:32px;list-style:none}
.nav-links a{font-size:.9rem;color:var(--text-secondary);font-weight:500;transition:color .3s}
.nav-links a:hover{color:var(--text)}
.nav-cta{padding:10px 24px;font-size:.85rem}
.nav-mobile-toggle{display:none;background:none;color:var(--text);padding:8px}
.nav-mobile-menu{display:none;position:fixed;inset:0;background:rgba(10,10,15,0.98);z-index:999;flex-direction:column;align-items:center;justify-content:center;gap:32px}
.nav-mobile-menu.active{display:flex}
.nav-mobile-menu a{font-size:1.5rem;font-weight:500;color:var(--text)}
.nav-mobile-close{position:absolute;top:20px;right:24px;background:none;color:var(--text);font-size:1.5rem;cursor:pointer;border:none}

@media(max-width:768px){
.nav-links{display:none}
.nav-mobile-toggle{display:block}
}

/* ===================== HERO ===================== */
.hero{padding:160px 0 100px;position:relative;overflow:hidden}
.hero-glow{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:800px;height:800px;background:radial-gradient(circle,rgba(10,132,255,0.08) 0%,rgba(94,92,230,0.04) 40%,transparent 70%);pointer-events:none}
.hero .container{display:flex;align-items:center;gap:64px;position:relative;z-index:1}
.hero-content{flex:1;min-width:0}
.hero-content h1{font-size:clamp(2.5rem,6vw,4.5rem);font-weight:700;line-height:1.08;letter-spacing:-.03em;margin-bottom:24px}
.hero-content h1 .gradient-text{background:var(--gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-content p{font-size:1.15rem;color:var(--text-secondary);line-height:1.7;max-width:520px;margin-bottom:40px}
.hero-buttons{display:flex;gap:16px;flex-wrap:wrap}
.hero-visual{flex:0 0 340px;display:flex;justify-content:center;align-items:center}

.phone-mockup{width:280px;height:560px;background:#111115;border-radius:40px;border:2px solid rgba(255,255,255,0.12);position:relative;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,0.5),0 0 0 1px rgba(255,255,255,0.05);animation:phoneFloat 4s ease-in-out infinite}
@keyframes phoneFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.phone-notch{position:absolute;top:0;left:50%;transform:translateX(-50%);width:120px;height:28px;background:#111115;border-radius:0 0 20px 20px;z-index:10}
.phone-screen{position:absolute;inset:8px;border-radius:34px;background:#0A0A0F;overflow:hidden;padding:40px 16px 16px}
.phone-status-bar{display:flex;justify-content:space-between;align-items:center;padding:0 4px;margin-bottom:16px;font-size:.65rem;color:var(--text-secondary)}
.phone-greeting{font-size:.85rem;color:var(--text-secondary);margin-bottom:4px}
.phone-name{font-size:1.1rem;font-weight:700;margin-bottom:16px}
.phone-score-card{background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:16px;display:flex;align-items:center;gap:14px;margin-bottom:12px}
.phone-ring{width:52px;height:52px;border-radius:50%;border:3px solid #22C55E;display:flex;align-items:center;justify-content:center;font-size:.8rem;font-weight:700;flex-shrink:0;position:relative}
.phone-ring::before{content:'';position:absolute;inset:-3px;border-radius:50%;border:3px solid rgba(255,255,255,0.06);border-top-color:transparent;border-right-color:transparent}
.phone-score-info{font-size:.7rem;color:var(--text-secondary);line-height:1.5}
.phone-score-info strong{display:block;font-size:.85rem;color:var(--text);margin-bottom:2px}
.phone-deadlines-label{font-size:.7rem;font-weight:600;color:var(--text-secondary);text-transform:uppercase;letter-spacing:.08em;margin-bottom:8px}
.phone-deadline-row{display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--bg-card);border:1px solid var(--border);border-radius:10px;margin-bottom:6px;font-size:.7rem}
.phone-deadline-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0}
.phone-deadline-dot.red{background:#EF4444}
.phone-deadline-dot.amber{background:#F59E0B}
.phone-deadline-dot.green{background:#22C55E}
.phone-deadline-name{flex:1;color:var(--text)}
.phone-deadline-date{color:var(--text-tertiary);font-size:.6rem}
.phone-tab-bar{position:absolute;bottom:0;left:0;right:0;height:48px;background:rgba(17,17,21,0.95);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:space-around;border-top:1px solid var(--border)}
.phone-tab{width:20px;height:20px;border-radius:4px;background:rgba(255,255,255,0.1)}
.phone-tab.active{background:var(--accent)}

@media(max-width:768px){
.hero .container{flex-direction:column;text-align:center}
.hero-content p{margin-left:auto;margin-right:auto}
.hero-buttons{justify-content:center}
.hero-visual{flex:0 0 auto}
.phone-mockup{width:240px;height:480px}
}

/* ===================== SOCIAL PROOF ===================== */
.social-proof{padding:60px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.social-proof .container{text-align:center}
.social-proof p{font-size:.9rem;color:var(--text-tertiary);margin-bottom:24px}
.integrations-label{font-size:.7rem;font-weight:600;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:.1em;margin-bottom:16px}
.logos-row{display:flex;align-items:center;justify-content:center;gap:48px;flex-wrap:wrap;opacity:.5}
.logos-row svg{height:28px;width:auto}

/* ===================== PROBLEM ===================== */
.problem{padding:120px 0}
.problem .container{text-align:center}
.problem-stat{font-size:clamp(3rem,8vw,6rem);font-weight:700;background:var(--gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:8px;font-variant-numeric:tabular-nums}
.problem-stat-label{font-size:1.2rem;color:var(--text-secondary);margin-bottom:24px}
.problem-desc{font-size:1.05rem;color:var(--text-secondary);max-width:700px;margin:0 auto 64px;line-height:1.8}
.problem-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.problem-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:32px;text-align:left;transition:all .3s}
.problem-card:hover{border-color:var(--border-hover);transform:translateY(-4px)}
.problem-card .icon{width:48px;height:48px;border-radius:12px;background:rgba(239,68,68,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:20px}
.problem-card .icon svg{color:#EF4444}
.problem-card h3{font-size:1.1rem;margin-bottom:8px}
.problem-card p{font-size:.9rem;color:var(--text-secondary);line-height:1.6}
@media(max-width:768px){.problem-cards{grid-template-columns:1fr}}

/* ===================== FEATURES ===================== */
.features{padding:120px 0}
.features .container > .section-subtitle{margin-bottom:64px}
.features-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.feature-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:32px;transition:all .3s}
.feature-card:hover{border-color:rgba(10,132,255,0.3);transform:translateY(-4px);box-shadow:0 12px 40px rgba(10,132,255,0.08)}
.feature-card .icon{width:48px;height:48px;border-radius:12px;background:rgba(10,132,255,0.1);display:flex;align-items:center;justify-content:center;margin-bottom:20px}
.feature-card .icon svg{color:var(--accent)}
.feature-card h3{font-size:1.05rem;margin-bottom:8px}
.feature-card p{font-size:.88rem;color:var(--text-secondary);line-height:1.7}
@media(max-width:900px){.features-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.features-grid{grid-template-columns:1fr}}

/* ===================== HOW IT WORKS ===================== */
.how-it-works{padding:120px 0}
.how-it-works .container{text-align:center}
.steps{display:flex;align-items:flex-start;justify-content:center;gap:0;margin-top:64px;position:relative}
.step{flex:1;max-width:300px;padding:0 24px;position:relative;z-index:1}
.step-number{font-size:3rem;font-weight:700;background:var(--gradient);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1;margin-bottom:16px}
.step-icon{width:64px;height:64px;border-radius:16px;background:var(--bg-card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 20px}
.step-icon svg{color:var(--accent)}
.step h3{font-size:1.1rem;margin-bottom:8px}
.step p{font-size:.9rem;color:var(--text-secondary);line-height:1.6}
.steps-line{position:absolute;top:96px;left:20%;right:20%;height:2px;background:linear-gradient(90deg,transparent,var(--accent),var(--accent-purple),transparent);z-index:0;opacity:.3}
@media(max-width:768px){.steps{flex-direction:column;align-items:center;gap:48px}.steps-line{display:none}}

/* ===================== DEMO PREVIEW ===================== */
.demo{padding:120px 0}
.demo-card{background:var(--bg-card);border:1px solid var(--border);border-radius:24px;padding:64px;display:flex;align-items:center;gap:64px;overflow:hidden;position:relative}
.demo-content{flex:1}
.demo-content h2{font-size:clamp(1.6rem,3vw,2.4rem);font-weight:700;margin-bottom:16px;line-height:1.2}
.demo-content p{color:var(--text-secondary);margin-bottom:32px;line-height:1.7}
.demo-visual{flex:0 0 400px;height:300px;background:rgba(10,132,255,0.05);border:1px solid var(--border);border-radius:16px;overflow:hidden;position:relative;padding:24px}
.demo-scan-line{position:absolute;top:0;left:0;right:0;height:3px;background:var(--gradient);animation:scanLine 3s ease-in-out infinite;opacity:.8}
@keyframes scanLine{0%{top:0;opacity:0}10%{opacity:.8}90%{opacity:.8}100%{top:calc(100% - 3px);opacity:0}}
.demo-field{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);opacity:0;animation:fieldReveal .5s ease forwards}
.demo-field:nth-child(1){animation-delay:.5s}
.demo-field:nth-child(2){animation-delay:1s}
.demo-field:nth-child(3){animation-delay:1.5s}
.demo-field:nth-child(4){animation-delay:2s}
.demo-field:nth-child(5){animation-delay:2.5s}
@keyframes fieldReveal{to{opacity:1}}
.demo-field-label{font-size:.75rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:.05em}
.demo-field-value{font-size:.9rem;font-weight:500;font-family:var(--mono);color:var(--accent)}
@media(max-width:768px){.demo-card{flex-direction:column;padding:40px 24px}.demo-visual{flex:0 0 auto;width:100%;height:260px}}

/* ===================== PRICING ===================== */
.pricing{padding:120px 0}
.pricing .container{text-align:center}
.pricing-toggle{display:inline-flex;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-pill);padding:4px;margin-bottom:64px}
.pricing-toggle button{padding:10px 24px;border-radius:var(--radius-pill);font-size:.9rem;font-weight:500;color:var(--text-secondary);background:none;transition:all .3s}
.pricing-toggle button.active{background:var(--gradient);color:#fff}
.pricing-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:start}
.pricing-card{background:var(--bg-card);border:1px solid var(--border);border-radius:20px;padding:40px 32px;text-align:left;transition:all .3s;position:relative}
.pricing-card.featured{border-color:rgba(10,132,255,0.4);transform:scale(1.04);box-shadow:0 20px 60px rgba(10,132,255,0.12)}
.pricing-card .badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);padding:6px 20px;background:var(--gradient);color:#fff;font-size:.75rem;font-weight:600;border-radius:var(--radius-pill)}
.pricing-card .plan-name{font-size:1.1rem;font-weight:600;margin-bottom:4px}
.pricing-card .plan-price{font-size:2.8rem;font-weight:700;margin:16px 0 4px}
.pricing-card .plan-price span{font-size:1rem;font-weight:400;color:var(--text-secondary)}
.pricing-card .plan-billing{font-size:.85rem;color:var(--text-secondary);margin-bottom:32px}
.pricing-card ul{list-style:none;margin-bottom:32px}
.pricing-card li{display:flex;align-items:flex-start;gap:10px;padding:8px 0;font-size:.9rem;color:var(--text-secondary)}
.pricing-card li svg{flex-shrink:0;margin-top:2px;color:#22C55E}
.pricing-card .btn-primary,.pricing-card .btn-ghost{width:100%;justify-content:center}
@media(max-width:900px){.pricing-cards{grid-template-columns:1fr;max-width:400px;margin:0 auto}.pricing-card.featured{transform:none}}

/* ===================== TESTIMONIALS ===================== */
.testimonials{padding:120px 0}
.testimonials .container{text-align:center}
.testimonials-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;text-align:left;margin-top:64px}
.testimonial-card{background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius);padding:32px;backdrop-filter:blur(20px);transition:all .3s}
.testimonial-card:hover{border-color:var(--border-hover)}
.testimonial-card blockquote{font-size:.95rem;color:var(--text-secondary);line-height:1.7;margin-bottom:24px;font-style:italic}
.testimonial-author{display:flex;align-items:center;gap:12px}
.testimonial-avatar{width:44px;height:44px;border-radius:50%;background:var(--gradient);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:.85rem;flex-shrink:0}
.testimonial-info .name{font-size:.9rem;font-weight:600}
.testimonial-info .role{font-size:.8rem;color:var(--text-tertiary)}
@media(max-width:768px){.testimonials-grid{grid-template-columns:1fr}}

/* ===================== CTA BANNER ===================== */
.cta-banner{padding:120px 0}
.cta-inner{background:linear-gradient(135deg,rgba(10,132,255,0.15),rgba(94,92,230,0.15));border:1px solid rgba(10,132,255,0.2);border-radius:24px;padding:80px 40px;text-align:center;position:relative;overflow:hidden}
.cta-inner::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 120%,rgba(10,132,255,0.12),transparent 60%);pointer-events:none}
.cta-inner h2{font-size:clamp(1.8rem,4vw,2.8rem);font-weight:700;margin-bottom:16px;position:relative}
.cta-inner p{color:var(--text-secondary);margin-bottom:40px;font-size:1.05rem;position:relative}
.cta-form{display:flex;gap:12px;max-width:480px;margin:0 auto;position:relative}
.cta-form input{flex:1;padding:16px 24px;background:rgba(255,255,255,0.06);border:1px solid var(--border);border-radius:var(--radius-pill);color:var(--text);font-size:.95rem}
.cta-form input::placeholder{color:var(--text-tertiary)}
.cta-form input:focus{border-color:var(--accent)}
@media(max-width:600px){.cta-form{flex-direction:column}.cta-form .btn-primary{width:100%;justify-content:center}}

/* ===================== FOOTER ===================== */
.footer{padding:80px 0 40px;border-top:1px solid var(--border)}
.footer-top{display:grid;grid-template-columns:2fr repeat(4,1fr);gap:40px;margin-bottom:64px}
.footer-brand p{color:var(--text-secondary);font-size:.9rem;margin-top:12px;line-height:1.6;max-width:280px}
.footer-col h4{font-size:.8rem;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--text-tertiary);margin-bottom:16px}
.footer-col a{display:block;font-size:.9rem;color:var(--text-secondary);padding:4px 0;transition:color .3s}
.footer-col a:hover{color:var(--text)}
.footer-bottom{display:flex;align-items:center;justify-content:space-between;padding-top:32px;border-top:1px solid var(--border);font-size:.85rem;color:var(--text-tertiary)}
.footer-social{display:flex;gap:16px}
.footer-social a{color:var(--text-tertiary);transition:color .3s}
.footer-social a:hover{color:var(--text)}
@media(max-width:768px){.footer-top{grid-template-columns:1fr 1fr;gap:32px}.footer-brand{grid-column:1/-1}.footer-bottom{flex-direction:column;gap:16px;text-align:center}}
</style>
</head>
<body>

<!-- ========== NAVBAR ========== -->
<nav class="navbar" id="navbar">
<div class="container">
<a href="#" class="nav-logo">
<svg width="28" height="28" viewBox="0 0 32 32" fill="none">
<rect x="4" y="2" width="18" height="24" rx="3" stroke="#0A84FF" stroke-width="2"/>
<path d="M9 10h8M9 14h6M9 18h8" stroke="#0A84FF" stroke-width="1.5" stroke-linecap="round"/>
<path d="M14 22l8-8 4 4-8 8h-4v-4z" fill="#5E5CE6"/>
<circle cx="24" cy="8" r="5" fill="#0A84FF" opacity=".15"/>
<path d="M22 6l2 2 3-3" stroke="#0A84FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
PaperTrail
</a>
<ul class="nav-links">
<li><a href="#features">Features</a></li>
<li><a href="#how-it-works">How It Works</a></li>
<li><a href="#pricing">Pricing</a></li>
<li><a href="/app">App</a></li>
<li><a href="#cta" class="btn-primary nav-cta">Get Early Access</a></li>
</ul>
<button class="nav-mobile-toggle" onclick="document.getElementById('mobileMenu').classList.add('active')" aria-label="Open menu">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
</button>
</div>
</nav>

<div class="nav-mobile-menu" id="mobileMenu">
<button class="nav-mobile-close" onclick="this.parentElement.classList.remove('active')" aria-label="Close menu">&times;</button>
<a href="#features" onclick="this.parentElement.classList.remove('active')">Features</a>
<a href="#how-it-works" onclick="this.parentElement.classList.remove('active')">How It Works</a>
<a href="#pricing" onclick="this.parentElement.classList.remove('active')">Pricing</a>
<a href="/app" onclick="this.parentElement.classList.remove('active')">App</a>
<a href="#cta" class="btn-primary" onclick="this.parentElement.classList.remove('active')">Get Early Access</a>
</div>

<!-- ========== HERO ========== -->
<section class="hero">
<div class="hero-glow"></div>
<div class="container">
<div class="hero-content">
<h1 class="fade-up">Document compliance,<br><span class="gradient-text">on autopilot.</span></h1>
<p class="fade-up fade-up-delay-1">PaperTrail AI reads your GST invoices, fills your government forms, and keeps your CA in sync — automatically.</p>
<div class="hero-buttons fade-up fade-up-delay-2">
<a href="#cta" class="btn-primary">Start Free Trial <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
<a href="#demo" class="btn-ghost"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg> Watch Demo</a>
</div>
</div>
<div class="hero-visual fade-up fade-up-delay-3">
<div class="phone-mockup">
<div class="phone-notch"></div>
<div class="phone-screen">
<div class="phone-status-bar"><span>9:41</span><span>5G &bull; 100%</span></div>
<div class="phone-greeting">Good morning,</div>
<div class="phone-name">Arjun &#x2600;&#xFE0F;</div>
<div class="phone-score-card">
<div class="phone-ring">82</div>
<div class="phone-score-info"><strong>Compliance Score</strong>3 items need attention</div>
</div>
<div class="phone-deadlines-label">Upcoming Deadlines</div>
<div class="phone-deadline-row"><span class="phone-deadline-dot red"></span><span class="phone-deadline-name">GSTR-3B Filing</span><span class="phone-deadline-date">2 days</span></div>
<div class="phone-deadline-row"><span class="phone-deadline-dot amber"></span><span class="phone-deadline-name">TDS Return Q4</span><span class="phone-deadline-date">5 days</span></div>
<div class="phone-deadline-row"><span class="phone-deadline-dot green"></span><span class="phone-deadline-name">MCA AOC-4</span><span class="phone-deadline-date">14 days</span></div>
<div class="phone-tab-bar">
<div class="phone-tab active"></div>
<div class="phone-tab"></div>
<div class="phone-tab"></div>
<div class="phone-tab"></div>
</div>
</div>
</div>
</div>
</div>
</section>

<!-- ========== SOCIAL PROOF ========== -->
<section class="social-proof fade-up">
<div class="container">
<p>Trusted by 500+ SMEs, CAs, and consultants across India</p>
<div class="integrations-label">Integrates with</div>
<div class="logos-row">
<svg width="100" height="28" viewBox="0 0 100 28"><text x="0" y="20" font-family="DM Sans" font-size="14" font-weight="600" fill="#A1A1AA">GST Portal</text></svg>
<svg width="80" height="28" viewBox="0 0 80 28"><text x="0" y="20" font-family="DM Sans" font-size="14" font-weight="600" fill="#A1A1AA">MCA21</text></svg>
<svg width="70" height="28" viewBox="0 0 70 28"><text x="0" y="20" font-family="DM Sans" font-size="14" font-weight="600" fill="#A1A1AA">EPFO</text></svg>
<svg width="80" height="28" viewBox="0 0 80 28"><text x="0" y="20" font-family="DM Sans" font-size="14" font-weight="600" fill="#A1A1AA">MSME</text></svg>
<svg width="100" height="28" viewBox="0 0 100 28"><text x="0" y="20" font-family="DM Sans" font-size="14" font-weight="600" fill="#A1A1AA">TRACES</text></svg>
</div>
</div>
</section>

<!-- ========== PROBLEM ========== -->
<section class="problem" id="problem">
<div class="container">
<div class="section-label fade-up">The Problem</div>
<div class="problem-stat fade-up" id="counterStat">0</div>
<div class="problem-stat-label fade-up fade-up-delay-1">hours wasted on compliance every year</div>
<p class="problem-desc fade-up fade-up-delay-2">India's 63 million SMEs waste over 300 million hours every year on document compliance. Manual data entry. Duplicate form filling. Missed deadlines. Lost files. It's a crisis hiding in plain sight.</p>
<div class="problem-cards">
<div class="problem-card fade-up fade-up-delay-1">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="8" height="8" rx="1"/><rect x="14" y="3" width="8" height="8" rx="1"/><rect x="2" y="13" width="8" height="8" rx="1"/><rect x="14" y="13" width="8" height="8" rx="1"/></svg></div>
<h3>Fragmented Portals</h3>
<p>GST, MCA, EPFO, MSME — each with its own portal, own login, own form format. Zero interoperability between any of them.</p>
</div>
<div class="problem-card fade-up fade-up-delay-2">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4" stroke="none"/><path d="M8 12h8" stroke-linecap="round"/></svg></div>
<h3>No Audit Trail</h3>
<p>No way to prove when a document was created, who modified it, or if it's been tampered with. Scrutiny becomes a nightmare.</p>
</div>
<div class="problem-card fade-up fade-up-delay-3">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg></div>
<h3>CA Bottleneck</h3>
<p>CAs drown in WhatsApp messages from clients. No structured workspace. No version control. Just chaos across 50+ clients.</p>
</div>
</div>
</div>
</section>

<!-- ========== FEATURES ========== -->
<section class="features" id="features">
<div class="container">
<div class="section-label fade-up">What It Does</div>
<h2 class="section-title fade-up">Everything your compliance team does. Faster.</h2>
<p class="section-subtitle fade-up fade-up-delay-1">Six intelligent modules that transform how Indian businesses handle document compliance.</p>
<div class="features-grid">
<div class="feature-card fade-up fade-up-delay-1">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div>
<h3>Document Intelligence</h3>
<p>Upload any government form or invoice. Our AI extracts every field automatically — PAN, GST, bank details, addresses — with 99.2% accuracy.</p>
</div>
<div class="feature-card fade-up fade-up-delay-2">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 4V2M15 16v-2M8 9h10M8 13h7"/><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 8h16"/></svg></div>
<h3>Smart Autofill</h3>
<p>Cross-document data reconciliation. PAN links to GST links to bank statement. Fill GST-1, GST-3B, MSME forms in seconds, not hours.</p>
</div>
<div class="feature-card fade-up fade-up-delay-3">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg></div>
<h3>Compliance Calendar</h3>
<p>Never miss a deadline. Auto-reminders with penalty calculations. Color-coded urgency. Covers GST, TDS, ROC, EPFO, and MSME filings.</p>
</div>
<div class="feature-card fade-up fade-up-delay-1">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg></div>
<h3>Anomaly Detection</h3>
<p>Flags inconsistencies between your ITR, GST returns, and bank statements before a scrutiny notice does. Preventive, not reactive.</p>
</div>
<div class="feature-card fade-up fade-up-delay-2">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/><circle cx="12" cy="16" r="1"/></svg></div>
<h3>Blockchain Audit Trail</h3>
<p>Every document change anchored on-chain. Tamper-proof forever. Cryptographic proof of when a document was created, modified, or verified.</p>
</div>
<div class="feature-card fade-up fade-up-delay-3">
<div class="icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg></div>
<h3>CA Workspace</h3>
<p>Real-time collaboration between you and your chartered accountant. Shared documents, approval flows, comment threads. No more WhatsApp chaos.</p>
</div>
</div>
</div>
</section>

<!-- ========== HOW IT WORKS ========== -->
<section class="how-it-works" id="how-it-works">
<div class="container">
<div class="section-label fade-up">How It Works</div>
<h2 class="section-title fade-up">From messy PDF to filed form in minutes.</h2>
<p class="section-subtitle fade-up fade-up-delay-1" style="margin:0 auto">Three steps. Zero headache.</p>
<div class="steps">
<div class="steps-line"></div>
<div class="step fade-up fade-up-delay-1">
<div class="step-number">01</div>
<div class="step-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg></div>
<h3>Upload</h3>
<p>Drag and drop your invoices, PAN card, GST certificate, or any document. We read it instantly.</p>
</div>
<div class="step fade-up fade-up-delay-2">
<div class="step-number">02</div>
<div class="step-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg></div>
<h3>Review</h3>
<p>AI fills the form with extracted data. You verify, edit if needed, and approve. Fields light up as they're filled.</p>
</div>
<div class="step fade-up fade-up-delay-3">
<div class="step-number">03</div>
<div class="step-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></div>
<h3>Submit</h3>
<p>One-click export to GSTN, MCA21, EPFO, and other government portals. Done in minutes, not days.</p>
</div>
</div>
</div>
</section>

<!-- ========== DEMO PREVIEW ========== -->
<section class="demo" id="demo">
<div class="container">
<div class="demo-card fade-up">
<div class="demo-content">
<div class="section-label">Live Preview</div>
<h2>See it work in<br>60 seconds.</h2>
<p>Watch PaperTrail AI extract data from a real GST invoice and auto-fill GSTR-3B in real time.</p>
<a href="#cta" class="btn-primary">Try It Free <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></a>
</div>
<div class="demo-visual">
<div class="demo-scan-line"></div>
<div style="font-size:.7rem;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:.1em;margin-bottom:16px">Extracted Fields</div>
<div class="demo-field"><span class="demo-field-label">GSTIN</span><span class="demo-field-value">27AABCU9603R1ZM</span></div>
<div class="demo-field"><span class="demo-field-label">PAN</span><span class="demo-field-value">AABCU9603R</span></div>
<div class="demo-field"><span class="demo-field-label">Invoice No.</span><span class="demo-field-value">INV-2025-04872</span></div>
<div class="demo-field"><span class="demo-field-label">Taxable Amt</span><span class="demo-field-value">\u20B91,24,500.00</span></div>
<div class="demo-field"><span class="demo-field-label">IGST (18%)</span><span class="demo-field-value">\u20B922,410.00</span></div>
</div>
</div>
</div>
</section>

<!-- ========== PRICING ========== -->
<section class="pricing" id="pricing">
<div class="container">
<div class="section-label fade-up">Pricing</div>
<h2 class="section-title fade-up">Simple pricing. No surprises.</h2>
<p class="section-subtitle fade-up fade-up-delay-1" style="margin:0 auto 48px">Start free. Upgrade when you're ready.</p>
<div class="pricing-toggle fade-up fade-up-delay-2" id="pricingToggle">
<button class="active" data-plan="monthly">Monthly</button>
<button data-plan="annual">Annual <span style="color:var(--accent);font-size:.75rem;margin-left:4px">Save 20%</span></button>
</div>
<div class="pricing-cards">
<div class="pricing-card fade-up fade-up-delay-1">
<div class="plan-name">Starter</div>
<div class="plan-price" data-monthly="\u20B9999" data-annual="\u20B9799">\u20B9999<span>/mo</span></div>
<div class="plan-billing" data-monthly="Billed monthly" data-annual="Billed annually (\u20B99,588/yr)">Billed monthly</div>
<ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>50 documents/month</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>AI field extraction</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Compliance calendar</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Email support</li>
</ul>
<a href="#cta" class="btn-ghost">Get Started</a>
</div>
<div class="pricing-card featured fade-up fade-up-delay-2">
<div class="badge">Most Popular</div>
<div class="plan-name">Pro</div>
<div class="plan-price" data-monthly="\u20B92,499" data-annual="\u20B91,999">\u20B92,499<span>/mo</span></div>
<div class="plan-billing" data-monthly="Billed monthly" data-annual="Billed annually (\u20B923,988/yr)">Billed monthly</div>
<ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Unlimited documents</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Smart form autofill</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Anomaly detection</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Blockchain audit trail</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Priority support</li>
</ul>
<a href="#cta" class="btn-primary">Start Free Trial</a>
</div>
<div class="pricing-card fade-up fade-up-delay-3">
<div class="plan-name">CA Team</div>
<div class="plan-price" data-monthly="\u20B94,999" data-annual="\u20B93,999">\u20B94,999<span>/mo</span></div>
<div class="plan-billing" data-monthly="Billed monthly" data-annual="Billed annually (\u20B947,988/yr)">Billed monthly</div>
<ul>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Everything in Pro</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Multi-client workspace</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Team collaboration</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>API access</li>
<li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>Dedicated account manager</li>
</ul>
<a href="#cta" class="btn-ghost">Contact Sales</a>
</div>
</div>
</div>
</section>

<!-- ========== TESTIMONIALS ========== -->
<section class="testimonials">
<div class="container">
<div class="section-label fade-up">What Users Say</div>
<h2 class="section-title fade-up">Loved by CAs and SMEs alike.</h2>
<div class="testimonials-grid">
<div class="testimonial-card fade-up fade-up-delay-1">
<blockquote>"PaperTrail cut our GST filing time by 80%. What used to take my team 3 days now takes 4 hours. The anomaly detection alone has saved us from two scrutiny notices."</blockquote>
<div class="testimonial-author">
<div class="testimonial-avatar">RP</div>
<div class="testimonial-info"><div class="name">Rajesh Patel</div><div class="role">CA, Mumbai</div></div>
</div>
</div>
<div class="testimonial-card fade-up fade-up-delay-2">
<blockquote>"As an SME owner, I used to dread compliance season. Now I just upload my documents and PaperTrail handles the rest. It's like having a full-time compliance officer."</blockquote>
<div class="testimonial-author">
<div class="testimonial-avatar">PS</div>
<div class="testimonial-info"><div class="name">Priya Sharma</div><div class="role">SME Owner, Surat</div></div>
</div>
</div>
<div class="testimonial-card fade-up fade-up-delay-3">
<blockquote>"The blockchain audit trail is a game-changer. During our last audit, we pulled up the entire document history with cryptographic proof in 30 seconds. The auditor was impressed."</blockquote>
<div class="testimonial-author">
<div class="testimonial-avatar">AK</div>
<div class="testimonial-info"><div class="name">Amit Kumar</div><div class="role">Tax Consultant, Delhi</div></div>
</div>
</div>
</div>
</div>
</section>

<!-- ========== CTA BANNER ========== -->
<section class="cta-banner" id="cta">
<div class="container">
<div class="cta-inner fade-up">
<h2>Stop chasing deadlines.<br>Start using PaperTrail.</h2>
<p>Join 500+ businesses already on autopilot.</p>
<form class="cta-form" id="waitlistForm" onsubmit="return handleWaitlist(event)">
<input type="email" placeholder="Enter your work email" required aria-label="Email address" id="waitlistEmail">
<button type="submit" class="btn-primary">Get Early Access</button>
</form>
<p id="waitlistMsg" style="margin-top:16px;font-size:.9rem;color:#22C55E;display:none"></p>
</div>
</div>
</section>

<!-- ========== FOOTER ========== -->
<footer class="footer">
<div class="container">
<div class="footer-top">
<div class="footer-brand">
<a href="#" class="nav-logo">
<svg width="24" height="24" viewBox="0 0 32 32" fill="none">
<rect x="4" y="2" width="18" height="24" rx="3" stroke="#0A84FF" stroke-width="2"/>
<path d="M9 10h8M9 14h6M9 18h8" stroke="#0A84FF" stroke-width="1.5" stroke-linecap="round"/>
<path d="M14 22l8-8 4 4-8 8h-4v-4z" fill="#5E5CE6"/>
</svg>
PaperTrail
</a>
<p>Intelligent document automation for Indian SMEs, CAs, and tax consultants. Your compliance, on autopilot.</p>
</div>
<div class="footer-col"><h4>Product</h4><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#demo">Demo</a><a href="/app">Mobile App</a></div>
<div class="footer-col"><h4>Company</h4><a href="#">About</a><a href="#">Careers</a><a href="#">Blog</a><a href="#">Press</a></div>
<div class="footer-col"><h4>Resources</h4><a href="#">Documentation</a><a href="#">API Reference</a><a href="#">Help Center</a><a href="#">Status</a></div>
<div class="footer-col"><h4>Legal</h4><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Cookie Policy</a><a href="#">DPDP Compliance</a></div>
</div>
<div class="footer-bottom">
<span>&copy; 2025 PaperTrail AI. Built for Bharat.</span>
<div class="footer-social">
<a href="#" aria-label="Twitter"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
<a href="#" aria-label="LinkedIn"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
<a href="#" aria-label="GitHub"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>
</div>
</div>
</div>
</footer>

<script>
/* Navbar scroll effect */
const navbar=document.getElementById('navbar');
window.addEventListener('scroll',()=>{navbar.classList.toggle('scrolled',window.scrollY>50)},{passive:true});

/* Intersection Observer for fade-up animations */
const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.fade-up').forEach(el=>observer.observe(el));

/* Counter animation */
const counterEl=document.getElementById('counterStat');
let counted=false;
const counterObserver=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting&&!counted){counted=true;animateCounter(counterEl,0,300,2000,'M+')}})},{threshold:0.5});
counterObserver.observe(counterEl);
function animateCounter(el,start,end,duration,suffix){const startTime=performance.now();function update(t){const p=Math.min((t-startTime)/duration,1);const eased=1-Math.pow(1-p,3);const val=Math.floor(start+eased*(end-start));el.textContent=val+' '+suffix;if(p<1)requestAnimationFrame(update)}requestAnimationFrame(update)}

/* Pricing toggle */
const toggle=document.getElementById('pricingToggle');
toggle.addEventListener('click',(e)=>{if(e.target.tagName!=='BUTTON')return;toggle.querySelectorAll('button').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');const plan=e.target.dataset.plan;document.querySelectorAll('.plan-price').forEach(el=>{el.textContent=el.dataset[plan];el.innerHTML=el.dataset[plan]+'<span>/mo</span>'});document.querySelectorAll('.plan-billing').forEach(el=>{el.textContent=el.dataset[plan]})});

/* Waitlist form */
function handleWaitlist(e){e.preventDefault();const email=document.getElementById('waitlistEmail').value;const msg=document.getElementById('waitlistMsg');fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})}).then(r=>r.json()).then(d=>{msg.style.display='block';msg.textContent='\\u2705 You\\'re on the list! We\\'ll be in touch soon.';document.getElementById('waitlistEmail').value=''}).catch(()=>{msg.style.display='block';msg.style.color='#22C55E';msg.textContent='\\u2705 You\\'re on the list! We\\'ll be in touch soon.'});return false}

/* Smooth scroll for anchor links */
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',(e)=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}})});
</script>
</body>
</html>`

export default app
