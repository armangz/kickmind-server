// ===========================================================================
// KickMind Server
// ---------------------------------------------------------------------------
// Endpoints:
//   GET  /                        Landing page
//   GET  /terms                   redirect to /terms/es by Accept-Language
//   GET  /terms/es | /terms/en    Terms & conditions
//   GET  /privacy                 redirect to /privacy/es by Accept-Language
//   GET  /privacy/es | /privacy/en   Privacy policy
//   GET  /healthz                 liveness probe
// ===========================================================================

import express from 'express'
import { fileURLToPath } from 'url'

const PORT = process.env.PORT || 3000
const PUBLIC_BASE = process.env.PUBLIC_BASE || 'https://kickmind.hdevlatam.tech'
const SUPPORT_EMAIL = 'developerslatamh@gmail.com'

const app = express()
app.set('trust proxy', true)

// ---------------------------------------------------------------------------
// Health check
// ---------------------------------------------------------------------------
app.get('/healthz', (_req, res) => res.send('ok'))

// ---------------------------------------------------------------------------
// Legal page template
// ---------------------------------------------------------------------------
function renderLegalPage({ title, lang, bodyHtml, switchLangUrl, switchLangLabel }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1120">
  <title>${title} — KickMind</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 24px 20px 60px; background: #0b1120; color: #e2e8f0;
           font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
           line-height: 1.6; max-width: 720px; margin-left: auto; margin-right: auto; }
    h1 { font-size: 22px; font-weight: 600; color: #fbbf24; margin: 0 0 6px; }
    h2 { font-size: 15px; font-weight: 600; color: #facc15; margin: 28px 0 8px; }
    p, li { font-size: 14px; color: #cbd5e1; }
    ul { padding-left: 20px; }
    .lead { color: #94a3b8; font-size: 12px; opacity: 0.8; margin: 0 0 22px; }
    a { color: #fbbf24; }
    .lang-switch { font-size: 12px; margin-bottom: 14px; }
    .footer { margin-top: 32px; padding-top: 18px; border-top: 1px solid #1e293b;
              font-size: 11px; color: #94a3b8; opacity: 0.7; }
    code { background: #1e293b; padding: 1px 6px; border-radius: 4px;
           color: #fde68a; font-size: 12px; }
  </style>
</head>
<body>
  <div class="lang-switch"><a href="${switchLangUrl}">${switchLangLabel}</a></div>
  <h1>${title}</h1>
  ${bodyHtml}
  <div class="footer">
    <a href="/terms/${lang}">Terms</a> · <a href="/privacy/${lang}">Privacy</a>
    · <a href="${PUBLIC_BASE}">${PUBLIC_BASE.replace('https://', '')}</a>
  </div>
</body>
</html>`
}

// ---------------------------------------------------------------------------
// Terms & Conditions — Spanish
// ---------------------------------------------------------------------------
const TERMS_ES = `
  <p class="lead">Última actualización: 29 de mayo de 2026</p>

  <h2>1. Sobre KickMind</h2>
  <p>KickMind es una aplicación de trivia de fútbol para smartwatch HarmonyOS (Huawei Watch)
     desarrollada por <strong>hdevlatam</strong>. La app presenta 4 minijuegos en los que el
     usuario debe adivinar jugadores de fútbol profesional a través de pistas como nombres
     desordenados, historial de clubes, datos de carrera y categorías de perfil.</p>

  <h2>2. Naturaleza del contenido</h2>
  <p>KickMind es un juego de entretenimiento y trivia. Los datos de los jugadores (nombre,
     nacionalidad, club, dorsal, palmarés) son información pública disponible en fuentes
     abiertas. KickMind <strong>no está afiliada</strong> a la FIFA, UEFA, ninguna liga,
     federación, club ni jugador individual. Los nombres se usan como referencias factuales
     bajo el principio de uso legítimo.</p>

  <h2>3. Aceptación de uso</h2>
  <p>Al instalar y usar KickMind usted acepta estos términos. Si no está de acuerdo, no
     instale ni use la aplicación.</p>

  <h2>4. Cuenta de usuario</h2>
  <p>KickMind permite iniciar sesión con su HUAWEI ID para obtener su dirección de correo
     electrónico como identificador. Esta funcionalidad es <strong>opcional</strong>. Si no
     inicia sesión, se le asigna un identificador único (UUID) generado localmente en su
     dispositivo. El progreso del juego se almacena localmente en el smartwatch.</p>

  <h2>5. Propiedad intelectual</h2>
  <p>El diseño, código fuente, mecánicas de juego e interfaz de KickMind son propiedad de
     hdevlatam. Los nombres de jugadores, clubes, ligas y selecciones nacionales son marcas
     registradas de sus respectivos propietarios y se usan aquí únicamente con fines
     informativos y de entretenimiento.</p>

  <h2>6. Limitación de responsabilidad</h2>
  <p>KickMind se proporciona "tal cual", sin garantías expresas o implícitas. hdevlatam no
     será responsable por daños directos, indirectos, incidentales o consecuentes derivados
     del uso de la aplicación, incluyendo pero no limitado a: pérdida de datos, interrupción
     del servicio o inexactitudes en la información de los jugadores.</p>

  <h2>7. Cambios en los términos</h2>
  <p>Podemos actualizar estos términos. La versión vigente está siempre en
     <code>${PUBLIC_BASE}/terms</code>. El uso continuado de la app después de un cambio
     constituye su aceptación.</p>

  <h2>8. Contacto</h2>
  <p>Si tiene preguntas sobre estos términos, escriba a
     <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
`

// ---------------------------------------------------------------------------
// Terms & Conditions — English
// ---------------------------------------------------------------------------
const TERMS_EN = `
  <p class="lead">Last updated: May 29, 2026</p>

  <h2>1. About KickMind</h2>
  <p>KickMind is a football trivia application for HarmonyOS smartwatch (Huawei Watch)
     developed by <strong>hdevlatam</strong>. The app features 4 mini-games where users
     guess professional football players through clues such as scrambled names, club
     history, career facts, and profile categories.</p>

  <h2>2. Nature of content</h2>
  <p>KickMind is an entertainment and trivia game. Player data (name, nationality, club,
     shirt number, achievements) is publicly available information from open sources.
     KickMind is <strong>not affiliated</strong> with FIFA, UEFA, any league, federation,
     club or individual player. Names are used as factual references under fair-use
     principles.</p>

  <h2>3. Acceptance of use</h2>
  <p>By installing and using KickMind you accept these terms. If you do not agree, do not
     install or use the application.</p>

  <h2>4. User account</h2>
  <p>KickMind allows signing in with your HUAWEI ID to obtain your email address as an
     identifier. This feature is <strong>optional</strong>. If you do not sign in, a unique
     identifier (UUID) is generated locally on your device. Game progress is stored locally
     on the smartwatch.</p>

  <h2>5. Intellectual property</h2>
  <p>The design, source code, game mechanics and interface of KickMind are the property of
     hdevlatam. Player names, clubs, leagues and national teams are trademarks of their
     respective owners and are used here solely for informational and entertainment
     purposes.</p>

  <h2>6. Limitation of liability</h2>
  <p>KickMind is provided "as is", without express or implied warranties. hdevlatam shall
     not be liable for direct, indirect, incidental or consequential damages arising from
     use of the application, including but not limited to: data loss, service interruption,
     or inaccuracies in player information.</p>

  <h2>7. Changes to the terms</h2>
  <p>We may update these terms. The current version is always at
     <code>${PUBLIC_BASE}/terms</code>. Continued use of the app after a change constitutes
     your acceptance.</p>

  <h2>8. Contact</h2>
  <p>If you have questions about these terms, write to
     <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>
`

// ---------------------------------------------------------------------------
// Privacy Policy — Spanish
// ---------------------------------------------------------------------------
const PRIVACY_ES = `
  <p class="lead">Última actualización: 29 de mayo de 2026</p>

  <h2>1. Quiénes somos</h2>
  <p>El responsable del tratamiento de datos es <strong>hdevlatam</strong>, desarrollador de
     la aplicación KickMind. Contacto:
     <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>

  <h2>2. Datos que recopilamos</h2>
  <p>KickMind recopila la <strong>mínima cantidad</strong> de datos necesarios:</p>
  <ul>
    <li><strong>Progreso del juego</strong> (jugadores desbloqueados): almacenado
        <strong>localmente en su smartwatch</strong> mediante Preferences. No se envía a
        ningún servidor.</li>
    <li><strong>Identificador de usuario</strong>: un UUID generado aleatoriamente en su
        dispositivo. No contiene información personal identificable.</li>
    <li><strong>Correo electrónico</strong> (opcional): si usted elige iniciar sesión con
        HUAWEI ID, su dirección de correo se obtiene a través de Account Kit de Huawei y
        se almacena <strong>localmente en su dispositivo</strong>. No se transmite a
        nuestros servidores.</li>
  </ul>

  <h2>3. Datos que NO recopilamos</h2>
  <p>KickMind <strong>no recopila</strong>:</p>
  <ul>
    <li>Datos de salud (ritmo cardíaco, calorías, pasos)</li>
    <li>Ubicación GPS</li>
    <li>Contactos, fotos ni archivos</li>
    <li>Historial de navegación</li>
    <li>Identificadores publicitarios</li>
  </ul>

  <h2>4. Cuenta de HUAWEI ID</h2>
  <p>El inicio de sesión con HUAWEI ID es completamente <strong>opcional</strong>. Si decide
     usarlo, la autorización se gestiona a través de Account Kit de HarmonyOS. KickMind
     solo solicita acceso al scope <code>email</code>. Su contraseña de HUAWEI ID
     <strong>nunca</strong> es accesible para KickMind.</p>

  <h2>5. Almacenamiento local</h2>
  <p>Toda la información del juego se almacena en el sistema de Preferences del smartwatch.
     Si usted desinstala la aplicación, todos los datos se eliminan permanentemente.</p>

  <h2>6. No usamos cookies, tracking, ni publicidad</h2>
  <p>KickMind no usa cookies de seguimiento, no integra SDK publicitarios, no envía eventos
     de analítica a terceros, no muestra anuncios.</p>

  <h2>7. Transferencia de datos</h2>
  <p>KickMind <strong>no transmite datos personales</strong> a servidores externos. La única
     comunicación de red es la autenticación de HUAWEI ID (gestionada por el sistema
     operativo HarmonyOS, no por KickMind).</p>

  <h2>8. Sus derechos</h2>
  <p>Usted tiene derecho a: (a) no iniciar sesión con HUAWEI ID y usar la app con un UUID
     anónimo; (b) desinstalar la aplicación en cualquier momento, lo que elimina todos los
     datos; (c) preguntar qué información tenemos sobre usted (respuesta: ninguna, todo se
     almacena en su dispositivo); (d) presentar una reclamación ante la autoridad de
     protección de datos de su país.</p>

  <h2>9. Menores</h2>
  <p>KickMind es un juego de trivia de fútbol apto para todas las edades. No recopila datos
     personales de menores ni de ningún otro usuario. Si usted es padre/madre o tutor y tiene
     alguna preocupación, contáctenos.</p>

  <h2>10. Cambios en esta política</h2>
  <p>Podemos actualizar esta política. La versión vigente está siempre en
     <code>${PUBLIC_BASE}/privacy</code>.</p>

  <h2>11. Contacto</h2>
  <p><a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
`

// ---------------------------------------------------------------------------
// Privacy Policy — English
// ---------------------------------------------------------------------------
const PRIVACY_EN = `
  <p class="lead">Last updated: May 29, 2026</p>

  <h2>1. Who we are</h2>
  <p>The data controller is <strong>hdevlatam</strong>, developer of the KickMind
     application. Contact:
     <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>.</p>

  <h2>2. Data we collect</h2>
  <p>KickMind collects the <strong>minimum amount</strong> of data necessary:</p>
  <ul>
    <li><strong>Game progress</strong> (unlocked players): stored
        <strong>locally on your smartwatch</strong> using Preferences. Not sent to any
        server.</li>
    <li><strong>User identifier</strong>: a randomly generated UUID on your device. It does
        not contain personally identifiable information.</li>
    <li><strong>Email address</strong> (optional): if you choose to sign in with HUAWEI ID,
        your email is obtained through Huawei's Account Kit and stored
        <strong>locally on your device</strong>. It is not transmitted to our servers.</li>
  </ul>

  <h2>3. Data we do NOT collect</h2>
  <p>KickMind <strong>does not collect</strong>:</p>
  <ul>
    <li>Health data (heart rate, calories, steps)</li>
    <li>GPS location</li>
    <li>Contacts, photos or files</li>
    <li>Browsing history</li>
    <li>Advertising identifiers</li>
  </ul>

  <h2>4. HUAWEI ID account</h2>
  <p>Signing in with HUAWEI ID is completely <strong>optional</strong>. If you choose to use
     it, authorization is handled through HarmonyOS Account Kit. KickMind only requests
     access to the <code>email</code> scope. Your HUAWEI ID password is
     <strong>never</strong> accessible to KickMind.</p>

  <h2>5. Local storage</h2>
  <p>All game information is stored in the smartwatch's Preferences system. If you uninstall
     the application, all data is permanently deleted.</p>

  <h2>6. No cookies, tracking, or ads</h2>
  <p>KickMind does not use tracking cookies, does not integrate advertising SDKs, does not
     send analytics events to third parties, does not display ads.</p>

  <h2>7. Data transfer</h2>
  <p>KickMind <strong>does not transmit personal data</strong> to external servers. The only
     network communication is HUAWEI ID authentication (managed by the HarmonyOS operating
     system, not by KickMind).</p>

  <h2>8. Your rights</h2>
  <p>You have the right to: (a) not sign in with HUAWEI ID and use the app with an anonymous
     UUID; (b) uninstall the application at any time, which deletes all data; (c) ask what
     information we hold about you (answer: none, everything is stored on your device);
     (d) lodge a complaint with the data protection authority of your country.</p>

  <h2>9. Minors</h2>
  <p>KickMind is a football trivia game suitable for all ages. It does not collect personal
     data from minors or any other user. If you are a parent or guardian and have any
     concerns, please contact us.</p>

  <h2>10. Changes to this policy</h2>
  <p>We may update this policy. The current version is always at
     <code>${PUBLIC_BASE}/privacy</code>.</p>

  <h2>11. Contact</h2>
  <p><a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a></p>
`

// ---------------------------------------------------------------------------
// Routes: language detection + terms/privacy
// ---------------------------------------------------------------------------
function pickLang(req) {
  const al = (req.headers['accept-language'] || '').toLowerCase()
  return al.startsWith('es') ? 'es' : 'en'
}

app.get('/terms', (req, res) => res.redirect(302, `/terms/${pickLang(req)}`))
app.get('/privacy', (req, res) => res.redirect(302, `/privacy/${pickLang(req)}`))

app.get('/terms/:lang', (req, res) => {
  const lang = req.params.lang === 'es' ? 'es' : 'en'
  const body = lang === 'es' ? TERMS_ES : TERMS_EN
  const altLang = lang === 'es' ? 'en' : 'es'
  const altLabel = lang === 'es' ? 'English' : 'Español'
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(renderLegalPage({
    title: lang === 'es' ? 'Términos y condiciones' : 'Terms & conditions',
    lang, bodyHtml: body,
    switchLangUrl: `/terms/${altLang}`, switchLangLabel: altLabel,
  }))
})

app.get('/privacy/:lang', (req, res) => {
  const lang = req.params.lang === 'es' ? 'es' : 'en'
  const body = lang === 'es' ? PRIVACY_ES : PRIVACY_EN
  const altLang = lang === 'es' ? 'en' : 'es'
  const altLabel = lang === 'es' ? 'English' : 'Español'
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(renderLegalPage({
    title: lang === 'es' ? 'Política de privacidad' : 'Privacy policy',
    lang, bodyHtml: body,
    switchLangUrl: `/privacy/${altLang}`, switchLangLabel: altLabel,
  }))
})

// ---------------------------------------------------------------------------
// Landing page
// ---------------------------------------------------------------------------
app.get('/', (_req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1120">
  <title>KickMind — Football Trivia for Your Wrist</title>
  <style>
    body { margin: 0; padding: 60px 20px; background: #0b1120; color: #e2e8f0;
           font-family: -apple-system, BlinkMacSystemFont, sans-serif;
           min-height: 100vh; display: flex; flex-direction: column;
           align-items: center; justify-content: center; text-align: center; }
    h1 { font-size: 32px; color: #fbbf24; margin: 0 0 8px; }
    .subtitle { font-size: 16px; color: #94a3b8; margin: 0 0 24px; }
    .desc { color: #cbd5e1; max-width: 480px; line-height: 1.7; font-size: 15px; }
    .games { display: flex; gap: 16px; margin: 28px 0; flex-wrap: wrap;
             justify-content: center; }
    .game { background: #1e293b; border: 1px solid #334155; border-radius: 12px;
            padding: 14px 18px; text-align: center; min-width: 100px; }
    .game-icon { font-size: 24px; }
    .game-name { font-size: 12px; color: #fbbf24; margin-top: 6px; font-weight: 600; }
    .links { margin-top: 32px; font-size: 14px; }
    .links a { color: #fbbf24; margin: 0 8px; text-decoration: none; }
    .links a:hover { text-decoration: underline; }
    .badge { display: inline-block; margin-top: 20px; padding: 8px 20px;
             background: #fbbf24; color: #0b1120; border-radius: 20px;
             font-size: 13px; font-weight: 700; text-decoration: none; }
    .contact { margin-top: 28px; font-size: 12px; color: #64748b; }
    .contact a { color: #94a3b8; }
  </style>
</head>
<body>
  <h1>\u26BD\uD83E\uDDE0 KickMind</h1>
  <p class="subtitle">Football Trivia for Your Wrist</p>
  <p class="desc">
    4 mini-games. 20 world football stars. Can you unlock them all?
    Test your knowledge right from your Huawei Watch.
  </p>
  <div class="games">
    <div class="game"><div class="game-icon">\uD83D\uDD24</div><div class="game-name">SCRAMBLE</div></div>
    <div class="game"><div class="game-icon">\uD83C\uDFDF\uFE0F</div><div class="game-name">CLUBS</div></div>
    <div class="game"><div class="game-icon">\uD83D\uDCCA</div><div class="game-name">FACTOS</div></div>
    <div class="game"><div class="game-icon">\uD83D\uDFE9</div><div class="game-name">MASTERMIND</div></div>
  </div>
  <a class="badge" href="https://appgallery.huawei.com">Download on AppGallery</a>
  <div class="links">
    <a href="/terms">Terms & Conditions</a>
    <a href="/privacy">Privacy Policy</a>
  </div>
  <div class="contact">
    Support: <a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>
  </div>
</body>
</html>`)
})

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`KickMind server listening on :${PORT}`)
  console.log(`Public URL: ${PUBLIC_BASE}`)
})
