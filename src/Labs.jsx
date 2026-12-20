import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  ArrowLeftRight,
  Play,
  Pause,
  RotateCcw,
  LockKeyhole,
  LockKeyholeOpen,
  Monitor,
  Mail,
  Server,
  ShieldCheck,
  Fingerprint,
  ShieldAlert,
  Check,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  TriangleAlert,
} from 'lucide-react'

const telnet = [
  [
    'Connexion TCP',
    'Le client ouvre une connexion vers le port 23. Les trois segments de départ ne contiennent ici aucune donnée Telnet.',
    'SYN → SYN-ACK → ACK',
    2,
    'TCP',
  ],
  [
    'Négociation de l’écho',
    'Le serveur propose de gérer l’écho des caractères. Le premier octet FF annonce une commande de contrôle Telnet.',
    'IAC WILL ECHO',
    1,
    'Options',
  ],
  [
    'Accord du client',
    'Le client accepte la proposition. Le serveur pourra renvoyer les caractères à afficher.',
    'IAC DO ECHO',
    0,
    'Options',
  ],
  [
    'Nom du compte',
    'En réponse à l’invite de connexion, le client envoie un nom suivi d’un retour à la ligne.',
    'etudiant\r\n',
    0,
    'En clair',
  ],
  [
    'Mot de passe fictif',
    'Le terminal masque la saisie. Sur la liaison, les octets du mot de passe restent lisibles. Comparez les vues Texte et Hex.',
    'FesDemo!\r\n',
    0,
    'En clair',
  ],
  [
    'Commande distante',
    'Le client transmet le nom de la commande caractère par caractère. La vue regroupe ces octets pour faciliter la lecture.',
    'hostname\r\n',
    0,
    'En clair',
  ],
  [
    'Réponse du serveur',
    'Le nom de la machine distante revient au terminal. Un observateur du flux peut également le lire.',
    'srv-fes\r\n',
    1,
    'En clair',
  ],
]
const ssh = (key) => [
  [
    'Connexion TCP',
    'Le client contacte le service SSH sur le port 22. Une connexion TCP seule ne garantit aucune confidentialité.',
    'SYN → SYN-ACK → ACK',
    2,
    'TCP',
  ],
  [
    'Identification',
    'Les logiciels annoncent en clair leur version du protocole. Un observateur peut encore identifier le service.',
    'SSH-2.0-DemoClient_1.0\r\n',
    0,
    'En clair',
  ],
  [
    'Négociation',
    'Les deux côtés annoncent les algorithmes compatibles pour l’échange de clés, la signature et la protection du trafic.',
    'SSH_MSG_KEXINIT',
    2,
    'En clair',
  ],
  [
    'Échange de clés',
    'Le client envoie sa valeur publique éphémère. Chaque partie utilise ensuite son propre secret pour calculer le même secret partagé.',
    'SSH_MSG_KEX_ECDH_INIT',
    0,
    'En clair',
  ],
  [
    'Identité du serveur',
    'Le serveur renvoie sa valeur publique et signe l’échange. Ici, le client valide la signature et reconnaît la clé mémorisée.',
    'SSH_MSG_KEX_ECDH_REPLY',
    1,
    'Clé vérifiée',
  ],
  [
    'Activation des clés',
    'Chaque côté annonce NEWKEYS. Les messages envoyés après cette annonce utilisent les nouvelles clés dans ce sens.',
    'SSH_MSG_NEWKEYS',
    2,
    'Activation',
  ],
  [
    key ? 'Preuve par signature' : 'Mot de passe sous chiffrement',
    key
      ? 'Le client signe la demande avec sa clé privée locale. Le serveur vérifie la signature à l’aide de la clé publique autorisée.'
      : 'Le serveur autorise ce mode dans notre exemple. Le mot de passe voyage à l’intérieur du canal protégé.',
    'SSH_MSG_USERAUTH_REQUEST',
    0,
    'Chiffré',
  ],
  [
    'Authentification réussie',
    'Le serveur accepte la preuve. Le client peut maintenant demander l’ouverture d’un canal de session.',
    'SSH_MSG_USERAUTH_SUCCESS',
    1,
    'Chiffré',
  ],
  [
    'Exécution distante',
    'Le canal est ouvert. Le client demande l’exécution de hostname. Les adresses et les ports restent visibles, le contenu est chiffré.',
    'hostname',
    0,
    'Chiffré',
  ],
  [
    'Résultat protégé',
    'Le client déchiffre et vérifie les données reçues avant d’afficher le nom du serveur.',
    'srv-fes',
    1,
    'Chiffré',
  ],
]
const hex = (bytes) =>
  Array.from(bytes, (x) => x.toString(16).padStart(2, '0'))
    .join(' ')
    .toUpperCase()
