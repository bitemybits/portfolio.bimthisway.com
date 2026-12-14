// Localised fields follow the order English, French, Italian, German.
// The first slide is the cover. Source links refer to the project, firm to the employer.
const portfolio = {
  words: {
    language: ["Language", "Langue", "Lingua", "Sprache"],
    dark: ["Dark mode", "Mode sombre", "Tema scuro", "Dunkelmodus"],
    city: ["Morges, Switzerland", "Morges, Suisse", "Morges, Svizzera", "Morges, Schweiz"],
    exp: ["Experience", "Expérience", "Esperienza", "Erfahrung"],
    about: ["About", "Profil", "Profilo", "Profil"],
    contact: ["Contact", "Contact", "Contatti", "Kontakt"],
    cv: ["CV", "CV", "CV", "Lebenslauf"],
    cvTitle: ["Curriculum vitae", "Curriculum vitæ", "Curriculum vitae", "Lebenslauf"],
    print: ["Print / Save PDF", "Imprimer / Enregistrer en PDF", "Stampa / Salva PDF", "Drucken / Als PDF speichern"],
    role: ["Architect, BIM and AI Specialist", "Architecte et spécialiste BIM", "Architetto e specialista BIM", "Architekt und BIM-Spezialist"],
    view: ["View project", "Voir le projet", "Vedi progetto", "Zum Projekt"],
    next: ["Next project", "Projet suivant", "Progetto successivo", "Nächstes Projekt"],
    close: ["Close project", "Fermer le projet", "Chiudi progetto", "Projekt schliessen"],
    full: [
      "Open full-size image in new tab",
      "Ouvrir l’image en grand dans un nouvel onglet",
      "Apri l’immagine originale in una nuova scheda",
      "Bild in voller Grösse in neuem Tab öffnen"
    ],
    images: ["Project images", "Images du projet", "Immagini del progetto", "Projektbilder"],
    show: ["Show image", "Afficher l’image", "Mostra immagine", "Bild anzeigen"],
    bio1: [
      "I trained as an architect at Politecnico di Torino. My first projects took me from architectural detailing in Italy and the Netherlands to precast structures in Belgium.",
      "J’ai étudié l’architecture au Politecnico di Torino. J’ai d’abord travaillé sur des détails architecturaux en Italie et aux Pays-Bas, puis sur des structures préfabriquées en Belgique.",
      "Mi sono formato come architetto al Politecnico di Torino. Ho iniziato con il disegno di dettagli architettonici in Italia e nei Paesi Bassi, per poi passare alle strutture prefabbricate in Belgio.",
      "Ich habe am Politecnico di Torino Architektur studiert. Nach der Detailplanung in Italien und den Niederlanden arbeitete ich in Belgien an Fertigteilkonstruktionen."
    ],
    bio2: [
      "At Foster + Partners in London, I wrote scripts to handle changes across multiple Revit models. In Switzerland, I’ve worked with designers and engineers to define what goes into a model, check what comes out, and make both tasks easier to repeat.",
      "Chez Foster + Partners à Londres, j’ai écrit des scripts pour modifier plusieurs maquettes Revit à la fois. En Suisse, j’ai travaillé avec des architectes et des ingénieurs pour définir les données à renseigner, contrôler les livrables et automatiser les tâches récurrentes.",
      "Da Foster + Partners a Londra ho scritto script per applicare modifiche a più modelli Revit. In Svizzera ho collaborato con architetti e ingegneri per definire i dati da inserire, verificare le consegne e automatizzare le attività ricorrenti.",
      "Bei Foster + Partners in London schrieb ich Skripte, um Änderungen über mehrere Revit-Modelle hinweg umzusetzen. In der Schweiz definierte ich mit Architektur- und Ingenieurteams die benötigten Daten, prüfte Lieferungen und automatisierte wiederkehrende Aufgaben."
    ],
    education: ["Education", "Formation", "Formazione", "Ausbildung"],
    degree: ["Master’s in Architecture (LM-4)", "Master en architecture (LM-4)", "Laurea magistrale in Architettura (LM-4)", "Master in Architektur (LM-4)"],
    tools: ["Tools", "Logiciels et outils", "Strumenti", "Software und Werkzeuge"],
    languages: ["Languages", "Langues", "Lingue", "Sprachen"],
    spoken: ["Italian, English, French, German", "Italien, anglais, français, allemand", "Italiano, inglese, francese, tedesco", "Italienisch, Englisch, Französisch, Deutsch"],
    top: ["Back to top", "Haut de page", "Torna in alto", "Nach oben"],
    cert: ["Certifications", "Certifications", "Certificazioni", "Zertifikate"],
    skill: [
      "Model coordination, quality assurance and asset data",
      "Coordination BIM, contrôle qualité et données d’exploitation",
      "Coordinamento BIM, controllo qualità e dati per la gestione",
      "Modellkoordination, Qualitätssicherung und Anlagendaten"
    ],
    work: ["Projects", "Projets", "Progetti", "Projekte"],
    extended: ["Extended", "Détaillé", "Estesa", "Ausführlich"],
    list: ["List", "Liste", "Elenco", "Liste"],
    intro: [
      "Architect, BIM and AI specialist in Morges, Switzerland. Selected projects, model coordination, Revit automation and building data.",
      "Architecte et spécialiste BIM à Morges, Suisse. Projets, coordination, automatisation Revit et données du bâtiment.",
      "Architetto e specialista BIM a Morges, Svizzera. Progetti, coordinamento, automazione in Revit e dati degli edifici.",
      "Architekt und BIM-Spezialist in Morges, Schweiz. Projekte, Modellkoordination, Revit-Automatisierung und Gebäudedaten."
    ],
    office: ["Practice", "Bureau", "Studio", "Büro"],
    project: ["Project", "Projet", "Progetto", "Projekt"],
    place: ["Location", "Lieu", "Luogo", "Ort"],
    job: ["Role", "Fonction", "Ruolo", "Funktion"],
    prevImg: ["Previous image", "Image précédente", "Immagine precedente", "Vorheriges Bild"],
    nextImg: ["Next image", "Image suivante", "Immagine successiva", "Nächstes Bild"],
    projectPage: ["Project page", "Page du projet", "Pagina del progetto", "Projektseite"],
    skip: ["Skip to content", "Aller au contenu", "Vai al contenuto", "Zum Inhalt"],
    profileTitle: ["Profile", "Profil", "Profilo", "Profil"],
    toolsTitle: ["Tools and standards", "Outils et normes", "Strumenti e standard", "Software und Standards"],
    profile: [
      "I coordinate building models across large design and engineering teams on international projects, including developments of over 500,000 m². I structure the data that designers hand over to contractors and facilities teams. I use Dynamo and Python to check Revit models, generate complex geometry and automate schedules, quantity take-offs and drawings. I also build my own software and run the infrastructure behind it.",
      "Je coordonne les maquettes et prépare les données pour les entreprises et les équipes d’exploitation. J’utilise Dynamo et Python pour vérifier les maquettes Revit et automatiser les nomenclatures, les métrés et les plans.",
      "Coordino i modelli e preparo i dati per le imprese e per chi gestisce gli edifici. Con Dynamo e Python verifico i modelli Revit e automatizzo abachi, computi e disegni.",
      "Ich koordiniere Gebäudemodelle und bereite Daten für Bauunternehmen und den Gebäudebetrieb auf. Mit Dynamo und Python prüfe ich Revit-Modelle und automatisiere Bauteillisten, Mengenermittlung und Pläne."
    ]
  },
  projects: [
    {
      name: "Marseille Provence Airport",
      city: ["Marseille, France", "Marseille, France", "Marseille, Francia", "Marseille, Frankreich"],
      role: ["BIM Coordinator", "Coordinateur BIM", "Coordinatore BIM", "BIM-Koordinator"],
      firm: "Foster + Partners",
      period: ["Detailed design", "Études de détail", "Progetto esecutivo", "Detailplanung"],
      context: [
        "The Terminal 1 extension connects the existing halls with a shared check-in and departures space. A grid of skylights brings daylight into the centre of the terminal.",
        "Une nouvelle halle relie les espaces existants du terminal 1. Des puits de lumière éclairent les zones d’enregistrement et de départ.",
        "Una nuova hall collega gli spazi esistenti del Terminal 1. I lucernari illuminano le aree di accettazione e partenza.",
        "Eine neue Halle verbindet die bestehenden Bereiche von Terminal 1. Oberlichter bringen Tageslicht in die Check-in- und Abflugbereiche."
      ],
      work: [
        "I set up and maintained the working files, supported the design team and managed model data exchanges during detailed design.",
        "J’ai configuré et tenu à jour les fichiers de travail, assisté les concepteurs et géré les échanges de données pendant les études de détail.",
        "Ho impostato e mantenuto i file di lavoro, assistito i progettisti e gestito lo scambio di dati durante la progettazione esecutiva.",
        "Ich richtete die Arbeitsdateien ein, hielt sie aktuell, unterstützte das Planungsteam und koordinierte den Datenaustausch in der Detailplanung."
      ],
      summary: [
        "I set up the working files for Terminal 1 and coordinated model exchanges during detailed design.",
        "J’ai configuré les fichiers du terminal 1 et coordonné les échanges de maquettes pendant les études de détail.",
        "Ho impostato i file di lavoro per il Terminal 1 e coordinato lo scambio dei modelli durante il progetto esecutivo.",
        "Ich richtete die Arbeitsdateien für Terminal 1 ein und koordinierte den Modellaustausch in der Detailplanung."
      ],
      slides: [
        {
          file: "marseille-hall.webp",
          caption: ["Terminal 1, central hall", "Terminal 1, hall central", "Terminal 1, sala centrale", "Terminal 1, zentrale Halle"],
          credit: "Foster + Partners"
        },
        {
          file: "marseille-roof.webp",
          caption: ["Terminal roof lights", "Détail des puits de lumière", "Dettaglio dei lucernari", "Detail der Oberlichter"],
          credit: "Foster + Partners"
        },
        {
          file: "marseille-checkin.webp",
          caption: ["Check-in hall", "Zone d’enregistrement", "Area check-in", "Check-in-Bereich"],
          credit: "Foster + Partners"
        },
        {
          file: "marseille-model.jpg",
          caption: ["Section through the roof model", "Coupe de la maquette", "Sezione del modello", "Modellschnitt"],
          credit: "Pierluigi Ciullo · Work Samples"
        }
      ],
      id: "marseille",
      source: ["Foster + Partners", "https://www.fosterandpartners.com/projects/marseille-provence-airport"]
    },
    {
      name: "The Tulip",
      city: ["London, United Kingdom", "Londres, Royaume-Uni", "Londra, Regno Unito", "London, Vereinigtes Königreich"],
      role: ["BIM Coordinator", "Coordinateur BIM", "Coordinatore BIM", "BIM-Koordinator"],
      firm: "Foster + Partners",
      period: ["Schematic design", "Avant-projet", "Progetto preliminare", "Vorprojekt"],
      context: [
        "The Tulip was a proposal for a public viewing tower in the City of London. The design team needed to turn complex Rhino geometry into a coordinated set of planning drawings.",
        "Pour ce projet de tour panoramique à Londres, l’équipe devait convertir des géométries complexes issues de Rhino en plans pour la demande d’autorisation.",
        "Per questa proposta di torre panoramica a Londra, il gruppo doveva tradurre le geometrie complesse di Rhino in elaborati per la richiesta di autorizzazione.",
        "Für diesen geplanten Aussichtsturm in London musste das Team komplexe Rhino-Geometrien in abgestimmte Baugesuchspläne überführen."
      ],
      work: [
        "I managed the workflow from Rhino to Revit, trained the team and led production of the drawing package for the planning application.",
        "J’ai piloté le transfert de Rhino vers Revit, formé l’équipe et dirigé la production des plans du dossier d’autorisation.",
        "Ho gestito il passaggio da Rhino a Revit, formato il gruppo e diretto la produzione degli elaborati per la pratica edilizia.",
        "Ich leitete die Übertragung von Rhino nach Revit, schulte das Team und verantwortete die Pläne für das Baugesuch."
      ],
      summary: [
        "I managed the Rhino to Revit workflow and led production of the planning drawings for the proposed tower.",
        "J’ai piloté le passage de Rhino à Revit et la production des plans d’autorisation.",
        "Ho gestito il passaggio da Rhino a Revit e la produzione degli elaborati per la pratica edilizia.",
        "Ich leitete die Übertragung von Rhino nach Revit und die Erstellung der Baugesuchspläne."
      ],
      slides: [
        {
          file: "tulip-interior.webp",
          caption: ["Viewing gallery", "Galerie panoramique", "Galleria panoramica", "Aussichtsgalerie"],
          credit: "Foster + Partners / designboom"
        },
        {
          file: "tulip-overlook.webp",
          caption: ["Observation deck", "Plateforme vitrée", "Piattaforma vetrata", "Glasplattform"],
          credit: "Foster + Partners / designboom"
        },
        {
          file: "tulip-skyline.webp",
          caption: ["London skyline", "Vue sur Londres", "Vista su Londra", "Blick über London"],
          credit: "Foster + Partners / designboom"
        },
        {
          file: "tulip-gallery.jpg",
          caption: ["Viewing gallery, proposal", "Belvédère, projet", "Belvedere, proposta", "Aussichtsgalerie, Entwurf"],
          credit: "Pierluigi Ciullo · Work Samples"
        }
      ],
      id: "tulip",
      source: ["Foster + Partners", "https://www.fosterandpartners.com/projects/the-tulip"]
    },
    {
      name: "Kantonsspital Aarau",
      city: ["Aarau, Switzerland", "Aarau, Suisse", "Aarau, Svizzera", "Aarau, Schweiz"],
      role: ["BIM / Revit Specialist", "Spécialiste BIM et Revit", "Specialista BIM e Revit", "BIM- und Revit-Spezialist"],
      firm: "Burckhardt+Partner AG",
      period: "2019 – 2022",
      context: [
        "The new Dreiklang building brings hospital departments together on the Aarau campus. I set up the Revit files and introduced new users to the project.",
        "Le bâtiment Dreiklang regroupe les services de l’hôpital d’Aarau. J’ai configuré les fichiers Revit et accompagné les nouveaux utilisateurs.",
        "L’edificio Dreiklang riunisce i reparti dell’ospedale di Aarau. Ho impostato i file Revit e affiancato i nuovi utenti.",
        "Der Neubau Dreiklang führt die Abteilungen des Kantonsspitals Aarau zusammen. Ich richtete die Revit-Dateien ein und führte neue Nutzer ins Projekt ein."
      ],
      work: [
        "At Kantonsspital Aarau, I managed Revit parameters, checked model quality and prepared quantity takeoffs. I used Dynamo to transfer and check data and trained designers in the Revit workflows behind those checks.",
        "J’ai géré les paramètres Revit, contrôlé les maquettes et préparé les métrés. J’ai utilisé Dynamo pour transférer et vérifier les données et formé les concepteurs.",
        "Ho gestito i parametri Revit, controllato i modelli e preparato i computi. Ho usato Dynamo per trasferire e verificare i dati e formato i progettisti.",
        "Ich verwaltete Revit-Parameter, prüfte Modelle und ermittelte Mengen. Mit Dynamo übertrug und prüfte ich Daten und schulte das Planungsteam."
      ],
      summary: [
        "I managed model parameters and checked the data used for hospital quantity takeoffs.",
        "J’ai géré les paramètres et vérifié les données nécessaires aux métrés de l’hôpital.",
        "Ho gestito i parametri e verificato i dati per i computi dell’ospedale.",
        "Ich verwaltete Modellparameter und prüfte die Daten für die Mengenermittlung des Spitals."
      ],
      slides: [
        {
          file: "aarau-reception.webp",
          caption: ["Reception hall", "Hall d’accueil", "Atrio di accoglienza", "Empfangshalle"],
          credit: "Beat Bühler / Burckhardt"
        },
        {
          file: "aarau-exterior.webp",
          caption: ["Façade seen from the park", "Façade vue du parc", "Facciata dal parco", "Fassade vom Park aus"],
          credit: "Frank Blümler / Burckhardt"
        },
        {
          file: "aarau-boulevard.webp",
          caption: ["Main boulevard and atrium", "Boulevard central et atrium", "Viale centrale e atrio", "Hauptboulevard und Atrium"],
          credit: "Frank Blümler / Burckhardt"
        },
        {
          file: "aarau.webp",
          caption: ["Dreiklang façade", "Façade de Dreiklang", "Facciata di Dreiklang", "Fassade Dreiklang"],
          credit: "Kantonsspital Aarau"
        },
        {
          file: "aarau-entrance.jpg",
          caption: ["Entrance, design study", "Entrée, étude", "Ingresso, studio", "Eingang, Studie"],
          credit: "Pierluigi Ciullo · Work Samples"
        },
        {
          file: "aarau-detail.jpg",
          caption: ["Façade study and section", "Étude de façade et coupe", "Studio di facciata e sezione", "Fassadenstudie und Schnitt"],
          credit: "Pierluigi Ciullo · Work Samples"
        },
        {
          file: "aarau-plan.jpg",
          caption: ["Site plan", "Plan de situation", "Planimetria", "Situationsplan"],
          credit: "Pierluigi Ciullo · Work Samples"
        },
        {
          file: "aarau-park.webp",
          caption: ["Park view, design study", "Vue du parc, étude", "Vista dal parco, studio", "Parkansicht, Entwurf"],
          credit: "Kantonsspital Aarau"
        }
      ],
      id: "hospital",
      source: ["Burckhardt", "https://burckhardt.swiss/en/project/cantonal-hospital-aarau-2/"]
    },
    {
      name: ["WHO Headquarters Renovation", "Rénovation du siège de l’OMS", "Ristrutturazione della sede dell’OMS", "Sanierung des WHO-Hauptsitzes"],
      city: ["Geneva, Switzerland", "Genève, Suisse", "Ginevra, Svizzera", "Genf, Schweiz"],
      role: "BIM Master",
      firm: "Itten+Brechbühl SA",
      period: "2024 – 2025",
      context: [
        "Jean Tschumi’s Building A opened in 1966. The renovation preserved its distinctive façades while upgrading the building services across 38,000 m².",
        "Inauguré en 1966, le bâtiment A est l’œuvre de Jean Tschumi. La rénovation a préservé ses façades caractéristiques et modernisé les installations techniques sur 38 000 m².",
        "L’edificio A, progettato da Jean Tschumi, è stato inaugurato nel 1966. La ristrutturazione ha conservato le facciate originali e rinnovato gli impianti su 38.000 m².",
        "Das 1966 eröffnete Gebäude A stammt von Jean Tschumi. Bei der Sanierung blieben die markanten Fassaden erhalten. Die Gebäudetechnik wurde auf 38 000 m² erneuert."
      ],
      work: [
        "I automated updates to equipment data in Revit and checked the COBie records against the owner’s handover requirements. I followed up with the design teams on discrepancies before the facilities team received the data.",
        "J’ai automatisé la mise à jour des données des équipements dans Revit et vérifié les fiches COBie selon les exigences du maître d’ouvrage. J’ai suivi la correction des écarts avec les mandataires avant la remise à l’exploitant.",
        "Ho automatizzato l’aggiornamento dei dati delle apparecchiature in Revit e verificato le schede COBie rispetto ai requisiti della committenza. Ho seguito con i progettisti la correzione delle incongruenze prima della consegna al gestore.",
        "Ich automatisierte die Aktualisierung der Anlagendaten in Revit und prüfte die COBie-Daten anhand der Vorgaben der Bauherrschaft. Vor der Übergabe an den Betrieb verfolgte ich die Korrekturen mit den Fachplanern."
      ],
      summary: [
        "I checked equipment records against WHO’s requirements before handover to the facilities team.",
        "J’ai vérifié les données des équipements selon les exigences de l’OMS avant la remise à l’exploitant.",
        "Ho verificato i dati delle apparecchiature secondo i requisiti dell’OMS prima della consegna al gestore.",
        "Vor der Übergabe an den Betrieb prüfte ich die Anlagendaten anhand der Vorgaben der WHO."
      ],
      slides: [
        {
          file: "who-entrance.webp",
          caption: ["Main entrance canopy", "Marquise de l’entrée principale", "Pensilina dell’ingresso principale", "Vordach des Haupteingangs"],
          credit: "B+S Ingénieurs SA"
        },
        {
          file: "who-facade.webp",
          caption: ["Building A façade and WHO emblem", "Façade du bâtiment A et emblème de l’OMS", "Facciata dell’edificio A ed emblema dell’OMS", "Fassade von Gebäude A mit WHO-Emblem"],
          credit: "B+S Ingénieurs SA"
        },
        {
          file: "who-lobby.webp",
          caption: ["Entrance hall and exposed concrete beams", "Hall d’entrée et poutres en béton apparent", "Atrio d’ingresso con travi in calcestruzzo a vista", "Eingangshalle mit Sichtbetonträgern"],
          credit: "B+S Ingénieurs SA"
        }
      ],
      id: "who",
      source: ["Itten+Brechbühl", "https://www.ittenbrechbuehl.ch/fr/projets/siege-organisation-internationale-geneve/"],
      imageSource: "https://bs-ingenieurs.ch/projets/oms-batiment-a.html"
    },
    {
      name: "China Resources Land, Tower 7",
      city: ["Shenzhen, China", "Shenzhen, Chine", "Shenzhen, Cina", "Shenzhen, China"],
      firm: "Foster + Partners",
      role: ["BIM Technician", "Technicien BIM", "Tecnico BIM", "BIM-Techniker"],
      period: ["Detailed design", "Études de détail", "Progetto esecutivo", "Detailplanung"],
      context: [
        "Nanshan Technology Finance City brings seven office towers together in Shenzhen’s high-tech district. My work focused on Tower 7.",
        "Nanshan Technology Finance City regroupe sept tours de bureaux dans le quartier technologique de Shenzhen. J’ai travaillé sur la tour 7.",
        "Nanshan Technology Finance City riunisce sette torri per uffici nel distretto tecnologico di Shenzhen. Ho lavorato sulla torre 7.",
        "Nanshan Technology Finance City vereint sieben Bürotürme im Technologieviertel von Shenzhen. Mein Schwerpunkt war Turm 7."
      ],
      summary: [
        "I modelled the façade, podium and landscaping during detailed design.",
        "J’ai modélisé la façade, le socle et les aménagements extérieurs pendant les études de détail.",
        "Ho modellato la facciata, il basamento e le sistemazioni esterne durante il progetto esecutivo.",
        "Ich modellierte die Fassade, den Sockel und die Aussenanlagen in der Detailplanung."
      ],
      slides: [
        {
          file: "nanshan.avif",
          caption: "Nanshan Technology Finance City, Shenzhen",
          credit: "Foster + Partners"
        },
        {
          file: "tower-7.jpg",
          caption: ["Aerial rendering", "Vue aérienne du projet", "Rendering aereo", "Visualisierung aus der Luft"],
          credit: "Pierluigi Ciullo · Work Samples"
        },
        {
          file: "nanshan-podium.avif",
          caption: ["Pedestrian links at podium level", "Passerelles au niveau du socle", "Passerelle sul basamento", "Fussgängerbrücken am Gebäudesockel"],
          credit: "Foster + Partners"
        }
      ],
      id: "seven",
      source: ["Foster + Partners", "https://www.fosterandpartners.com/projects/nanshan-technology-finance-city"]
    },
    {
      name: "Coop TH12",
      city: ["Basel, Switzerland", "Bâle, Suisse", "Basilea, Svizzera", "Basel, Schweiz"],
      role: ["VDC Quality Assurance", "Assurance qualité VDC", "Controllo qualità VDC", "VDC-Qualitätssicherung"],
      firm: "Burckhardt+Partner AG",
      period: "2019 – 2020",
      summary: [
        "I used Dynamo to transfer data between model elements for the facilities team.",
        "J’ai utilisé Dynamo pour transférer les données entre les objets de la maquette pour l’exploitation.",
        "Con Dynamo ho trasferito dati tra gli elementi del modello per il gruppo di gestione immobiliare.",
        "Mit Dynamo übertrug ich Daten zwischen Modellbauteilen für das Facility Management."
      ],
      context: [
        "Coop refurbished its headquarters beside Basel SBB station. The facilities team needed a model they could use after handover.",
        "Coop a rénové son siège à côté de la gare de Bâle CFF. Il fallait une maquette exploitable après la livraison.",
        "Coop ha rinnovato la sede accanto alla stazione di Basilea FFS. Il modello doveva servire alla gestione dell’edificio dopo la consegna.",
        "Coop sanierte seinen Hauptsitz beim Bahnhof Basel SBB. Der Betrieb benötigte ein Modell, das sich nach der Übergabe weiterverwenden liess."
      ],
      work: [
        "I worked with the team to prepare model data for the BIG platform. I used Dynamo to copy information between related elements and helped colleagues maintain those values as the model changed.",
        "J’ai préparé les données de la maquette pour la plateforme BIG avec l’équipe. Avec Dynamo, j’ai transféré les informations entre objets liés et aidé mes collègues à les tenir à jour.",
        "Con il gruppo ho preparato i dati per la piattaforma BIG. Ho usato Dynamo per trasferire le informazioni tra elementi collegati e aiutato i colleghi a mantenerle aggiornate.",
        "Gemeinsam mit dem Team bereitete ich die Modelldaten für die BIG-Plattform auf. Mit Dynamo übertrug ich Daten zwischen zusammengehörigen Bauteilen und unterstützte das Team bei der Pflege dieser Werte."
      ],
      slides: [
        {
          file: "coop-interior.webp",
          caption: ["Office floor", "Étage de bureaux", "Piano uffici", "Bürogeschoss"],
          credit: "Mark Niedermann / Burckhardt"
        },
        {
          file: "coop-station.webp",
          caption: ["Refurbishment seen from Basel SBB", "Chantier vu depuis Bâle CFF", "Cantiere dalla stazione di Basilea FFS", "Umbau vom Bahnhof Basel SBB aus"],
          credit: "Mark Niedermann / Burckhardt"
        },
        {
          file: "coop-tower.jpg",
          caption: ["Headquarters across the railway tracks", "Siège vu depuis les voies", "Sede vista dai binari", "Hauptsitz an den Gleisen"],
          credit: "Pierluigi Ciullo · Work Samples"
        }
      ],
      id: "coop",
      source: ["Burckhardt", "https://burckhardt.swiss/en/project/coop-headquarters-th12-basel/"]
    },
    {
      name: "Hagnau Ost",
      city: ["Muttenz, Switzerland", "Muttenz, Suisse", "Muttenz, Svizzera", "Muttenz, Schweiz"],
      role: ["VDC Quality Assurance", "Assurance qualité VDC", "Controllo qualità VDC", "VDC-Qualitätssicherung"],
      firm: "Burckhardt+Partner AG",
      period: "2019 – 2020",
      context: [
        "The Hagnau Ost and West masterplan places new buildings and public spaces on either side of the road near the River Birs. My work focused on Hagnau Ost.",
        "Le plan directeur de Hagnau Ost et West prévoit de nouveaux bâtiments et espaces publics près de la Birse. J’ai travaillé sur le secteur est.",
        "Il piano di Hagnau Ost e West prevede nuovi edifici e spazi pubblici vicino al fiume Birs. Ho lavorato sul settore est.",
        "Der Masterplan Hagnau Ost und West sieht neue Gebäude und Freiräume an der Birs vor. Mein Schwerpunkt war Hagnau Ost."
      ],
      work: [
        "I supported the team with modelling and drawing production for submission, helped colleagues use Dynamo for specific tasks and assisted with model quality checks.",
        "J’ai aidé l’équipe à modéliser, à préparer les plans et à contrôler les maquettes avant la remise. J’ai accompagné les utilisateurs de Dynamo.",
        "Ho supportato il gruppo nella modellazione, nella preparazione degli elaborati e nei controlli prima della consegna. Ho affiancato gli utenti di Dynamo.",
        "Ich unterstützte das Team bei Modellierung, Planerstellung und Qualitätskontrolle vor der Abgabe und half bei der Anwendung von Dynamo."
      ],
      summary: [
        "I helped the team prepare models and drawings for submission and supported Dynamo users on Hagnau Ost.",
        "J’ai préparé les maquettes et les plans avec l’équipe et accompagné les utilisateurs de Dynamo.",
        "Ho contribuito alla preparazione dei modelli e dei disegni e assistito gli utenti di Dynamo.",
        "Ich unterstützte das Team bei der Modell- und Planabgabe sowie beim Einsatz von Dynamo."
      ],
      slides: [
        {
          file: "hagnau.jpg",
          caption: ["Riverside perspective", "Vue depuis la Birse", "Vista dal Birs", "Blick von der Birs"],
          credit: "Pierluigi Ciullo · Work Samples"
        },
        {
          file: "hagnau-plan.webp",
          caption: ["Site plan", "Plan de situation", "Planimetria", "Situationsplan"],
          credit: "Burckhardt"
        }
      ],
      id: "hagnau",
      source: ["Burckhardt", "https://burckhardt.swiss/en/project/site-development-hagnau-east-and-west-muttenz/"]
    },
    {
      name: "STACK GEN02 Data Centre",
      city: ["Geneva, Switzerland", "Genève, Suisse", "Ginevra, Svizzera", "Genf, Schweiz"],
      role: ["BIM Coordinator", "Coordinateur BIM", "Coordinatore BIM", "BIM-Koordinator"],
      firm: "CSC Costruzioni SA",
      period: "2022",
      context: [
        "For STACK GEN02, model revisions had to reach the construction team as technical interfaces changed.",
        "Pour STACK GEN02, les modifications des interfaces techniques devaient être communiquées au chantier à chaque révision.",
        "Per STACK GEN02 ogni revisione delle interfacce tecniche doveva essere comunicata al cantiere.",
        "Bei STACK GEN02 mussten Änderungen an technischen Schnittstellen mit jeder Modellrevision die Baustelle erreichen."
      ],
      work: [
        "I coordinated model exchanges for STACK GEN02, reviewed submissions and tracked revisions across disciplines so the site team could identify changes.",
        "J’ai coordonné les échanges de maquettes de STACK GEN02, contrôlé les livrables et suivi les révisions pour que le chantier puisse retracer les changements.",
        "Per STACK GEN02 ho coordinato gli scambi dei modelli e verificato consegne e revisioni interdisciplinari per rendere tracciabili le modifiche in cantiere.",
        "Für STACK GEN02 koordinierte ich den Modellaustausch, prüfte die Lieferungen und verfolgte Revisionen über alle Gewerke hinweg für das Baustellenteam."
      ],
      summary: [
        "I tracked model revisions between the design consultants and the team on site.",
        "J’ai suivi les révisions des maquettes entre les mandataires et le chantier.",
        "Ho seguito le revisioni dei modelli tra consulenti e cantiere.",
        "Ich verfolgte die Modellrevisionen zwischen den Fachplanern und dem Baustellenteam."
      ],
      slides: [
        {
          file: "gen02.jpg",
          caption: ["GEN02", "Centre de données", "Data center", "Rechenzentrum"],
          credit: "STACK Infrastructure"
        }
      ],
      id: "data",
      source: ["STACK", "https://www.stackinfra.com/locations/emea/geneva/gen02/"]
    },
    {
      name: "Haymarket Square",
      city: ["Edinburgh, United Kingdom", "Édimbourg, Royaume-Uni", "Edimburgo, Regno Unito", "Edinburgh, Vereinigtes Königreich"],
      role: ["BIM Coordinator", "Coordinateur BIM", "Coordinatore BIM", "BIM-Koordinator"],
      firm: "Foster + Partners",
      period: ["Schematic design", "Avant-projet", "Progetto preliminare", "Vorprojekt"],
      context: [
        "For this mixed-use development, the team needed to compare floor areas across design options and share model updates with consultants.",
        "Les concepteurs devaient comparer les surfaces des variantes et partager les maquettes avec les mandataires.",
        "I progettisti dovevano confrontare le superfici delle varianti e condividere i modelli con i consulenti.",
        "Das Team musste die Geschossflächen verschiedener Varianten vergleichen und die Modelle mit Fachplanern austauschen."
      ],
      work: [
        "I set up the Revit files, defined how the team would manage design options and maintained the view templates. I guided the team, coordinated exchanges with consultants and wrote a Dynamo script to calculate and compare floor areas across building masses.",
        "J’ai configuré les fichiers Revit, structuré les variantes et géré les gabarits de vue. J’ai coordonné les échanges avec les mandataires et écrit un script Dynamo pour comparer les surfaces de plancher.",
        "Ho configurato i file Revit, organizzato le varianti e gestito i modelli di vista. Ho coordinato gli scambi con i consulenti e scritto uno script Dynamo per confrontare le superfici di piano.",
        "Ich richtete Revit-Dateien und Entwurfsoptionen ein, pflegte Ansichtsvorlagen und koordinierte den Austausch mit Fachplanern. Mit einem Dynamo-Skript verglich ich die Geschossflächen."
      ],
      summary: [
        "I set up design options in Revit and wrote a Dynamo script to compare floor areas across building masses.",
        "J’ai organisé les variantes dans Revit et automatisé la comparaison des surfaces avec Dynamo.",
        "Ho impostato le varianti in Revit e automatizzato il confronto delle superfici con Dynamo.",
        "Ich richtete Entwurfsoptionen in Revit ein und automatisierte den Flächenvergleich mit Dynamo."
      ],
      slides: [
        {
          file: "haymarket-station.avif",
          caption: ["View over Haymarket station", "Vue sur la gare de Haymarket", "Vista sulla stazione di Haymarket", "Blick über den Bahnhof Haymarket"],
          credit: "Foster + Partners"
        },
        {
          file: "haymarket-square.avif",
          caption: ["The public square", "Place publique", "Piazza pubblica", "Öffentlicher Platz"],
          credit: "Foster + Partners"
        },
        {
          file: "haymarket.jpg",
          caption: ["Schematic model", "Maquette d’avant-projet", "Modello preliminare", "Vorprojektmodell"],
          credit: "Pierluigi Ciullo · Work Samples"
        }
      ],
      id: "haymarket",
      source: ["Foster + Partners", "https://www.fosterandpartners.com/projects/haymarket-square"]
    },
    {
      name: "Stücki Park",
      city: ["Basel, Switzerland", "Bâle, Suisse", "Basilea, Svizzera", "Basel, Schweiz"],
      role: ["VDC Quality Assurance", "Assurance qualité VDC", "Controllo qualità VDC", "VDC-Qualitätssicherung"],
      firm: "Burckhardt+Partner AG",
      period: "2019 – 2020",
      summary: [
        "I checked model quality and helped the team standardise German names for elements and materials.",
        "J’ai contrôlé la maquette et aidé à harmoniser les noms des objets et matériaux en allemand.",
        "Ho verificato il modello e aiutato a uniformare i nomi di elementi e materiali in tedesco.",
        "Ich prüfte das Modell und half, deutsche Bezeichnungen für Elemente und Materialien zu vereinheitlichen."
      ],
      context: [
        "The extension of Stücki Park in Basel includes offices and research laboratories. The contractor requested German names throughout the model.",
        "L’extension de Stücki Park à Bâle comprend des bureaux et des laboratoires. L’entreprise totale demandait une nomenclature en allemand.",
        "L’ampliamento di Stücki Park a Basilea comprende uffici e laboratori. L’impresa richiedeva nomi in tedesco in tutto il modello.",
        "Die Erweiterung des Stücki Parks in Basel umfasst Büros und Forschungslabore. Der Totalunternehmer verlangte im gesamten Modell deutsche Bezeichnungen."
      ],
      slides: [
        {
          file: "stuecki.webp",
          caption: ["Street façade", "Façade sur rue", "Facciata su strada", "Strassenfassade"],
          credit: "Swiss Prime Site"
        }
      ],
      id: "stuecki",
      source: ["Blaser Architekten", "https://www.blaserarchitekten.ch/en/projects/extension-stucki-park"]
    },
    {
      name: "Lonza, Stücki Park",
      city: ["Basel, Switzerland", "Bâle, Suisse", "Basilea, Svizzera", "Basel, Schweiz"],
      role: ["Construction drawings", "Plans d’exécution", "Disegni esecutivi", "Ausführungsplanung"],
      firm: "Burckhardt+Partner AG",
      period: "2019 – 2020",
      summary: [
        "I helped prepare construction drawings for Lonza at Stücki Park in Basel.",
        "J’ai participé à la préparation des plans d’exécution pour Lonza au Stücki Park de Bâle.",
        "Ho collaborato alla preparazione dei disegni esecutivi per Lonza allo Stücki Park di Basilea.",
        "Ich unterstützte das Team bei den Ausführungsplänen für Lonza im Stücki Park in Basel."
      ],
      context: [
        "Lonza occupies offices and laboratories on the Stücki Park campus. My assignment concerned the tenant spaces.",
        "Lonza occupe des bureaux et des laboratoires sur le campus de Stücki Park. Mon intervention portait sur les locaux du locataire.",
        "Lonza occupa uffici e laboratori nel campus di Stücki Park. Il mio incarico riguardava gli spazi del locatario.",
        "Lonza nutzt Büro- und Laborflächen im Stücki Park. Mein Einsatz betraf die Mietflächen."
      ],
      slides: [
        {
          file: "stuecki-campus.webp",
          caption: ["Research campus", "Campus de recherche", "Campus di ricerca", "Forschungscampus"],
          credit: "Swiss Prime Site"
        }
      ],
      id: "lonza",
      source: ["Blaser Architekten", "https://www.blaserarchitekten.ch/en/projects/lonza-ag-in-the-sp-extension-buildings"]
    },
    {
      name: "SANY Cloud City",
      city: ["Shenzhen, China", "Shenzhen, Chine", "Shenzhen, Cina", "Shenzhen, China"],
      role: "Design Systems Coordinator",
      firm: "Foster + Partners",
      period: "2018 – 2019",
      context: [
        "SANY Cloud City (三一云都) brings research facilities, offices, shops and staff apartments together in Shenzhen’s Longhua district. The two-phase campus covers approximately 655,000 m². SANY handed over the first phase in June 2021.",
        "À Shenzhen, ce campus de 655 000 m² réunit laboratoires de recherche, bureaux, commerces et logements. La première phase a été livrée en juin 2021.",
        "Il campus di Shenzhen, di circa 655.000 m², comprende centri di ricerca, uffici, negozi e alloggi. La prima fase è stata consegnata a giugno 2021.",
        "Der rund 655.000 m² grosse Campus in Shenzhen vereint Forschung, Büros, Läden und Wohnungen. Die erste Etappe wurde im Juni 2021 übergeben."
      ],
      work: [
        "I coordinated model exchanges across 12 towers. Our London team of 20 worked across more than 40 Revit models.",
        "J’ai coordonné les échanges de maquettes des 12 tours pour les 20 utilisateurs de l’équipe de Londres, qui travaillaient sur plus de 40 maquettes Revit.",
        "Ho coordinato lo scambio di oltre 40 modelli Revit per le 12 torri, con 20 utenti del gruppo di Londra.",
        "Ich koordinierte den Austausch von über 40 Revit-Modellen für die 12 Türme und 20 Nutzer im Londoner Team."
      ],
      summary: [
        "I coordinated more than 40 Revit models for 20 users across all 12 towers of SANY Cloud City.",
        "J’ai coordonné plus de 40 maquettes Revit pour 20 utilisateurs sur les 12 tours du campus.",
        "Ho coordinato oltre 40 modelli Revit per 20 utenti sulle 12 torri del campus.",
        "Ich koordinierte über 40 Revit-Modelle für 20 Nutzer und 12 Türme."
      ],
      slides: [
        {
          file: "sanymain.jpg",
          caption: ["Aerial rendering", "Vue aérienne du projet", "Rendering aereo", "Visualisierung aus der Luft"],
          credit: "SANY"
        },
        {
          file: "sany1.jpg",
          caption: ["Entrance", "Entrée du campus", "Ingresso del campus", "Eingang zum Campus"],
          credit: "Guangtian"
        },
        {
          file: "sany2.jpg",
          caption: ["Street perspective", "Vue depuis la rue", "Vista dalla strada", "Strassenansicht"],
          credit: "SANY Cloud City"
        }
      ],
      id: "sany",
      source: ["SANY", "https://zsy.sany.com.cn/product_service/40.html"]
    }
  ],
  jobs: [
    {
      years: ["2025 – Present", "2025 – Aujourd’hui", "2025 – Oggi", "2025 – Heute"],
      dates: ["2025 – Present", "2025 – Aujourd’hui", "2025 – Oggi", "2025 – Heute"],
      firm: ["Independent projects", "Projets personnels", "Progetti personali", "Eigene Projekte"],
      role: ["BIM automation and IT", "Automatisation BIM et informatique", "Automazione BIM e informatica", "BIM-Automatisierung und IT"],
      city: ["Morges, Switzerland", "Morges, Suisse", "Morges, Svizzera", "Morges, Schweiz"],
      description: [
        "I’ve developed my Dynamo and Python skills by automating the assignment of room names and numbers to Revit elements. I run Linux services on Proxmox VE in my home lab. Working independently has also given me more time with my son.",
        "J’ai écrit un script qui attribue aux objets le nom et le numéro de leur pièce pour les nomenclatures. Je gère aussi des services Linux sur Proxmox et les supervise avec Grafana.",
        "Ho scritto uno script che assegna agli oggetti il nome e il numero del locale per gli abachi. Gestisco anche servizi Linux su Proxmox e li monitoro con Grafana.",
        "Ich schrieb ein Skript, das Objekten für Bauteillisten den Raumnamen und die Raumnummer zuweist. Ich betreibe zudem Linux-Dienste auf Proxmox und überwache sie mit Grafana."
      ],
      links: []
    },
    {
      years: "2024 – 2025",
      firm: "Itten+Brechbühl SA",
      role: "BIM Master",
      city: ["Lausanne, Switzerland", "Lausanne, Suisse", "Lausanne, Svizzera", "Lausanne, Schweiz"],
      description: [
        "I prepared COBie asset data and reviewed Revit submissions in the common data environment. I gave design teams one-to-one support with Revit and resolved related IT issues.",
        "J’ai traduit les exigences d’information en plan d’exécution BIM, structuré les données COBie et contrôlé les maquettes Revit dans l’environnement commun de données.",
        "Ho tradotto i requisiti informativi nel piano di gestione BIM, strutturato i dati COBie e verificato i modelli Revit nell’ambiente di condivisione dati.",
        "Ich überführte die Informationsanforderungen in einen BIM-Abwicklungsplan, strukturierte COBie-Daten und prüfte Revit-Modelle in der gemeinsamen Datenumgebung."
      ],
      dates: "08/2024 – 06/2025",
      links: ["who"]
    },
    {
      years: "2022 – 2024",
      firm: "Laborplaner Tonelli AG",
      role: ["BIM Specialist, Laboratory Planning", "Spécialiste BIM en planification de laboratoires", "Specialista BIM per laboratori", "BIM-Spezialist für Laborplanung"],
      city: ["Gelterkinden, Switzerland", "Gelterkinden, Suisse", "Gelterkinden, Svizzera", "Gelterkinden, Schweiz"],
      description: [
        "I built a library of Dynamo scripts to read and update Revit parameters and schedules. I standardised the data and documented how designers could use it to prepare tender documents.",
        "J’ai écrit des scripts Dynamo pour extraire et actualiser les paramètres et les nomenclatures Revit. J’ai standardisé les données et documenté la procédure.",
        "Ho scritto script Dynamo per estrarre e aggiornare parametri e abachi di Revit. Ho standardizzato i dati e documentato la procedura.",
        "Ich entwickelte Dynamo-Skripte zum Auslesen und Aktualisieren von Revit-Parametern und Bauteillisten. Ich vereinheitlichte die Daten und dokumentierte den Ablauf."
      ],
      dates: "12/2022 – 05/2024",
      links: []
    },
    {
      years: "2022",
      firm: "CSC Costruzioni SA",
      role: ["BIM Coordinator", "Coordinateur BIM", "Coordinatore BIM", "BIM-Koordinator"],
      city: ["Lugano, Switzerland", "Lugano, Suisse", "Lugano, Svizzera", "Lugano, Schweiz"],
      description: [
        "I coordinated model exchanges for STACK GEN02, reviewed submissions and tracked revisions across disciplines so the site team could see what had changed.",
        "J’ai coordonné les échanges de maquettes de STACK GEN02, contrôlé les livrables et suivi les révisions pour que le chantier puisse retracer les changements.",
        "Per STACK GEN02 ho coordinato gli scambi dei modelli e verificato consegne e revisioni interdisciplinari per rendere tracciabili le modifiche in cantiere.",
        "Für STACK GEN02 koordinierte ich den Modellaustausch, prüfte die Lieferungen und verfolgte Revisionen über alle Gewerke hinweg für das Baustellenteam."
      ],
      dates: "06/2022 – 10/2022",
      links: ["data"]
    },
    {
      years: "2019 – 2022",
      firm: "Burckhardt+Partner AG",
      role: ["BIM / Revit Specialist", "Spécialiste BIM et Revit", "Specialista BIM e Revit", "BIM- und Revit-Spezialist"],
      city: ["Basel and Lausanne, Switzerland", "Bâle et Lausanne, Suisse", "Basilea e Losanna, Svizzera", "Basel und Lausanne, Schweiz"],
      description: [
        "I set up the Revit models for Kantonsspital Aarau and trained a team of around 20 people. I used scripts and AI to automate clash detection and analyse the results.",
        "J’ai configuré les maquettes Revit de l’hôpital d’Aarau et formé l’équipe au contrôle des quantités avec Dynamo. J’ai également participé au contrôle des maquettes de Pappelstrasse et aux plans d’exécution pour Lonza.",
        "Ho impostato i modelli Revit dell’ospedale di Aarau e formato il gruppo sulle verifiche delle quantità con Dynamo. Ho anche collaborato ai controlli dei modelli per Pappelstrasse e ai disegni esecutivi per Lonza.",
        "Ich richtete die Revit-Modelle für das Kantonsspital Aarau ein und schulte das Team in der Mengenprüfung mit Dynamo. Ausserdem half ich bei Modellprüfungen an der Pappelstrasse und bei Ausführungsplänen für Lonza."
      ],
      dates: "08/2019 – 06/2022",
      links: ["hospital", "coop", "lonza", "stuecki", "hagnau"]
    },
    {
      years: "2018 – 2019",
      firm: "Foster + Partners",
      role: "Design Systems Coordinator",
      city: ["London, United Kingdom", "Londres, Royaume-Uni", "Londra, Regno Unito", "London, Vereinigtes Königreich"],
      description: [
        "I set up Revit models and coordinated exchanges with consultants. On SANY Cloud City, 20 people worked across more than 40 models. For The Tulip, I led production of the planning drawings, coordinated with structural and MEP engineers and developed workflows to exchange data between design tools.",
        "À Londres, j’ai configuré les fichiers Revit et coordonné les échanges avec les mandataires. Pour SANY Cloud City, 20 personnes travaillaient sur plus de 40 maquettes. Pour The Tulip, j’ai dirigé la production des plans d’autorisation.",
        "A Londra ho impostato i file Revit e coordinato gli scambi con i consulenti. Per SANY Cloud City, 20 persone lavoravano su oltre 40 modelli. Per The Tulip ho diretto la produzione dei disegni per la domanda di autorizzazione.",
        "In London richtete ich Revit-Dateien ein und koordinierte den Austausch mit Fachplanern. Bei SANY Cloud City arbeiteten 20 Personen an über 40 Modellen. Für The Tulip leitete ich die Erstellung der Baugesuchspläne."
      ],
      dates: "03/2018 – 07/2019",
      links: ["marseille", "tulip", "sany", "haymarket", "seven"]
    },
    {
      years: "2016 – 2018",
      firm: "Ergon NV",
      role: ["Structural Technician", "Technicien en structures", "Tecnico strutturista", "Bautechniker"],
      city: ["Lier, Belgium", "Lier, Belgique", "Lier, Belgio", "Lier, Belgien"],
      description: [
        "I modelled precast structures in Tekla and prepared production files for standardised prestressed concrete components.",
        "J’ai modélisé des structures préfabriquées dans Tekla et préparé les livrables numériques.",
        "Ho modellato strutture prefabbricate in Tekla e preparato le consegne digitali.",
        "Ich modellierte Fertigteilkonstruktionen in Tekla und erstellte digitale Planungsunterlagen."
      ],
      dates: "05/2016 – 03/2018",
      links: []
    },
    {
      years: "2011 – 2016",
      firm: ["Early architectural roles", "Premières expériences en architecture", "Prime esperienze in architettura", "Erste Tätigkeiten in der Architektur"],
      role: ["Architectural Assistant", "Assistant en architecture", "Assistente alla progettazione", "Architekturassistent"],
      city: ["Italy and the Netherlands", "Italie et Pays-Bas", "Italia e Paesi Bassi", "Italien und Niederlande"],
      description: [
        "At Nüssli Italia, Studioschaeffer and DMV Architecten, I worked on temporary structures, 3D models, CAD drawings and architectural details.",
        "Chez Nüssli Italia, Studioschaeffer et DMV Architecten, j’ai travaillé sur des structures temporaires, des maquettes 3D, des plans CAO et des détails architecturaux.",
        "Da Nüssli Italia, Studioschaeffer e DMV Architecten mi sono occupato di strutture temporanee, modelli 3D, disegni CAD e dettagli architettonici.",
        "Bei Nüssli Italia, Studioschaeffer und DMV Architecten arbeitete ich an temporären Bauten, 3D-Modellen, CAD-Plänen und Architekturdetails."
      ],
      dates: "2011 – 2016",
      links: []
    }
  ]
}

if (typeof module !== "undefined") module.exports = portfolio
