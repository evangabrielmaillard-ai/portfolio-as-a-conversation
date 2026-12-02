/* Public case data shared by the UI and server. */
const PORTFOLIO_CASES = {
  "veille": {
    "title": {
      "fr": "Veille aides & subventions",
      "en": "Grants monitoring"
    },
    "problem": {
      "fr": "Repérer les aides pertinentes et les rapprocher des produits et des profils clients.",
      "en": "Identify relevant grants and match them to products and customer profiles."
    },
    "architecture": {
      "fr": "Sources institutionnelles → recherche documentaire et web → rapprochement catalogue → recommandations en JSON → validation humaine. Responses API, file_search et web_search structurent la recherche.",
      "en": "Institutional sources → document and web search → catalogue matching → JSON recommendations → human review. Responses API, file_search and web_search structure the research."
    },
    "results": {
      "fr": "Périmètre décrit : 35 sources, 378 organisations pseudonymisées et 488 références enrichies. Ces volumes décrivent la couverture, pas des ventes obtenues.",
      "en": "Reported scope: 35 sources, 378 pseudonymised organisations and 488 enriched product references. These counts describe coverage, not sales."
    },
    "limits": {
      "fr": "Une correspondance ne garantit pas l’éligibilité. Vérifier les conditions et les dates auprès de la source institutionnelle avant toute recommandation. Aucun taux de conversion documenté.",
      "en": "A match does not guarantee eligibility. Check conditions and dates against the institutional source before recommending. No documented conversion rate."
    },
    "lesson": {
      "fr": "Séparer collecte, rapprochement et validation pour rendre chaque recommandation vérifiable.",
      "en": "Separate collection, matching and review so each recommendation can be checked."
    },
    "decision": {
      "fr": "Produire une recommandation structurée, puis la faire valider. Un rapprochement entre une aide et un produit ne suffit pas à établir l’éligibilité.",
      "en": "Produce a structured recommendation, then have it reviewed. Matching a grant to a product is not enough to establish eligibility."
    },
    "discussion": {
      "fr": "Quelles sources méritent votre confiance, et qui valide la recommandation avant son utilisation ?",
      "en": "Which sources do you trust, and who reviews a recommendation before anyone acts on it?"
    },
    "steps": {
      "fr": [
        "Sources institutionnelles",
        "Recherche",
        "Rapprochement catalogue",
        "JSON",
        "Validation humaine"
      ],
      "en": [
        "Institutional sources",
        "Search",
        "Catalogue matching",
        "JSON",
        "Human review"
      ]
    }
  },
  "pipeline": {
    "title": {
      "fr": "Du devis PDF à Pipedrive",
      "en": "From PDF quote to Pipedrive"
    },
    "problem": {
      "fr": "Réduire la ressaisie des devis et préserver toutes les lignes produit dans le CRM.",
      "en": "Reduce manual quote entry while preserving every product line in the CRM."
    },
    "architecture": {
      "fr": "PDF → extraction IA → normalisation → itération des produits → agrégation → affaire Pipedrive. Make orchestre le traitement ; les demandes atypiques nécessitent une vérification humaine.",
      "en": "PDF → AI extraction → normalisation → product iteration → aggregation → Pipedrive deal. Make orchestrates processing; atypical requests require human review."
    },
    "results": {
      "fr": "Les produits sont traités ligne par ligne avant agrégation dans l’affaire. Le correctif prenait aussi en compte les pièces jointes dont l’extension PDF est en majuscules.",
      "en": "Products are processed one line at a time before being aggregated into the deal. The fix also accounted for attachments with uppercase PDF extensions."
    },
    "limits": {
      "fr": "Le temps gagné par devis et les volumes traités ne sont pas établis dans le bilan. Plusieurs améliorations ont été cadrées et leur déploiement reste à confirmer.",
      "en": "Time saved per quote and processed volumes are not established in the recap. Several improvements were scoped and their deployment is unconfirmed."
    },
    "lesson": {
      "fr": "Tester les documents réels, les variantes de fichiers et les devis multi-produits avant de conclure à la fiabilité du flux.",
      "en": "Test real documents, filename variants and multi-product quotes before considering the flow reliable."
    },
    "decision": {
      "fr": "Préserver toutes les lignes produit : itérer avant d’agréger les données du devis. L’incident du produit unique a montré pourquoi cette étape compte.",
      "en": "Preserve every product line: iterate before aggregating the quote data. The single-product incident showed why this step matters."
    },
    "discussion": {
      "fr": "Comment vérifieriez-vous qu’aucune ligne n’a disparu entre le PDF et le CRM ? C’est un bon sujet pour examiner ce flux ensemble.",
      "en": "How would you check that no line disappeared between the PDF and the CRM? That is a useful starting point for reviewing this flow together."
    },
    "steps": {
      "fr": [
        "Devis PDF",
        "Extraction",
        "Itération des produits",
        "Agrégation",
        "Pipedrive"
      ],
      "en": [
        "PDF quote",
        "Extraction",
        "Product iteration",
        "Aggregation",
        "Pipedrive"
      ]
    }
  },
  "imagegen": {
    "title": {
      "fr": "Images produit en contexte",
      "en": "Product images in context"
    },
    "problem": {
      "fr": "Créer des mises en situation à partir de photos produit, avec un contrôle qualité explicite.",
      "en": "Create contextual images from product photos with explicit quality review."
    },
    "architecture": {
      "fr": "Photo sur fond blanc → gpt-image-1 → trois environnements → contrôle visuel → sélection ou rejet.",
      "en": "White-background photo → gpt-image-1 → three environments → visual review → selection or rejection."
    },
    "results": {
      "fr": "Lot décrit : 176 références × 3 environnements, soit 528 images générées. Environ 21 heures économisées pour environ 200 $ : estimations déclarées pour ce lot, pas un gain mensuel.",
      "en": "Reported batch: 176 references × 3 environments, or 528 generated images. About 21 hours saved for about $200: reported estimates for this batch, not monthly savings."
    },
    "limits": {
      "fr": "Environ une image sur six est rejetée. Les images générées ne sont donc pas toutes utilisables ; vérifier la fidélité au produit avant publication. La mise en production du pipeline reste à confirmer.",
      "en": "Roughly one image in six is rejected. Generated images are not all usable; check product fidelity before publication. Production deployment is unconfirmed."
    },
    "lesson": {
      "fr": "Inclure le tri et les rejets dans l’évaluation du gain, plutôt que compter uniquement les images générées.",
      "en": "Include review and rejection in the savings estimate instead of counting only generated images."
    },
    "decision": {
      "fr": "Garder une étape de sélection : une image générée n’est pas automatiquement une image publiable. Compter les rejets pour évaluer le gain.",
      "en": "Keep a selection stage: a generated image is not automatically ready to publish. Include rejections when assessing savings."
    },
    "discussion": {
      "fr": "Quels défauts rendraient une image inutilisable pour votre catalogue, et combien de temps reste nécessaire pour la valider ?",
      "en": "What defects would make an image unusable in your catalogue, and how long does review still take?"
    },
    "steps": {
      "fr": [
        "Photo produit",
        "Génération × 3",
        "Contrôle visuel",
        "Sélection ou rejet"
      ],
      "en": [
        "Product photo",
        "Generation × 3",
        "Visual review",
        "Select or reject"
      ]
    }
  },
  "louche": {
    "title": {
      "fr": "Louche ou Pas : le moteur et ses itérations",
      "en": "Louche ou Pas: the engine and how it evolved"
    },
    "problem": {
      "fr": "Aider quelqu’un à prendre une décision face à un SMS, un e-mail, une capture ou un QR code suspect. Le résultat doit expliquer les signaux et proposer une vérification concrète.",
      "en": "Help someone decide what to do about a suspicious text, email, screenshot or QR code. The result should explain the warning signs and suggest a practical check."
    },
    "contribution": {
      "fr": "J’ai fondé Louche ou Pas et je pilote les choix produit : ce que le moteur doit expliquer, les cas où il doit demander du contexte et les parcours à améliorer. Je m’appuie sur des assistants pour implémenter les changements et vérifier les régressions.",
      "en": "I founded Louche ou Pas and guide the product choices: what the engine should explain, when it needs more context, and which user journeys to improve. I work with AI assistants on implementation and regression checks."
    },
    "decision": {
      "fr": "Je confie au modèle la lecture du message et l’extraction des signaux. Le moteur combine ensuite contrôles des liens, règles de décision et rapprochement avec des cas relus pour produire le niveau de risque.",
      "en": "I use the model to read the message and extract warning signs. The engine then combines link checks, decision rules and comparisons with reviewed cases to determine the risk level."
    },
    "architecture": {
      "fr": "Un message peut être lu, ses liens contrôlés et son contexte comparé à des exemples relus. La comparaison aide à reconnaître une campagne qui revient ou un message légitime copié avec un autre lien. Le texte des autres messages n’apparaît pas dans le résultat.",
      "en": "The engine can read a message, check its links and compare it with reviewed examples. That helps recognise recurring campaigns or legitimate messages copied with a different link. Other people’s message text never appears in the result."
    },
    "results": {
      "fr": "Le changement de génération de Gemini a révélé des cas où le moteur rassurait trop. Le travail a porté sur les consignes, les règles et les erreurs d’extraction. Un banc compare des modèles sur des cas relus. Un rejeu distinct permet de tester l’effet d’une modification des règles à partir des réponses déjà enregistrées, sans refaire les appels IA.",
      "en": "A change of Gemini generation exposed cases where the engine was too reassuring. The work covered instructions, rules and extraction errors. A benchmark compares models on reviewed cases. A separate replay tool tests rule changes with previous model outputs, without new AI calls."
    },
    "limits": {
      "fr": "Une capture peut montrer un bouton sans sa destination. Dans ce cas, le moteur donne un premier avis sur les éléments visibles et indique le contexte à fournir. Les essais internes guident les corrections. Ils ne donnent pas un taux de détection indépendant et un risque faible ne garantit pas l’authenticité.",
      "en": "A screenshot can show a button without its destination. The engine gives an initial assessment of visible information and explains what else is needed. Internal tests guide fixes. They do not establish an independently validated detection rate, and low risk does not guarantee authenticity."
    },
    "lesson": {
      "fr": "L’itération a continué côté produit : les QR codes sont lus sans être ouverts et complètent le message saisi. Le site propose aussi des épisodes interactifs où l’on prend des décisions et découvre les conséquences de ses choix. Hermes intervient séparément pour la veille et le contenu.",
      "en": "Iteration continued on the product side: QR codes are decoded without opening them and add to the message already entered. The site also offers interactive episodes where people make decisions and see their consequences. Hermes is a separate workflow for monitoring and content."
    },
    "discussion": {
      "fr": "Dans votre produit IA, quelles erreurs mériteraient un cas de test permanent ?",
      "en": "Which errors in your AI product would merit a permanent test case?"
    },
    "steps": {
      "fr": [
        "Message, capture ou QR code",
        "Extraction des signaux",
        "Contrôle des liens",
        "Règles et cas relus",
        "Verdict et conseils"
      ],
      "en": [
        "Message, screenshot or QR code",
        "Extract signals",
        "Check links",
        "Apply rules and reviewed cases",
        "Verdict and next steps"
      ]
    }
  },
  "orders": {
    "title": {
      "fr": "De la boîte mail au devis client",
      "en": "From the shared inbox to the customer quote"
    },
    "problem": {
      "fr": "Traiter les commandes reçues sur une boîte mail générale et les faire avancer jusqu’au devis envoyé au client.",
      "en": "Process orders received in a shared inbox and take them through to a quote sent to the customer."
    },
    "contribution": {
      "fr": "J’ai mis en place un flux orchestré avec Make, dont l’intégration des commandes au CRM fonctionne sans intervention humaine. C’est une réalisation dont je suis particulièrement fier.",
      "en": "I put in place a Make-orchestrated workflow whose order integration into the CRM runs without manual intervention. It is a project I am particularly proud of."
    },
    "decision": {
      "fr": "Répartir les demandes selon le secteur et distinguer les produits standard des produits spéciaux, qui nécessitent un ajustement, avant de produire le devis.",
      "en": "Route requests by sector and distinguish standard products from special products, which require an adjustment, before producing the quote."
    },
    "architecture": {
      "fr": "Boîte mail générale → répartition par secteur → intégration au CRM → distinction produit standard / produit spécial et ajustement si nécessaire → devis produit dans le CRM avec un modèle intégré → renvoi au client. Make orchestre cette chaîne.",
      "en": "Shared inbox → routing by sector → CRM integration → standard/special product distinction and adjustment if needed → quote created in the CRM using an integrated template → sent back to the customer. Make orchestrates this chain."
    },
    "results": {
      "fr": "Un flux relié de la réception au renvoi du devis. L’intégration au CRM est réalisée sans intervention humaine. Aucun volume ni gain de temps n’est ajouté aux éléments confirmés.",
      "en": "A connected flow from receipt to sending the quote. CRM integration runs without manual intervention. No volume or time-saving figure is added beyond the confirmed information."
    },
    "limits": {
      "fr": "Les règles d’ajustement des produits spéciaux et le traitement d’une demande impossible à intégrer restent à préciser. Le détail des étapes faisant appel à un modèle d’IA n’est pas documenté ici.",
      "en": "The adjustment rules for special products and handling of requests that cannot be integrated remain to be specified. The exact stages that call an AI model are not documented here."
    },
    "lesson": {
      "fr": "L’intérêt du système est la continuité entre les étapes : recevoir, orienter, intégrer et préparer une réponse client dans le même flux métier.",
      "en": "The value lies in continuity across steps: receive, route, integrate and prepare a customer response within one business workflow."
    },
    "discussion": {
      "fr": "Nous pouvons échanger sur la répartition par secteur, la distinction standard/spécial et la génération du devis dans le CRM.",
      "en": "We can discuss routing by sector, standard versus special products and quote generation in the CRM."
    },
    "steps": {
      "fr": [
        "Boîte mail générale",
        "Répartition par secteur",
        "CRM",
        "Standard / spécial",
        "Devis sur modèle",
        "Envoi client"
      ],
      "en": [
        "Shared inbox",
        "Sector routing",
        "CRM",
        "Standard / special",
        "Template-based quote",
        "Customer delivery"
      ]
    }
  },
  "hermes": {
    "title": {
      "fr": "Hermes, un agent que je peux superviser",
      "en": "Hermes, an agent I can supervise"
    },
    "problem": {
      "fr": "Piloter un agent hébergé sur un VPS et garder la trace des dossiers qui exigent une intervention.",
      "en": "Run an agent on a VPS and keep track of cases that require intervention."
    },
    "contribution": {
      "fr": "Je pilote les usages de l’agent et les règles de suivi. Je m’appuie sur des assistants pour modifier le code et tester les cas limites.",
      "en": "I guide how the agent is used and how work is tracked. I use AI assistants to change the code and test edge cases."
    },
    "decision": {
      "fr": "Je garde un dossier en attente tant que Telegram n’a pas confirmé la livraison du récapitulatif. Une relance conserve la même référence.",
      "en": "I keep a case pending until Telegram confirms delivery of the summary. A retry keeps the same reference."
    },
    "architecture": {
      "fr": "Hermes tourne sur un VPS. Je l’utilise pour la veille via MCP et le suivi via Telegram. Pour le pilote de prospection, des règles vérifient la structure du registre et identifient chaque commune par son code INSEE.",
      "en": "Hermes runs on a VPS. I use it for monitoring through MCP and for tracking through Telegram. The outreach pilot validates the register structure and identifies each municipality by its INSEE code."
    },
    "results": {
      "fr": "Les corrections du pilote ont été déployées sur le VPS. La suite de 36 tests est passée sous Linux. La reprise après une notification Telegram en échec a été testée en simulation.",
      "en": "The pilot fixes were deployed to the VPS. All 36 tests passed on Linux. Recovery from a failed Telegram notification was tested in simulation."
    },
    "limits": {
      "fr": "Le taux de réponse reste à mesurer. La simulation vérifie la reprise technique ; elle ne permet pas de mesurer l’efficacité de la campagne.",
      "en": "Response rates are still to be measured. The simulation verifies technical recovery; it does not measure campaign effectiveness."
    },
    "discussion": {
      "fr": "Quel signal vous permettrait de savoir qu’un dossier attend encore une intervention ?",
      "en": "What signal would tell you a case still needs intervention?"
    },
    "steps": {
      "fr": [
        "Registre vérifié",
        "Dossier identifié",
        "Notification Telegram",
        "Confirmation ou reprise"
      ],
      "en": [
        "Validate register",
        "Identify case",
        "Notify via Telegram",
        "Confirm or retry"
      ]
    }
  },
  "offer-reliability": {
    "title": {
      "fr": "Offres CRM : éviter les doublons et reprendre les erreurs",
      "en": "CRM quotes: prevent duplicates and recover from errors"
    },
    "problem": {
      "fr": "Une offre peut être intégrée avec un PDF mais sans toutes ses lignes. Relancer tout le flux risque alors de créer des doublons.",
      "en": "A quote can arrive with a PDF but missing line items. Replaying the whole flow can create duplicates."
    },
    "contribution": {
      "fr": "J’ai piloté le diagnostic avec l’IA et fixé la fréquence du contrôle toutes les six heures en tenant compte du coût et du rythme du flux.",
      "en": "I guided the diagnosis with AI and set monitoring to run every six hours based on cost and workflow cadence."
    },
    "architecture": {
      "fr": "Make vérifie et réserve le numéro d’offre avant de créer l’affaire. Chaque ligne a sa propre clé. Le contrôle vérifie la pièce jointe et les lignes réellement présentes dans Pipedrive.",
      "en": "Make checks and reserves the quote number before creating the deal. Each line has its own key. Monitoring checks the attachment and the actual line items in Pipedrive."
    },
    "results": {
      "fr": "La correction est en production. La reprise a été vérifiée sur des offres historiques et un rejeu a confirmé qu’une même ligne n’était pas ajoutée deux fois.",
      "en": "The fix is in production. Recovery was checked against historical quotes, and replaying a line confirmed it was not added twice."
    },
    "limits": {
      "fr": "Si le PDF et l’affaire indiquent des valeurs différentes, je fais confirmer la version de référence avant correction.",
      "en": "If the PDF and the deal differ, I have the source of truth confirmed before correction."
    },
    "discussion": {
      "fr": "Comment détectez-vous un dossier incomplet après une automatisation ?",
      "en": "How do you detect an incomplete record after automation?"
    },
    "steps": {
      "fr": [
        "Vérifier le numéro",
        "Créer ou retrouver l’affaire",
        "Ajouter les lignes manquantes",
        "Contrôler et reprendre"
      ],
      "en": [
        "Check quote number",
        "Create or find deal",
        "Add missing lines",
        "Check and recover"
      ]
    }
  },
  "web-catalogues": {
    "title": {
      "fr": "Tendex et Whiptruck : moderniser deux catalogues industriels",
      "en": "Tendex and Whiptruck: modernising two industrial catalogues"
    },
    "problem": {
      "fr": "Moderniser deux sites catalogue, rendre le contenu modifiable et préserver les parcours ainsi que les anciennes URL.",
      "en": "Modernise two catalogue sites, make content editable and preserve user journeys and legacy URLs."
    },
    "contribution": {
      "fr": "J’ai piloté les priorités sur la charte, les produits et les parcours, avec l’IA pour réaliser et itérer. J’ai demandé une documentation de passation pour le service informatique.",
      "en": "I guided priorities around brand, products and user journeys, using AI to build and iterate. I commissioned handover documentation for IT."
    },
    "architecture": {
      "fr": "Tendex utilise Django avec une interface d’administration adaptée. Whiptruck utilise Starlette et un CMS sur mesure. Les deux sites ont été déployés sur VPS.",
      "en": "Tendex uses Django with a customised admin interface. Whiptruck uses Starlette and a custom CMS. Both sites were deployed on a VPS."
    },
    "results": {
      "fr": "Pour Tendex, les 455 URL historiques ont été contrôlées et les 198 URL du sitemap répondaient lors de la bascule. Pour Whiptruck, le parcours anglais de la recherche au devis a été vérifié en recette, puis des corrections de fiches et redirections ont été vérifiées en production.",
      "en": "For Tendex, 455 legacy URLs were checked and 198 sitemap URLs responded at cutover. For Whiptruck, the English search-to-quote journey was checked in staging, then product-page and redirect fixes were verified in production."
    },
    "limits": {
      "fr": "Les vérifications portent sur la migration et l’usage. Les gains de trafic, de conversion et l’achèvement de la passation ne sont pas établis par ces contrôles.",
      "en": "The checks cover migration and user journeys. They do not establish traffic or conversion gains, or completion of the handover."
    },
    "discussion": {
      "fr": "Quels parcours et anciennes URL vérifieriez-vous avant de basculer un catalogue ?",
      "en": "Which journeys and legacy URLs would you verify before switching a catalogue over?"
    },
    "steps": {
      "fr": [
        "Reprendre les contenus",
        "Mettre en place le CMS",
        "Tester les parcours et les URL",
        "Déployer et documenter"
      ],
      "en": [
        "Migrate content",
        "Set up the CMS",
        "Test journeys and URLs",
        "Deploy and document"
      ]
    }
  },
  "web-leads": {
    "title": {
      "fr": "Du formulaire WordPress à Pipedrive",
      "en": "From a WordPress form to Pipedrive"
    },
    "problem": {
      "fr": "Retrouver dans le CRM le détail d’une demande de contact ou de devis et sa source marketing.",
      "en": "Preserve the details and marketing source of a contact or quote request in the CRM."
    },
    "decision": {
      "fr": "J’ai retenu l’intégration directe WordPress vers Pipedrive pour ces deux formulaires.",
      "en": "I chose a direct WordPress-to-Pipedrive integration for both forms."
    },
    "architecture": {
      "fr": "La notification interne contient les UTM. Le client reçoit une confirmation sans ces paramètres. Pipedrive reçoit la source et une note avec le détail de la demande.",
      "en": "The internal notification includes UTM tags. The customer confirmation omits them. Pipedrive receives the source and a note with request details."
    },
    "results": {
      "fr": "Les formulaires de contact et de devis ont été testés. J’ai confirmé que le fonctionnement attendu était opérationnel.",
      "en": "The contact and quote forms were tested. I confirmed the expected workflow was working."
    },
    "limits": {
      "fr": "La création automatique d’une organisation ou d’une affaire et la collecte du referrer et de la page d’entrée restent hors du périmètre validé.",
      "en": "Automatic organisation and deal creation, referrer collection and landing-page tracking are outside the validated scope."
    },
    "discussion": {
      "fr": "De quelles données avez-vous besoin pour suivre une demande sans alourdir le flux ?",
      "en": "What data do you need to track a request without complicating the workflow?"
    },
    "steps": {
      "fr": [
        "Contact ou devis",
        "Source marketing",
        "Notification et confirmation",
        "Note CRM"
      ],
      "en": [
        "Contact or quote form",
        "Marketing source",
        "Notification and confirmation",
        "CRM note"
      ]
    }
  },
  "catalogue-content": {
    "title": {
      "fr": "Enrichir un catalogue produit avec Claude",
      "en": "Enriching a product catalogue with Claude"
    },
    "problem": {
      "fr": "Enrichir des descriptions WooCommerce en lot, avec un contrôle éditorial sur les résultats.",
      "en": "Enrich WooCommerce descriptions in batches with an editorial quality check."
    },
    "contribution": {
      "fr": "J’ai cadré l’enrichissement des descriptions et le contrôle de leur qualité. Je me suis appuyé sur Claude pour préparer et traiter le contenu.",
      "en": "I scoped the description enrichment and the quality review. I used Claude to prepare and process the content."
    },
    "architecture": {
      "fr": "Un outil Python avec interface HTML transmet les données produit à l’API Claude. L’audit de sortie vérifie notamment le format HTML, les métadonnées et les mots-clés.",
      "en": "A Python tool with an HTML interface sends product data to the Claude API. The output audit checks HTML formatting, metadata and keywords."
    },
    "results": {
      "fr": "Environ 1 200 descriptions enrichies d’après le bilan du projet. L’audit a relevé des sorties en texte brut, des métadonnées trop longues et des mots-clés manquants.",
      "en": "About 1,200 descriptions enriched according to the project recap. The audit flagged plain-text output, overlong metadata and missing keywords."
    },
    "limits": {
      "fr": "Le volume traité ne mesure pas un gain de trafic ou de conversion.",
      "en": "The volume processed does not measure a gain in traffic or conversion."
    },
    "steps": {
      "fr": [
        "Données produit",
        "Enrichissement avec Claude",
        "Audit des sorties",
        "Corrections ciblées"
      ],
      "en": [
        "Product data",
        "Enrichment with Claude",
        "Output audit",
        "Targeted corrections"
      ]
    },
    "discussion": {
      "fr": "Quels défauts de contenu vous feraient bloquer un lot avant publication ?",
      "en": "Which content defects would make you stop a batch before publishing?"
    }
  }
};
if (typeof module !== "undefined") module.exports = PORTFOLIO_CASES;
