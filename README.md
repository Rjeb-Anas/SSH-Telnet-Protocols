# SSH & Telnet

[Ouvrir la présentation](https://rjeb-anas.github.io/SSH-Telnet-Protocols/)

Cours interactif en français sur l’administration à distance. Les 17 diapositives reprennent le format de [STP-Protocol](https://github.com/Rjeb-Anas/STP-Protocol) avec des schémas, quatre simulations et un quiz corrigé.

## Démonstrations

| Diapositive | Expérience |
| --- | --- |
| [05 · Telnet](https://rjeb-anas.github.io/SSH-Telnet-Protocols/#5) | À l’étape 5, comparez la saisie masquée dans le terminal et les octets visibles dans le flux. Basculez entre texte et hexadécimal. |
| [09 · SSH](https://rjeb-anas.github.io/SSH-Telnet-Protocols/#9) | Suivez la négociation jusqu’à NEWKEYS. À l’étape 7, alternez entre signature et mot de passe. |
| [10 · Clé d’hôte](https://rjeb-anas.github.io/SSH-Telnet-Protocols/#10) | Dans chaque cas, consultez une source indépendante et décidez si la connexion doit rester bloquée. |
| [12 · Intégrité](https://rjeb-anas.github.io/SSH-Telnet-Protocols/#12) | Renvoyez une même commande, observez le changement du texte chiffré puis modifiez un bit. Comparez les résultats. |

Les échanges sont simulés dans le navigateur. Les adresses, les identifiants et les empreintes sont fictifs. Aucune commande système ne s’exécute. Le comparateur utilise Web Crypto et AES-GCM sur le contenu de la commande avec une nouvelle clé et un nouvel IV à chaque essai. Il illustre la confidentialité et l’intégrité sans reproduire l’encapsulation SSH complète ni le calcul de la somme de contrôle TCP.

## Présenter

- **Démarrer la présentation** ouvre la première diapositive et demande le plein écran si disponible.
- **← / →** et **Page précédente / suivante** changent de diapositive ou parcourent les étapes d’une séquence.
- **B** ou **:** ouvre le sommaire. Déplacez-vous avec les flèches, validez avec **Entrée** et fermez avec **Échap**.
- **F** active ou quitte le plein écran. **Début** revient à l’accueil et **Fin** va à la conclusion.
- Les commandes en bas de l’écran permettent de changer directement de diapositive, même pendant une simulation.

## Développement et diffusion

React, Vite, SVG et CSS. Avec Node.js 24 et npm, exécutez les commandes suivantes à la racine du dépôt.

```sh
npm ci
npm run dev
```

La commande `npm run build` produit un fichier autonome `dist/index.html`. Ouvrez-le dans un navigateur récent pour présenter hors ligne. Seuls les liens de documentation nécessitent une connexion. Pour un serveur local, utilisez `npm run preview`.

Le workflow GitHub Actions publie automatiquement les modifications de `main` sur GitHub Pages.

## Références

- Telnet et l’écho — [RFC 854](https://www.rfc-editor.org/rfc/rfc854.html), [RFC 857](https://www.rfc-editor.org/rfc/rfc857.html)
- SSH — [architecture](https://www.rfc-editor.org/rfc/rfc4251.html), [authentification](https://www.rfc-editor.org/rfc/rfc4252.html), [transport](https://www.rfc-editor.org/rfc/rfc4253.html), [connexion](https://www.rfc-editor.org/rfc/rfc4254.html)
- [AES-GCM dans SSH](https://www.rfc-editor.org/rfc/rfc5647.html) et [TCP](https://www.rfc-editor.org/rfc/rfc9293.html)

Logo FST Fès repris du dépôt STP-Protocol. Polices Manrope et JetBrains Mono sous licence SIL Open Font License. Icônes Lucide.
