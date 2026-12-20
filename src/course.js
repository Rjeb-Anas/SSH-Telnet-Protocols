export const slides = [
  {
    section: 'Principes',
    title: 'Un terminal, deux machines',
    intro: 'Quand vous tapez une commande à distance, quelle machine l’exécute ?',
    diagram: true,
    rows: [
      [
        'Le client saisit la commande',
        'Le terminal du poste étudiant envoie « hostname » à une machine distante.',
      ],
      [
        'Le serveur exécute la commande',
        'Le système distant lance le programme avec les droits du compte connecté.',
      ],
      [
        'Le résultat revient au client',
        'Le terminal affiche « srv-fes », le nom du serveur. Le clavier et l’écran restent locaux.',
      ],
    ],
  },
  {
    section: 'Principes',
    title: 'Le rôle de TCP',
    intro: 'Un même serveur peut proposer plusieurs services sur des ports distincts.',
    labels: ['Poste client', 'Serveur'],
    flow: [
      ['SYN', 'vers le port 22 ou 23'],
      ['SYN + ACK', 'port ouvert', true],
      ['ACK', 'connexion établie'],
      ['Données', 'début du protocole applicatif'],
    ],
    rows: [
      [
        'Une adresse et un port',
        'Le client 192.0.2.10 choisit un port source temporaire. Il contacte 192.0.2.20 sur le port du service.',
      ],
      [
        'Trois segments pour se connecter',
        'SYN, SYN + ACK puis ACK établissent une connexion TCP avant les échanges applicatifs.',
      ],
      [
        'Une limite importante',
        'TCP remet les octets dans l’ordre et retransmet les pertes. Il ne chiffre pas les données.',
      ],
    ],
  },
  {
    section: 'Telnet',
    title: 'Telnet et le terminal virtuel',
    intro: 'Le terminal virtuel réseau (NVT) fournit un langage commun aux deux machines.',
    labels: ['Client Telnet', 'Serveur · 23'],
    flow: [
      ['Connexion TCP', 'port 23'],
      ['Options Telnet', 'écho, type de terminal', true],
      ['hostname', 'caractères NVT'],
      ['srv-fes', 'texte affiché', true],
    ],
    rows: [
      [
        'Une représentation commune',
        'Chaque système traduit ses conventions locales en caractères et en commandes NVT.',
      ],
      [
        'Un seul flux TCP',
        'Les caractères tapés et les commandes de contrôle se partagent la même connexion.',
      ],
      [
        'Des échanges lisibles',
        'En Telnet classique, un observateur du flux peut lire les commandes, les réponses et les identifiants.',
      ],
    ],
  },
  {
    section: 'Telnet',
    title: 'Qui affiche les caractères ?',
    intro: 'Les options Telnet permettent de négocier le comportement des deux terminaux.',
    labels: ['Client', 'Serveur'],
    flow: [
      ['IAC WILL ECHO', 'FF FB 01', true],
      ['IAC DO ECHO', 'FF FD 01'],
      ['h', 'frappe au clavier'],
      ['h', 'écho distant', true],
    ],
    rows: [
      [
        'IAC annonce une commande',
        'L’octet 255 (FF en hexadécimal) introduit une commande Telnet. Ici, l’option 01 concerne l’écho.',
      ],
      [
        'WILL propose, DO accepte',
        'Le serveur propose de renvoyer les caractères reçus. Le client accepte et coupe son écho local.',
      ],
      [
        'Masquer la saisie ne la protège pas',
        'Un serveur peut suspendre l’écho pendant la saisie du mot de passe. Ses caractères traversent toujours le réseau.',
      ],
    ],
  },
  {
    section: 'Simulation 01',
    title: 'Observer une session Telnet',
    intro: 'Suivez les messages et examinez les octets transmis à chaque étape.',
    lab: 'telnet',
  },
  {
    section: 'SSH',
    title: 'Les trois fonctions de Secure Shell',
    intro:
      'SSH-2 organise la protection du transport, l’authentification et les services dans cet ordre.',
    stack: [
      ['03', 'Connexion', 'Terminal, commandes, sous-systèmes'],
      ['02', 'Authentification', 'Identité de l’utilisateur'],
      ['01', 'Transport SSH', 'Clés, chiffrement, intégrité'],
      ['TCP', 'Port 22', 'Flux fiable et ordonné'],
    ],
    rows: [
      [
        'Sécuriser le transport',
        'Le client vérifie l’identité du serveur. Les deux parties établissent des clés de session.',
      ],
      [
        'Authentifier l’utilisateur',
        'Le serveur vérifie que la personne peut se connecter au compte demandé.',
      ],
      [
        'Ouvrir des canaux',
        'Une même connexion protégée peut transporter plusieurs échanges indépendants.',
      ],
    ],
  },
  {
    section: 'SSH',
    title: 'Comment protéger la connexion ?',
    intro:
      'Les premières informations sont publiques. La protection intervient après l’échange de clés.',
    labels: ['Client SSH', 'Serveur SSH'],
    flow: [
      ['SSH-2.0…', 'versions', 2],
      ['KEXINIT', 'algorithmes proposés', 2],
      ['Échange de clés', 'valeurs publiques', 2],
      ['Clé d’hôte et signature', 'identité à vérifier', true],
      ['NEWKEYS', 'activation par sens', 2],
    ],
    rows: [
      [
        'Choisir les algorithmes',
        'Chaque côté annonce ses préférences. Les deux retiennent des méthodes compatibles.',
      ],
      [
        'Établir un secret partagé',
        'À partir de valeurs publiques et de secrets locaux, les deux côtés calculent des clés sans les transmettre.',
      ],
      [
        'Vérifier et activer',
        'Le client contrôle la signature et la clé d’hôte. Chaque côté envoie NEWKEYS avant de protéger ses prochains messages.',
      ],
    ],
  },
  {
    section: 'SSH',
    title: 'Deux identités à vérifier',
    intro: 'La clé du serveur et la clé de l’utilisateur répondent à deux questions différentes.',
    labels: ['Client', 'Serveur'],
    flow: [
      ['Clé d’hôte', 'et signature du serveur', true],
      ['Demande d’accès', 'compte et clé publique'],
      ['Signature utilisateur', 'liée à cette session'],
      ['Accès accordé', 'clé autorisée', true],
    ],
    rows: [
      [
        'Est-ce le bon serveur ?',
        'Au premier contact, comparez l’empreinte avec une source fiable. Le client peut mémoriser la clé dans known_hosts.',
      ],
      [
        'Qui demande l’accès ?',
        'L’utilisateur signe avec sa clé privée locale. Le serveur vérifie la signature et les autorisations de la clé publique.',
      ],
      [
        'Et avec un mot de passe ?',
        'Si le serveur l’autorise, SSH peut aussi transmettre un mot de passe à l’intérieur du canal chiffré.',
      ],
    ],
  },
  {
    section: 'Simulation 02',
    title: 'Établir une session SSH',
    intro:
      'Repérez le moment où les données deviennent confidentielles, puis comparez les méthodes de connexion.',
    lab: 'ssh',
  },
  {
    section: 'Simulation 03',
    title: 'La clé du serveur a changé',
    intro: 'Le client a interrompu la connexion. Vérifiez l’identité du serveur avant de décider.',
    lab: 'trust',
  },
  {
    section: 'SSH',
    title: 'Plusieurs canaux, une connexion',
    intro: 'SSH peut transporter plusieurs services sans répéter toute la négociation.',
    stack: [
      ['01', 'Terminal interactif', 'Saisie, sortie et terminal distant'],
      ['02', 'Commande unique', 'Exécution de « hostname »'],
      ['03', 'SFTP', 'Transfert de fichiers'],
      ['SSH', 'Transport commun', 'Une connexion TCP protégée'],
    ],
    rows: [
      [
        'Terminal interactif',
        'Un canal de session peut demander un pseudo-terminal puis démarrer un interpréteur de commandes.',
      ],
      [
        'Commande distante',
        'Le client peut aussi demander une seule exécution et récupérer la sortie et le code de retour.',
      ],
      [
        'Transfert de fichiers',
        'Le sous-système SFTP passe par son propre canal. Chaque service dépend des autorisations du serveur.',
      ],
    ],
  },
  {
    section: 'Simulation 04',
    title: 'Une commande, deux transmissions',
    intro: 'Comparez les octets reçus sur le réseau et testez ce qui arrive si un octet change.',
    lab: 'compare',
  },
  {
    section: 'Bilan',
    title: 'SSH et Telnet en comparaison',
    intro:
      'Les deux protocoles donnent accès à un terminal distant. Leurs garanties diffèrent dès le transport des données.',
    table: true,
  },
  {
    section: 'Mise en pratique',
    title: 'Remplacer Telnet sans perdre l’accès',
    intro:
      'Sur un équipement ancien, préparez la transition et validez le nouvel accès avant de retirer Telnet.',
    stack: [
      ['01', 'Préparer', 'Accès de secours et sauvegarde'],
      ['02', 'Vérifier', 'Empreinte et droits du compte'],
      ['03', 'Tester', 'Seconde session SSH indépendante'],
      ['04', 'Retirer', 'Désactivation et contrôle de Telnet'],
    ],
    rows: [
      [
        'Prévoir un accès de secours',
        'Vérifiez la prise en charge de SSH-2 et gardez un accès console disponible pendant la migration.',
      ],
      [
        'Tester depuis un poste autorisé',
        'Comparez l’empreinte par un canal fiable. Ouvrez une nouvelle session SSH et vérifiez les droits nécessaires.',
      ],
      [
        'Fermer l’ancien service',
        'Désactivez Telnet, enregistrez la configuration et confirmez que SSH reste accessible après la modification.',
      ],
    ],
  },
  {
    section: 'Évaluation',
    title: 'Quiz de fin de séance',
    intro: 'Choisissez une réponse pour découvrir l’explication.',
    quiz: true,
  },
  {
    section: 'Références',
    title: 'Pour approfondir',
    intro: 'Les spécifications de référence décrivent les échanges observés dans les simulations.',
    refs: true,
  },
  {
    section: 'Conclusion',
    title: 'Merci pour votre attention',
    intro:
      'Pour administrer une machine à distance, privilégiez SSH et vérifiez toujours l’identité du serveur.',
    diagram: true,
    rows: [
      [
        'Telnet classique expose les données',
        'Un mot de passe masqué à l’écran peut rester lisible sur le réseau.',
      ],
      [
        'SSH protège la session',
        'Le chiffrement préserve la confidentialité et le contrôle d’intégrité détecte les modifications.',
      ],
      [
        'Question à discuter',
        'Que feriez-vous si l’empreinte d’un serveur changeait juste après une opération de maintenance ?',
      ],
    ],
  },
]
export const references = [
  ['854', 'Telnet', 'Terminal virtuel et commandes IAC'],
  ['857', 'Écho Telnet', 'Négociation de l’option ECHO'],
  ['4251', 'Architecture SSH', 'Rôles des trois protocoles'],
  ['4253', 'Transport SSH', 'Échange de clés et NEWKEYS'],
  ['4252', 'Authentification SSH', 'Clé publique et mot de passe'],
  ['4254', 'Connexion SSH', 'Canaux et sessions'],
  ['5647', 'AES-GCM pour SSH', 'Chiffrement authentifié'],
  ['9293', 'TCP', 'Établissement de la connexion'],
]
export const questions = [
  [
    'Un mot de passe Telnet ne s’affiche pas. Que peut lire un observateur du flux classique ?',
    ['Uniquement des astérisques', 'Les caractères transmis', 'Seulement le nom du compte'],
    1,
    'La suppression de l’écho agit sur l’affichage. Le flux Telnet classique contient encore les caractères saisis.',
  ],
  [
    'Quel port TCP le client SSH utilise-t-il par défaut sur le serveur ?',
    ['22', '23', '443'],
    0,
    'Le port 22 est le port usuel de SSH. Le port 23 est celui de Telnet.',
  ],
  [
    'Le serveur présente une nouvelle clé. Quelle est la première action à mener ?',
    [
      'Effacer la clé précédente',
      'Ressaisir le mot de passe',
      'Confirmer l’empreinte par un canal fiable',
    ],
    2,
    'Une rotation légitime et une usurpation peuvent produire la même alerte. Vérifiez l’identité avant de continuer.',
  ],
  [
    'Que transmet un client SSH pour prouver qu’il possède la clé privée ?',
    ['Sa clé privée chiffrée', 'Une signature liée à la session', 'Une copie de known_hosts'],
    1,
    'Le serveur vérifie cette signature avec la clé publique autorisée. La clé privée reste locale.',
  ],
  [
    'Une fois SSH établi, quelle information reste visible sur le réseau ?',
    ['La commande saisie', 'Le contenu du fichier SFTP', 'Les adresses IP et les ports TCP'],
    2,
    'Le routage et le transport nécessitent encore ces informations. La taille et le rythme du trafic restent aussi observables.',
  ],
]
