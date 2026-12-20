import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowRightLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Maximize,
  Minimize,
  List,
  House,
  RotateCcw,
  X,
  Check,
  MonitorPlay,
  Layers,
  BookOpen,
  GraduationCap,
  FlaskConical,
  ExternalLink,
} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './style.css'
import Diagram from './Diagram'
import { slides, references, questions } from './course'
import { Compare, Trust, Sequence, count } from './Labs'
import logo from './fst-fes-logo.png'

const num = (n) => String(n).padStart(2, '0')
const total = slides.length
const labs = slides.filter((s) => s.lab)
const indexFromHash = () => Math.min(total, Math.max(0, parseInt(location.hash.slice(1), 10) || 0))

function Cover({ start, menu }) {
  return (
    <div className="home">
      <div className="hero">
        <div className="heroText">
          <small>
            <i /> RÉSEAUX INFORMATIQUES
          </small>
          <h1>
            SSH <span>&amp;</span> Telnet
          </h1>
          <h2>Administration à distance</h2>
          <p>
            Du texte en clair au canal chiffré, suivez le trajet d’une commande entre le client et le
            serveur.
          </p>
          <div className="actions">
            <button className="primary" onClick={start}>
              <Play fill="currentColor" />
              Démarrer la présentation
            </button>
            <button onClick={() => menu('labs')}>
              <FlaskConical />
              Simulations
            </button>
          </div>
        </div>
        <Diagram />
      </div>
      <div className="chapters">
        {[
          [BookOpen, 'Principes', 'Client, serveur et TCP', 1],
          [ArrowRightLeft, 'Protocoles', 'Telnet et SSH-2', 3],
          [MonitorPlay, 'Simulations', labs.length + ' expériences interactives', 0],
          [GraduationCap, 'Évaluation', questions.length + ' questions commentées', 15],
        ].map(([Icon, label, sub, to]) => (
          <button key={label} onClick={() => (to ? start(to) : menu('labs'))}>
            <span>
              <Icon />
            </span>
            <div>
              <b>{label}</b>
              <p>{sub}</p>
            </div>
            <ArrowUpRight size={17} />
          </button>
        ))}
      </div>
    </div>
  )
}
function Figure({ slide: s }) {
  if (s.diagram) return <Diagram />
  if (s.stack)
    return (
      <div className="stack">
        {s.stack.map(([id, label, info]) => (
          <div key={id}>
            <strong>{id}</strong>
            <section>
              <b>{label}</b>
              <p>{info}</p>
            </section>
          </div>
        ))}
      </div>
    )
  return (
    <div className="flow">
      <header>
        {s.labels.map((n) => (
          <b key={n}>{n}</b>
        ))}
      </header>
      {s.flow.map(([m, sub, dir], i) => (
        <div key={i} className={dir === 2 ? 'both' : dir ? 'left' : ''}>
          <b>{m}</b>
          <i />
          <span>{sub}</span>
        </div>
      ))}
    </div>
  )
}
function Course({ slide: s }) {
  if (s.table)
    return (
      <table>
        <thead>
          <tr>
            <th>Critère</th>
            <th>Telnet classique</th>
            <th>SSH-2</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Port TCP par défaut', '23', '22'],
            ['Contenu du flux', 'Texte lisible', 'Chiffré après activation des clés'],
            ['Identité du serveur', 'Aucune preuve native', 'Signature et clé d’hôte à vérifier'],
            [
              'Compte utilisateur',
              'Invite du système distant',
              'Clé publique ou autre méthode autorisée',
            ],
            ['Intégrité cryptographique', 'Absente', 'Contrôle de chaque message protégé'],
            ['Usage conseillé', 'Démonstration en environnement isolé', 'Administration à distance'],
          ].map(([label, a, b]) => (
            <tr key={label}>
              <th>{label}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  if (s.refs)
    return (
      <div className="refs">
        {references.map(([id, t, d]) => (
          <a
            key={id}
            href={'https://www.rfc-editor.org/rfc/rfc' + id + '.html'}
            target="_blank"
            rel="noreferrer"
          >
            <small>RFC {id}</small>
            <div>
              <b>{t}</b>
              <p>{d}</p>
            </div>
            <ExternalLink size={18} />
          </a>
        ))}
      </div>
    )
  return (
    <div className="lesson">
      <div>
        {s.rows.map(([title, desc], i) => (
          <article key={title}>
            <small>{num(i + 1)}</small>
            <div>
              <h2>{title}</h2>
              <p>{desc}</p>
            </div>
          </article>
        ))}
      </div>
      <Figure slide={s} />
    </div>
  )
}
function Quiz() {
  const [n, pick] = useState(0),
    [answers, set] = useState([])
  const score = answers.filter((v, i) => v === questions[i][2]).length
  const final = n === questions.length
  const [q, opts, right, why] = questions[n] || []
  const done = answers.length > n
  return (
    <div className="quiz">
      <div className="quizhead">
        <small>{final ? 'RÉSULTAT' : 'QUESTION ' + num(n + 1) + ' / ' + num(questions.length)}</small>
        <b>
          {score} / {questions.length} points
        </b>
      </div>
      {final ? (
        <>
          <h2>{score === questions.length ? 'Sans faute !' : 'Fin du quiz'}</h2>
          <p>
            {score === questions.length
              ? 'Vous avez identifié les protections apportées par SSH.'
              : 'À revoir avant de terminer'}
          </p>
          {answers.map((a, i) =>
            a === questions[i][2] ? null : (
              <p key={i}>
                {i + 1}. {questions[i][3]}
              </p>
            ),
          )}
          <button
            className="primary"
            onClick={() => {
              set([])
              pick(0)
            }}
          >
            <RotateCcw />
            Recommencer
          </button>
        </>
      ) : (
        <>
          <h2>{q}</h2>
          {opts.map((o, i) => (
            <button
              key={o}
              disabled={done}
              className={'option ' + (done && i === right ? 'good' : answers[n] === i ? 'bad' : '')}
              onClick={() => set([...answers, i])}
            >
              <b>{'ABC'[i]}</b>
              {o}
              {done && i === right && <Check />}
            </button>
          ))}
          {done && (
            <div className="explain" role="status">
              <p>
                <b>{answers[n] === right ? 'Exact. ' : 'À retenir. '}</b>
                {why}
              </p>
              <button className="primary" onClick={() => pick(n + 1)}>
                {n === questions.length - 1 ? 'Résultat' : 'Question suivante'}
                <ArrowRight />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
function Menu({ type, close, current, go }) {
  const ref = useRef(null)
  const choices = type === 'labs' ? labs : slides
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const buttons = Array.from(dialog.querySelectorAll('.links button'))
    const selected = buttons.find((b) => b.ariaCurrent) || buttons[0]
    selected.focus()
    function key(e) {
      let i = buttons.indexOf(document.activeElement)
      if (['ArrowDown', 'ArrowRight', 'PageDown', 'ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        const delta = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(e.key) ? 1 : -1
        buttons[(i + delta + buttons.length) % buttons.length].focus()
      }
      if (['b', 'B', ':'].includes(e.key)) {
        e.preventDefault()
        if (i >= 0) buttons[i].click()
        else close()
      }
    }
    dialog.addEventListener('keydown', key)
    return () => {
      dialog.removeEventListener('keydown', key)
      dialog.close()
    }
  }, [])
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="menu">
        <header>
          <h2>{type === 'labs' ? 'Simulations interactives' : 'Sommaire'}</h2>
          <button title="Fermer" className="icon" onClick={close}>
            <X />
          </button>
        </header>
        <div className={'links ' + type}>
          {choices.map((s) => {
            const n = slides.indexOf(s) + 1
            return (
              <button
                key={s.title}
                aria-current={current === n ? 'page' : undefined}
                onClick={() => go(n)}
              >
                <strong>{num(n)}</strong>
                <div>
                  <small>{s.section}</small>
                  <b>{s.title}</b>
                </div>
                {s.lab && <FlaskConical />}
              </button>
            )
          })}
        </div>
      </div>
    </dialog>
  )
}
function App() {
  const [page, setPage] = useState(indexFromHash),
    [menu, setMenu] = useState(''),
    [full, setFull] = useState(false)
  const [step, setStep] = useState(0),
    [playing, setPlaying] = useState(false)
  const slide = slides[page - 1]
  const sequence = ['telnet', 'ssh'].includes(slide?.lab)
  function go(n) {
    setMenu('')
    setPlaying(false)
    setStep(0)
    setPage(n)
    history.replaceState(null, '', location.pathname + location.search + (n ? '#' + n : ''))
    window.scrollTo(0, 0)
  }
  function advance(d) {
    setPlaying(false)
    if (sequence && step + d >= 0 && step + d < count(slide.lab)) setStep(step + d)
    else if (page + d >= 0 && page + d <= total) go(page + d)
  }
  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }
  function start(n) {
    if (!document.fullscreenElement && document.fullscreenEnabled) fullscreen()
    go(typeof n === 'number' ? n : 1)
  }
  useEffect(() => {
    const update = () => setFull(!!document.fullscreenElement)
    const hash = () => go(indexFromHash())
    document.addEventListener('fullscreenchange', update)
    window.addEventListener('hashchange', hash)
    return () => {
      document.removeEventListener('fullscreenchange', update)
      window.removeEventListener('hashchange', hash)
    }
  }, [])
  useEffect(() => {
    document.title = (slide ? slide.title + ' · ' : '') + 'SSH & Telnet · FST Fès'
    function key(e) {
      if (
        menu ||
        e.defaultPrevented ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.target.closest('input,select,textarea')
      )
        return
      if (['b', 'B', ':'].includes(e.key)) setMenu('all')
      else if (['f', 'F'].includes(e.key)) fullscreen()
      else if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key)) advance(1)
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) advance(-1)
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(total)
      else if (e.key === ' ' && sequence && !e.target.closest('button')) {
        document.querySelector('.controls .primary')?.click()
      } else if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a,button'))
        page ? advance(1) : start()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })
  return (
    <main className={page ? 'deck' : 'cover'}>
      <header className="top">
        <button className="brand" onClick={() => go(0)} title="Accueil">
          <img src={logo} alt="" />
          <div>
            FST FÈS <span>·</span> USMBA<p>Faculté des Sciences et Techniques</p>
          </div>
        </button>
        <nav>
          {page > 0 && (
            <button className="icon" title="Accueil" onClick={() => go(0)}>
              <House />
            </button>
          )}
          <button onClick={() => setMenu('all')}>
            <List />
            Sommaire <kbd>B</kbd>
          </button>
          {document.fullscreenEnabled && (
            <button title={full ? 'Réduire' : 'Plein écran'} className="icon" onClick={fullscreen}>
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
        </nav>
      </header>
      {page ? (
        <div className="slide" key={page}>
          <div className="heading">
            <small>
              <i />
              {slide.section}
            </small>
            <h1>{slide.title}</h1>
            <p>{slide.intro}</p>
          </div>
          {sequence ? (
            <Sequence
              secure={slide.lab === 'ssh'}
              {...{ step, setStep, playing, setPlaying, open: menu }}
            />
          ) : slide.lab === 'trust' ? (
            <Trust />
          ) : slide.lab === 'compare' ? (
            <Compare />
          ) : slide.quiz ? (
            <Quiz />
          ) : (
            <Course slide={slide} />
          )}
        </div>
      ) : (
        <Cover start={start} menu={setMenu} />
      )}
      {page ? (
        <footer className="foot">
          <button className="jump" onClick={() => setMenu('labs')}>
            <FlaskConical />
            <span>Simulations</span>
          </button>
          <div className="pages">
            <b>{num(page)}</b> / {total}
            <div>
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  title={s.title}
                  aria-current={i + 1 === page ? 'page' : undefined}
                  data-done={i < page}
                  onClick={() => go(i + 1)}
                />
              ))}
            </div>
          </div>
          <nav>
            <button title="Diapositive précédente" className="icon" onClick={() => go(page - 1)}>
              <ChevronLeft />
            </button>
            <button className="primary" onClick={() => go(page === total ? 0 : page + 1)}>
              {page === total ? 'Accueil' : 'Suivant'}
              <ChevronRight />
            </button>
          </nav>
        </footer>
      ) : (
        <footer className="foot">
          <span>
            <Layers size={17} />
            {total} diapositives <em /> Année 2026–2027
          </span>
          <span>
            <kbd>
              <ArrowLeft />
            </kbd>
            <kbd>
              <ArrowRight />
            </kbd>{' '}
            Navigation au clavier
          </span>
        </footer>
      )}
      {menu && <Menu type={menu} current={page} close={() => setMenu('')} go={go} />}
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
