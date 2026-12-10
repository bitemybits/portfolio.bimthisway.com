// Translations of the portfolio entries, in French, Italian and German.
const tr=rows=>rows.split('|')[locales.indexOf(lang)-1]
const labels={}
for(const line of `
China|Chine|Cina|China
London|Londres|Londra|London
United Kingdom|Royaume-Uni|Regno Unito|Vereinigtes Königreich
Edinburgh|Édimbourg|Edimburgo|Edinburgh
Switzerland|Suisse|Svizzera|Schweiz
France|France|Francia|Frankreich
Geneva|Genève|Ginevra|Genf
Basel and Lausanne|Bâle et Lausanne|Basilea e Losanna|Basel und Lausanne
Belgium|Belgique|Belgio|Belgien
Italy and the Netherlands|Italie et Pays-Bas|Italia e Paesi Bassi|Italien und Niederlande
Detailed design|Études de détail|Progetto esecutivo|Detailplanung
Schematic design|Avant-projet|Progetto preliminare|Vorprojekt
Research campus|Campus de recherche|Campus di ricerca|Forschungscampus
Aviation|Aéroport|Aeroporto|Flughafen
Visitor attraction|Belvédère|Belvedere|Aussichtsturm
Mixed use|Usage mixte|Uso misto|Mischnutzung
Offices|Bureaux|Uffici|Büros
Healthcare|Santé|Sanità|Gesundheitswesen
Infrastructure|Infrastructure|Infrastrutture|Infrastruktur
Urban design|Urbanisme|Urbanistica|Städtebau
Laboratory planning|Planification de laboratoires|Progettazione di laboratori|Laborplanung
BIM Coordinator|Coordinateur BIM|Coordinatore BIM|BIM-Koordinator
BIM Specialist|Spécialiste BIM|Specialista BIM|BIM-Spezialist
BIM Specialist, Laboratory Planning|Spécialiste BIM en planification de laboratoires|Specialista BIM per laboratori|BIM-Spezialist für Laborplanung
BIM / Revit Specialist|Spécialiste BIM et Revit|Specialista BIM e Revit|BIM- und Revit-Spezialist
VDC Quality Assurance|Assurance qualité VDC|Controllo qualità VDC|VDC-Qualitätssicherung
Structural Technician|Technicien en structures|Tecnico strutturista|Bautechniker
Early architectural roles|Premières expériences en architecture|Prime esperienze in architettura|Erste Tätigkeiten in der Architektur
Architectural Assistant|Assistant en architecture|Assistente alla progettazione|Architekturassistent
Revit · BIM coordination|Revit · Coordination BIM|Revit · Coordinamento BIM|Revit · BIM-Koordination
Model setup · Technical support · Data exchange|Configuration des maquettes · Assistance · Échanges de données|Impostazione dei modelli · Assistenza · Scambio dati|Modelleinrichtung · Support · Datenaustausch
Rhino · Revit · Planning drawings|Rhino · Revit · Plans d’autorisation|Rhino · Revit · Elaborati autorizzativi|Rhino · Revit · Baueingabe
Revit · Dynamo · Design options|Revit · Dynamo · Variantes|Revit · Dynamo · Varianti|Revit · Dynamo · Entwurfsoptionen
Revit · Dynamo · Quantity takeoffs|Revit · Dynamo · Métrés|Revit · Dynamo · Computi|Revit · Dynamo · Mengenermittlung
Model exchange · Revision control|Échanges de maquettes · Suivi des révisions|Scambio modelli · Gestione revisioni|Modellaustausch · Revisionsverwaltung
VDC · Modelling · Dynamo|VDC · Modélisation · Dynamo|VDC · Modellazione · Dynamo|VDC · Modellierung · Dynamo
Dynamo · Revit schedules|Dynamo · Nomenclatures Revit|Dynamo · Abachi Revit|Dynamo · Revit-Bauteillisten
`.trim().split('\n')){
 const [key,...values]=line.split('|')
 labels[key]=tr(values.join('|'))
}
const label=value=>labels[value]||value
const place=value=>value.split(', ').map(label).join(', ')
const cases={
sany:[
'À Shenzhen, ce campus de 655 000 m² réunit laboratoires de recherche, bureaux, commerces et logements. La première phase a été livrée en juin 2021.|Il campus di Shenzhen, di circa 655.000 m², comprende centri di ricerca, uffici, negozi e alloggi. La prima fase è stata consegnata a giugno 2021.|Der rund 655.000 m² grosse Campus in Shenzhen vereint Forschung, Büros, Läden und Wohnungen. Die erste Etappe wurde im Juni 2021 übergeben.',
'J’ai coordonné les échanges de maquettes des 12 tours pour les 40 utilisateurs de l’équipe de Londres, qui travaillaient sur plus de 20 maquettes Revit.|Ho coordinato lo scambio di oltre 20 modelli Revit per le 12 torri, con 40 utenti del gruppo di Londra.|Ich koordinierte den Austausch von über 20 Revit-Modellen für die 12 Türme und 40 Nutzer im Londoner Team.',
'J’ai coordonné plus de 20 maquettes Revit pour 40 utilisateurs sur les 12 tours du campus.|Ho coordinato oltre 20 modelli Revit per 40 utenti sulle 12 torri del campus.|Ich koordinierte über 20 Revit-Modelle für 40 Nutzer und 12 Türme.'],
marseille:[
'Une nouvelle halle relie les espaces existants du terminal 1. Des puits de lumière éclairent les zones d’enregistrement et de départ.|Una nuova hall collega gli spazi esistenti del Terminal 1. I lucernari illuminano le aree di accettazione e partenza.|Eine neue Halle verbindet die bestehenden Bereiche von Terminal 1. Oberlichter bringen Tageslicht in die Check-in- und Abflugbereiche.',
'J’ai configuré et tenu à jour les fichiers de travail, assisté les concepteurs et géré les échanges de données pendant les études de détail.|Ho impostato e mantenuto i file di lavoro, assistito i progettisti e gestito lo scambio di dati durante la progettazione esecutiva.|Ich richtete die Arbeitsdateien ein, hielt sie aktuell, unterstützte das Planungsteam und koordinierte den Datenaustausch in der Detailplanung.',
'J’ai géré les fichiers et coordonné les échanges de données pour l’extension du terminal 1.|Ho gestito i file e coordinato lo scambio di dati per l’ampliamento del Terminal 1.|Ich betreute die Projektdateien und koordinierte den Datenaustausch für die Erweiterung von Terminal 1.'],
tulip:[
'Pour ce projet de tour panoramique à Londres, l’équipe devait convertir des géométries complexes issues de Rhino en plans pour la demande d’autorisation.|Per questa proposta di torre panoramica a Londra, il gruppo doveva tradurre le geometrie complesse di Rhino in elaborati per la richiesta di autorizzazione.|Für diesen geplanten Aussichtsturm in London musste das Team komplexe Rhino-Geometrien in abgestimmte Baugesuchspläne überführen.',
'J’ai piloté le transfert de Rhino vers Revit, formé l’équipe et dirigé la production des plans du dossier d’autorisation.|Ho gestito il passaggio da Rhino a Revit, formato il gruppo e diretto la produzione degli elaborati per la pratica edilizia.|Ich leitete die Übertragung von Rhino nach Revit, schulte das Team und verantwortete die Pläne für das Baugesuch.',
'J’ai piloté le passage de Rhino à Revit et la production des plans d’autorisation.|Ho gestito il passaggio da Rhino a Revit e la produzione degli elaborati per la pratica edilizia.|Ich leitete die Übertragung von Rhino nach Revit und die Erstellung der Baugesuchspläne.'],
haymarket:[
'Les concepteurs devaient comparer les surfaces des variantes et partager les maquettes avec les mandataires.|I progettisti dovevano confrontare le superfici delle varianti e condividere i modelli con i consulenti.|Das Team musste die Geschossflächen verschiedener Varianten vergleichen und die Modelle mit Fachplanern austauschen.',
'J’ai configuré les fichiers Revit, structuré les variantes et géré les gabarits de vue. J’ai coordonné les échanges avec les mandataires et écrit un script Dynamo pour comparer les surfaces de plancher.|Ho configurato i file Revit, organizzato le varianti e gestito i modelli di vista. Ho coordinato gli scambi con i consulenti e scritto uno script Dynamo per confrontare le superfici di piano.|Ich richtete Revit-Dateien und Entwurfsoptionen ein, pflegte Ansichtsvorlagen und koordinierte den Austausch mit Fachplanern. Mit einem Dynamo-Skript verglich ich die Geschossflächen.',
'J’ai organisé les variantes dans Revit et automatisé la comparaison des surfaces avec Dynamo.|Ho impostato le varianti in Revit e automatizzato il confronto delle superfici con Dynamo.|Ich richtete Entwurfsoptionen in Revit ein und automatisierte den Flächenvergleich mit Dynamo.'],
tower:[
'Les données de plusieurs fichiers Revit devaient rester cohérentes au fil des modifications.|Con l’evoluzione del progetto, i dati dovevano restare coerenti tra diversi file Revit.|Bei Planungsänderungen mussten die Daten in mehreren Revit-Dateien konsistent bleiben.',
'J’ai coordonné les échanges de maquettes et écrit des scripts Python et Dynamo pour actualiser les données et automatiser la documentation technique.|Ho coordinato lo scambio dei modelli e scritto script Python e Dynamo per aggiornare i dati e automatizzare la documentazione tecnica.|Ich koordinierte den Modellaustausch und schrieb Python- und Dynamo-Skripte für Datenaktualisierungen und die technische Dokumentation.',
'J’ai automatisé les mises à jour des données et la documentation avec Dynamo et Python.|Ho automatizzato gli aggiornamenti dei dati e la documentazione con Dynamo e Python.|Mit Dynamo und Python automatisierte ich Datenaktualisierungen und die Dokumentation.'],
hospital:[
'L’équipe de l’hôpital avait besoin de paramètres cohérents pour les métrés et la vérification des données.|Per i computi e le verifiche del progetto ospedaliero servivano parametri coerenti.|Das Spitalprojekt erforderte einheitliche Parameter für die Mengenermittlung und die Prüfung der Planungsdaten.',
'J’ai géré les paramètres Revit, contrôlé les maquettes et préparé les métrés. J’ai utilisé Dynamo pour transférer et vérifier les données et formé les concepteurs.|Ho gestito i parametri Revit, controllato i modelli e preparato i computi. Ho usato Dynamo per trasferire e verificare i dati e formato i progettisti.|Ich verwaltete Revit-Parameter, prüfte Modelle und ermittelte Mengen. Mit Dynamo übertrug und prüfte ich Daten und schulte das Planungsteam.',
'J’ai géré les paramètres et vérifié les données nécessaires aux métrés de l’hôpital.|Ho gestito i parametri e verificato i dati per i computi dell’ospedale.|Ich verwaltete Modellparameter und prüfte die Daten für die Mengenermittlung des Spitals.'],
data:[
'Pour ce centre de données de 20 MW, les concepteurs, les mandataires et le chantier échangeaient des maquettes à chaque évolution des interfaces techniques.|In questo data center da 20 MW, progettisti, consulenti e cantiere si scambiavano modelli a ogni modifica delle interfacce tecniche.|Bei diesem 20-MW-Rechenzentrum tauschten Planungsteam und Baustelle bei Änderungen der technischen Schnittstellen Modelle aus.',
'J’ai coordonné les échanges, contrôlé les livrables et géré les révisions. J’ai suivi les interfaces entre disciplines pour que le chantier puisse retracer les modifications.|Ho coordinato gli scambi, verificato le consegne e gestito le revisioni. Ho seguito le interfacce tra discipline per rendere tracciabili le modifiche in cantiere.|Ich koordinierte den Austausch, prüfte Lieferungen und verwaltete Revisionen. Ich verfolgte die Schnittstellen zwischen den Gewerken, damit die Baustelle Änderungen nachvollziehen konnte.',
'J’ai coordonné les échanges de maquettes entre concepteurs et chantier pour un centre de données de 20 MW.|Ho coordinato lo scambio dei modelli tra progettisti, consulenti e cantiere per un data center da 20 MW.|Ich koordinierte den Modellaustausch zwischen Planung und Baustelle für ein 20-MW-Rechenzentrum.'],
hagnau:[
'Le plan directeur de Hagnau Ost et West prévoit de nouveaux bâtiments et espaces publics près de la Birse. J’ai travaillé sur le secteur est.|Il piano di Hagnau Ost e West prevede nuovi edifici e spazi pubblici vicino al fiume Birs. Ho lavorato sul settore est.|Der Masterplan Hagnau Ost und West sieht neue Gebäude und Freiräume an der Birs vor. Mein Schwerpunkt war Hagnau Ost.',
'J’ai aidé l’équipe à modéliser, à préparer les plans et à contrôler les maquettes avant la remise. J’ai accompagné les utilisateurs de Dynamo.|Ho supportato il gruppo nella modellazione, nella preparazione degli elaborati e nei controlli prima della consegna. Ho affiancato gli utenti di Dynamo.|Ich unterstützte das Team bei Modellierung, Planerstellung und Qualitätskontrolle vor der Abgabe und half bei der Anwendung von Dynamo.',
'J’ai préparé les maquettes et les plans avec l’équipe et accompagné les utilisateurs de Dynamo.|Ho contribuito alla preparazione dei modelli e dei disegni e assistito gli utenti di Dynamo.|Ich unterstützte das Team bei der Modell- und Planabgabe sowie beim Einsatz von Dynamo.'],
lab:[
'Les paramètres et nomenclatures Revit devaient rester cohérents à chaque modification des laboratoires.|I parametri e gli abachi di Revit dovevano restare coerenti a ogni modifica dei laboratori.|Revit-Parameter und Bauteillisten mussten bei Änderungen der Laborplanung konsistent bleiben.',
'J’ai écrit des scripts Dynamo pour extraire et actualiser les paramètres et les nomenclatures Revit. J’ai standardisé les données et documenté la procédure.|Ho scritto script Dynamo per estrarre e aggiornare parametri e abachi di Revit. Ho standardizzato i dati e documentato la procedura.|Ich entwickelte Dynamo-Skripte zum Auslesen und Aktualisieren von Revit-Parametern und Bauteillisten. Ich vereinheitlichte die Daten und dokumentierte den Ablauf.']
}
const captions={
sany:['Plan d’ensemble · SANY|Planimetria generale · SANY|Gesamtplan · SANY','Entrée du campus|Ingresso del campus|Eingang zum Campus','Vue depuis la rue · Image de synthèse|Vista dalla strada · Rendering|Strassenansicht · Visualisierung'],
marseille:['Terminal 1 · Hall central|Terminal 1 · Sala centrale|Terminal 1 · Zentrale Halle','Détail des puits de lumière|Dettaglio dei lucernari|Detail der Oberlichter','Zone d’enregistrement|Area check-in|Check-in-Bereich','Coupe de la maquette · p. 3|Sezione del modello · p. 3|Modellschnitt · S. 3'],
tulip:['Galerie panoramique · designboom|Galleria panoramica · designboom|Aussichtsgalerie · designboom','Plateforme vitrée · designboom|Piattaforma vetrata · designboom|Glasplattform · designboom','Vue sur Londres · designboom|Vista su Londra · designboom|Blick über London · designboom'],
haymarket:['Vue depuis la rue|Vista dalla strada|Strassenansicht','Maquette d’avant-projet · p. 3|Modello preliminare · p. 3|Vorprojektmodell · S. 3'],
tower:['Suhewan · Vue sur Shanghai|Suhewan · Vista su Shanghai|Suhewan · Blick über Shanghai','Détail de façade|Dettaglio di facciata|Fassadendetail','Vue depuis le parc|Vista dal parco|Blick vom Park','Entrée au crépuscule|Ingresso al tramonto|Eingang bei Dämmerung'],
hospital:['Dreiklang · Vue depuis le parc|Dreiklang · Vista dal parco|Dreiklang · Blick vom Park','Atrium d’accueil|Atrio della reception|Empfangsatrium','Dreiklang · Hôpital cantonal|Dreiklang · Ospedale cantonale|Dreiklang · Kantonsspital'],
data:['Centre de données · STACK Infrastructure|Data center · STACK Infrastructure|Rechenzentrum · STACK Infrastructure'],
hagnau:['Vue depuis la Birse · p. 2|Vista dal Birs · p. 2|Blick von der Birs · S. 2','Hagnau Ost + West · Plan de situation|Hagnau Ost + West · Planimetria|Hagnau Ost + West · Situationsplan']
}
const refLabels={
sany:['Projet SANY|Progetto SANY|Projekt SANY','Livraison de la phase 1|Consegna della fase 1|Übergabe der ersten Etappe','Images du campus|Immagini del campus|Campusbilder','Photos des façades · Guangtian|Foto delle facciate · Guangtian|Fassadenfotos · Guangtian','Phase 2 · Ville de Shenzhen|Fase 2 · Città di Shenzhen|Etappe 2 · Stadt Shenzhen','Plan de la phase 2 (PDF)|Planimetria della fase 2 (PDF)|Situationsplan Etappe 2 (PDF)'],
marseille:['Foster + Partners · Capture|Foster + Partners · Schermata|Foster + Partners · Bildschirmfoto'],
tulip:['Vues intérieures · World Architecture Community|Interni · World Architecture Community|Innenansichten · World Architecture Community','Passerelle vitrée · DesignMag|Passerella in vetro · DesignMag|Glassteg · DesignMag','The Tulip · ArchDaily|The Tulip · ArchDaily|The Tulip · ArchDaily','Foster + Partners · Capture|Foster + Partners · Schermata|Foster + Partners · Bildschirmfoto'],
haymarket:['Projet Haymarket Edinburgh|Progetto Haymarket Edinburgh|Projekt Haymarket Edinburgh'],
tower:['Suhewan · Foster + Partners · Capture|Suhewan · Foster + Partners · Schermata|Suhewan · Foster + Partners · Bildschirmfoto'],
hospital:['Projet · Kantonsspital Aarau|Progetto · Kantonsspital Aarau|Projekt · Kantonsspital Aarau'],
data:['Projet · STACK Infrastructure|Progetto · STACK Infrastructure|Projekt · STACK Infrastructure'],
hagnau:['Projet · Burckhardt|Progetto · Burckhardt|Projekt · Burckhardt','Hagnau Ost + West · Capture|Hagnau Ost + West · Schermata|Hagnau Ost + West · Bildschirmfoto']
}
function localize(projects,jobs,photos,galleries,resources){
 if(lang==='en')return
 projects.forEach((p,i)=>{
  const id=p[0], [context,work,summary]=cases[id].map(tr)
  p[1]=label(p[1]);p[2]=place(p[2]);p[3]=label(p[3]);p[5]=label(p[5]);p[6]=context;p[7]=work;p[8]=label(p[8])
  const photo=photos[i]
  if(!photo)return
  photo[1]=label(photo[1]);photo[2]=summary;photo[4]=tr(captions[id][0]);photo[3]=p[1]+' · '+photo[4];photo[6]=tr(refLabels[id][0])
  galleries[id]?.forEach((item,k)=>{item[2]=tr(captions[id][k+1]);item[1]=p[1]+' · '+item[2]})
  resources[id]?.forEach((item,k)=>item[0]=tr(refLabels[id][k+1]))
 })
 const task=id=>projects.find(p=>p[0]===id)[7]
 const tasks=[
 tr('J’ai traduit les exigences d’information en plan d’exécution BIM, structuré les données COBie et contrôlé les maquettes Revit dans l’environnement commun de données.|Ho tradotto i requisiti informativi nel piano di gestione BIM, strutturato i dati COBie e verificato i modelli Revit nell’ambiente di condivisione dati.|Ich überführte die Informationsanforderungen in einen BIM-Abwicklungsplan, strukturierte COBie-Daten und prüfte Revit-Modelle in der gemeinsamen Datenumgebung.'),
 task('lab'),task('data'),task('hospital'),
 tr('Pour SANY Cloud City, j’ai coordonné plus de 20 maquettes Revit sur 12 tours pour 40 utilisateurs. J’ai aussi travaillé sur China Resources Land, The Tulip, Haymarket et l’aéroport Marseille Provence.|Per SANY Cloud City ho coordinato oltre 20 modelli Revit su 12 torri per 40 utenti. Ho lavorato anche a China Resources Land, The Tulip, Haymarket e all’aeroporto di Marsiglia Provenza.|Für SANY Cloud City koordinierte ich über 20 Revit-Modelle für 12 Türme und 40 Nutzer. Weitere Projekte waren China Resources Land, The Tulip, Haymarket und der Flughafen Marseille Provence.'),
 tr('J’ai modélisé des structures préfabriquées dans Tekla et préparé les livrables numériques.|Ho modellato strutture prefabbricate in Tekla e preparato le consegne digitali.|Ich modellierte Fertigteilkonstruktionen in Tekla und erstellte digitale Planungsunterlagen.'),
 tr('Chez Nüssli Italia, Studioschaeffer et DMV Architecten, j’ai travaillé sur des structures temporaires, des maquettes 3D, des plans CAO et des détails architecturaux.|Da Nüssli Italia, Studioschaeffer e DMV Architecten mi sono occupato di strutture temporanee, modelli 3D, disegni CAD e dettagli architettonici.|Bei Nüssli Italia, Studioschaeffer und DMV Architecten arbeitete ich an temporären Bauten, 3D-Modellen, CAD-Plänen und Architekturdetails.')]
 jobs.forEach((job,i)=>{job[1]=label(job[1]);job[2]=label(job[2]);job[3]=place(job[3]);job[4]=tasks[i]})
}