const encode = (s) => new TextEncoder().encode(s)
function Segments({ items, value, change, label }) {
  return (
    <div className="segment" role="group" aria-label={label}>
      {items.map((s, i) => (
        <button key={s} aria-pressed={value === i} onClick={() => change(i)}>
          {s}
        </button>
      ))}
    </div>
  )
}
function Endpoint({ remote }) {
  const Icon = remote ? Server : Monitor
  return (
    <div className="endpoint">
      <div>
        <Icon size={31} />
      </div>
      <b>{remote ? 'Serveur' : 'Client'}</b>
      <code>192.0.2.{remote ? 20 : 10}</code>
    </div>
  )
}
export function Sequence({ secure, step, setStep, playing, setPlaying, open }) {
  const [paused, pause] = useState(false)
  useEffect(() => pause(false), [step])
  const [auth, setAuth] = useState(0),
    [mode, setMode] = useState(0),
    [speed, setSpeed] = useState(1)
  const steps = secure ? ssh(!auth) : telnet
  const [title, note, msg, dir, status] = steps[step]
  const encrypted = status === 'Chiffré',
    last = step === steps.length - 1
  const Direction = [ArrowRight, ArrowLeft, ArrowLeftRight][dir]
  const Lock = encrypted ? LockKeyhole : LockKeyholeOpen
  const Packet = encrypted ? LockKeyhole : Mail
  const go = (n) => {
    pause(false)
    setPlaying(false)
    setStep(n)
  }
  useEffect(() => {
    if (!playing || open) return
    if (last) {
      setPlaying(false)
      return
    }
    const t = setTimeout(() => setStep(step + 1), 4800 / speed)
    return () => clearTimeout(t)
  }, [playing, step, open, last, speed, setStep, setPlaying])
  const control = msg.startsWith('IAC')
  const readable = !secure || step === 1
  const plain =
    step === 0
      ? 'Aucune donnée applicative'
      : control
        ? step === 1
          ? 'FF FB 01'
          : 'FF FD 01'
        : hex(encode(msg))
  const display = encrypted
    ? 'Données chiffrées · contenu illisible'
    : mode && readable
      ? plain
      : msg.replace('\r\n', '  ↵')
  return (
    <div className={'lab ' + (secure ? '' : 'amber')}>
      <div className="bar">
        <div className="controls">
          <button className="icon" title="Réinitialiser" onClick={() => go(0)}>
            <RotateCcw />
          </button>
          <button
            className="primary"
            onClick={() => {
              if (last) setStep(0)
              pause(playing)
              setPlaying(!playing)
            }}
          >
            {playing ? <Pause /> : <Play />}
            {playing ? 'Pause' : last ? 'Rejouer' : paused ? 'Reprendre' : 'Lecture'}
            {playing && !open && (
              <i
                key={step + '-' + speed}
                className="elapsed"
                style={{ animationDuration: 4.8 / speed + 's' }}
              />
            )}
          </button>
          <select
            aria-label="Vitesse"
            value={speed}
            onChange={(e) => {
              setSpeed(+e.target.value)
              e.target.blur()
            }}
          >
            {[0.5, 1, 1.5, 2].map((n) => (
              <option key={n} value={n}>
                {String(n).replace('.', ',')}×
              </option>
            ))}
          </select>
        </div>
        <div className="steps">
          <button title="Étape précédente" disabled={!step} onClick={() => go(step - 1)}>
            <ChevronLeft />
          </button>
          {steps.map(([name], i) => (
            <button
              key={i}
              title={name}
              aria-label={'Étape ' + (i + 1) + ' · ' + name}
              aria-current={i === step ? 'step' : undefined}
              onClick={() => go(i)}
            >
              {i + 1}
            </button>
          ))}
          <button disabled={last} title="Étape suivante" onClick={() => go(step + 1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="labgrid">
        <aside aria-live="polite">
          <small>
            ÉTAPE {step + 1} / {steps.length}
          </small>
          <h2>{title}</h2>
          <p>{note}</p>
          {secure ? (
            <div className="method">
              <b>Authentification</b>
              <Segments
                label="Authentification"
                items={['Clé publique', 'Mot de passe']}
                value={auth}
                change={(n) => {
                  setAuth(n)
                  if (step >= 6) go(6)
                }}
              />
            </div>
          ) : (
            <div className="terminal">
              <code>
                $ telnet 192.0.2.20
                <br />
                {step >= 3 && (
                  <>
                    login: etudiant
                    <br />
                  </>
                )}
                {step >= 4 && (
                  <>
                    Password: ••••••••
                    <br />
                  </>
                )}
                {step >= 5 && (
                  <>
                    $ hostname
                    <br />
                  </>
                )}
                {step === 6 && (
                  <>
                    srv-fes
                    <br />
                  </>
                )}
                <span>▌</span>
              </code>
            </div>
          )}
        </aside>
        <div className="board">
          <div className="boardtitle">
            <b>{secure ? 'SSH · TCP 22' : 'Telnet · TCP 23'}</b>
            <strong className={encrypted ? 'safe' : 'status'}>
              <Lock size={15} />
              {status}
            </strong>
          </div>
          <div
            className="wire"
            key={step}
            style={{
              '--speed': 2.4 / speed + 's',
              animationPlayState: open || (paused && !playing) ? 'paused' : 'running',
            }}
          >
            <Endpoint />
            <div className={encrypted ? 'track protected' : 'track'} aria-hidden="true">
              <Direction size={26} />
              {dir !== 1 && (
                <i>
                  <Packet size={16} />
                </i>
              )}
              {dir !== 0 && (
                <i className="back">
                  <Packet size={16} />
                </i>
              )}
            </div>
            <Endpoint remote />
          </div>
          <div className="packet" key={step + ':' + mode}>
            <div className="boardtitle">
              <b>Sur le réseau</b>
              {readable && step !== 0 ? (
                <Segments label="Affichage" items={['Texte', 'Hex']} value={mode} change={setMode} />
              ) : (
                <small>{step ? 'MESSAGE' : 'TRANSPORT'}</small>
              )}
            </div>
            <code>{display}</code>
            <div>
              {encrypted
                ? 'Après déchiffrement · ' + msg
                : step === 0
                  ? 'Ouverture de la connexion'
                  : control
                    ? 'Commande Telnet · 3 octets'
                    : readable
                      ? 'Fin de ligne · CR LF'
                      : 'Nom du message SSH · vue simplifiée'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export const count = (lab) => (lab === 'ssh' ? ssh(true).length : lab === 'telnet' ? telnet.length : 1)
const known = 'SHA256:Kn7c…8QrL',
  presented = 'SHA256:As91…2Wja'

export function Trust() {
  const [scenario, setScenario] = useState(0)
  const [checked, verify] = useState(false)
  const source = scenario ? known : presented
  const matches = source === presented
  const Status = matches ? ShieldCheck : ShieldAlert
  function reset(n) {
    setScenario(n)
    verify(false)
  }
  return (
    <div className="trust">
      <div className="bar">
        <Segments
          label="Scénario"
          items={['Rotation de clé', 'Usurpation']}
          value={scenario}
          change={reset}
        />
        <button className="icon" title="Réinitialiser" onClick={() => reset(scenario)}>
          <RotateCcw />
        </button>
      </div>
      <div className="labgrid">
        <aside>
          <small>
            {checked ? (matches ? 'IDENTITÉ CONFIRMÉE' : 'ACCÈS BLOQUÉ') : 'CONNEXION SUSPENDUE'}
          </small>
          <h2>
            {checked
              ? matches
                ? 'Nouvelle clé confirmée'
                : 'Empreintes différentes'
              : 'Clé inconnue pour srv-fes'}
          </h2>
          <p>
            {checked
              ? matches
                ? 'L’administrateur confirme la rotation de clé. Le client peut mettre à jour la clé mémorisée et se reconnecter.'
                : 'La clé présentée diffère de celle fournie par l’administrateur. Le client conserve le blocage et signale l’anomalie.'
              : 'Le serveur présente une clé différente de la clé mémorisée. Vérifiez son empreinte auprès de l’administrateur sur un canal indépendant.'}
          </p>
          <button className="primary" onClick={() => verify(!checked)}>
            {checked ? <RotateCcw /> : <Fingerprint />}
            {checked ? 'Rejouer' : 'Vérifier l’empreinte'}
          </button>
        </aside>
        <div className="trustpanel">
          <div className="boardtitle">
            <b>Clé d’hôte SSH</b>
            <code>srv-fes</code>
          </div>
          <div className="keyrow">
            <span>Clé mémorisée</span>
            <code>{known}</code>
          </div>
          <div className="keyrow warn">
            <span>Clé présentée</span>
            <code>{presented}</code>
          </div>
          <div className="keyrow">
            <span>Source fiable</span>
            <code>{checked ? source : 'À vérifier'}</code>
          </div>
          <div role="status" className={'feedback ' + (checked ? (matches ? 'good' : 'bad') : '')}>
            {checked ? <Status /> : <Fingerprint />}
            {checked
              ? matches
                ? 'Clé présentée conforme à la source fiable.'
                : 'Clé non reconnue. Aucun identifiant envoyé.'
              : 'Empreintes fictives abrégées. Aucun identifiant envoyé.'}
          </div>
        </div>
      </div>
    </div>
  )
}
const commands = {
  hostname: 'srv-fes',
  whoami: 'etudiant',
  pwd: '/home/etudiant',
  'date -u': 'Mon Jan 11 09:00:00 UTC 2027',
}
const decode = (bytes) => new TextDecoder().decode(bytes)
async function transmit(command, modified) {
  const clear = encode(command)
  const bytes = clear.slice()
  if (modified) bytes[0] ^= 1
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 128 }, false, [
    'encrypt',
    'decrypt',
  ])
  const params = { name: 'AES-GCM', iv: crypto.getRandomValues(new Uint8Array(12)) }
  const cipher = new Uint8Array(await crypto.subtle.encrypt(params, key, clear))
  if (modified) cipher[0] ^= 1
  let result
  try {
    result = decode(await crypto.subtle.decrypt(params, key, cipher))
  } catch (error) {
    if (error.name !== 'OperationError') throw error
  }
  return { read: decode(bytes), cipher: hex(cipher), result, modified }
}
export function Compare() {
  const [choice, choose] = useState(0),
    [modified, toggle] = useState(false),
    [id, send] = useState(0),
    [data, show] = useState(null)
  const cmd = Object.keys(commands)[choice]
  useEffect(() => {
    let active = true
    show(null)
    transmit(cmd, modified)
      .then((v) => {
        if (active) show(v)
      })
      .catch(() => {
        if (active) show({ error: true })
      })
    return () => {
      active = false
    }
  }, [choice, modified, id])
  return (
    <div className="compare">
      <div className="bar">
        <Segments
          label="Commande de démonstration"
          items={Object.keys(commands)}
          value={choice}
          change={choose}
        />
        <div className="controls">
          <button className="tamper" aria-pressed={modified} onClick={() => toggle(!modified)}>
            {modified ? <Check /> : <TriangleAlert />}
            {modified ? 'Altération active' : 'Modifier un bit'}
          </button>
          <button className="primary" onClick={() => send(id + 1)}>
            <RefreshCw />
            Renvoyer
          </button>
        </div>
      </div>
      {data?.error ? (
        <p>Web Crypto indisponible. Ouvrez la présentation sur HTTPS ou localhost.</p>
      ) : (
        data && (
          <div className="panes" key={id + '-' + choice + modified}>
            {[false, true].map((s) => {
              const value = s ? data.result : data.read
              return (
                <section key={String(s)} className={s ? '' : 'amber'}>
                  <h2>
                    {s ? <LockKeyhole /> : <LockKeyholeOpen />}
                    {s ? 'SSH' : 'Telnet'}
                    <small>TCP {s ? '22' : '23'}</small>
                  </h2>
                  <small>DONNÉES EN TRANSIT</small>
                  <code className="bytes">{s ? data.cipher : data.read}</code>
                  <small>RÉCEPTION SIMULÉE</small>
                  <div className="terminal">
                    <code>
                      {value ? (
                        <>
                          {'$ ' + value}
                          <br />
                          {commands[value] || 'Commande inconnue'}
                        </>
                      ) : (
                        <>
                          Échec du contrôle d’intégrité
                          <br />
                          Message rejeté
                        </>
                      )}
                    </code>
                  </div>
                  <p>
                    {data.modified
                      ? s
                        ? 'Le contrôle d’intégrité détecte le changement. La commande ne s’exécute pas.'
                        : 'Le serveur reçoit un premier caractère différent. Telnet ne détecte pas la modification.'
                      : s
                        ? 'Le destinataire vérifie le message et retrouve la commande avec sa clé.'
                        : 'Les caractères de la commande sont directement lisibles sur le réseau.'}
                  </p>
                </section>
              )
            })}
          </div>
        )
      )}
      <div className="fine">
        Modèle simplifié du contenu applicatif · AES-GCM local avec clé et IV neufs à chaque envoi, sans
        trame SSH complète. Aucune commande réelle.
      </div>
    </div>
  )
}
