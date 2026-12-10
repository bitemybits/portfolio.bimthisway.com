// Each row contains a key followed by English, French, Italian and German.
const locales=['en','fr','it','de']
const currentURL=new URL(location.href)
let lang=currentURL.searchParams.get('lang')
if(!locales.includes(lang)){
  try{lang=localStorage.getItem('bim-lang')}catch{}
}
if(!locales.includes(lang))lang='en'
document.documentElement.lang=lang
const words={}
function translations(table){
  for(const line of table.trim().split('\n')){
    const [key,...values]=line.split('|')
    if(values.length!==4)throw Error('Incomplete translation: '+key)
    words[key]=values[locales.indexOf(lang)]
  }
}
translations(`
language|Language|Langue|Lingua|Sprache
dark|Dark mode|Mode sombre|Tema scuro|Dunkelmodus
city|Morges, Switzerland|Morges, Suisse|Morges, Svizzera|Morges, Schweiz
work|Work|Projets|Progetti|Projekte
exp|Experience|Expérience|Esperienza|Erfahrung
about|About|Profil|Profilo|Profil
contact|Contact|Contact|Contatti|Kontakt
cv|CV|CV|CV|Lebenslauf
cvTitle|Curriculum vitae|Curriculum vitæ|Curriculum vitae|Lebenslauf
viewCV|View CV|Voir le CV|Vedi CV|Zum Lebenslauf
print|Print / Save PDF|Imprimer / Enregistrer en PDF|Stampa / Salva PDF|Drucken / Als PDF speichern
role|Architect & BIM Specialist|Architecte et spécialiste BIM|Architetto e specialista BIM|Architekt und BIM-Spezialist
intro|I help design teams coordinate complex buildings, automate Revit workflows and deliver reliable model data.|J’aide les équipes de conception à coordonner des projets complexes, à automatiser leurs tâches dans Revit et à livrer des données fiables.|Aiuto i gruppi di progettazione a coordinare edifici complessi, automatizzare i processi in Revit e consegnare modelli con dati affidabili.|Ich unterstütze Planungsteams bei der Koordination komplexer Bauprojekte, automatisiere Abläufe in Revit und prüfe die Qualität der Modelldaten.
selected|Selected work|Projets choisis|Progetti selezionati|Ausgewählte Projekte
layout|Project layout|Affichage des projets|Visualizzazione dei progetti|Projektansicht
grid|Grid view|Grille|Griglia|Raster
list|List view|Liste|Elenco|Liste
view|View project|Voir le projet|Vedi progetto|Zum Projekt
next|Next project|Projet suivant|Progetto successivo|Nächstes Projekt
contribution|My contribution|Ma contribution|Il mio contributo|Mein Beitrag
refs|Project references|Sources du projet|Riferimenti del progetto|Projektquellen
close|Close project|Fermer le projet|Chiudi progetto|Projekt schliessen
full|Open full-size image in new tab|Ouvrir l’image en grand dans un nouvel onglet|Apri l’immagine originale in una nuova scheda|Bild in voller Grösse in neuem Tab öffnen
images|Project images|Images du projet|Immagini del progetto|Projektbilder
show|Show image|Afficher l’image|Mostra immagine|Bild anzeigen
source|Image source|Source de l’image|Fonte dell’immagine|Bildquelle
model|Model view|Vue de la maquette|Vista del modello|Modellansicht
drawing|Axonometric drawing of a glazed building|Axonométrie d’un bâtiment vitré|Assonometria di un edificio vetrato|Axonometrie eines verglasten Gebäudes
explode|Exploded|Éclaté|Esploso|Zerlegt
assemble|Assembled|Assemblé|Assemblato|Montiert
automation|Automation · Laboratory planning|Automatisation · Laboratoires|Automazione · Laboratori|Automatisierung · Laborplanung
sync|Keeping lab schedules in sync|Mise à jour des nomenclatures de laboratoire|Abachi di laboratorio sempre aggiornati|Aktuelle Bauteillisten für die Laborplanung
labIntro|At Laborplaner Tonelli, I used Dynamo to update Revit parameters and schedules as laboratory designs changed.|Chez Laborplaner Tonelli, j’ai utilisé Dynamo pour actualiser les paramètres et les nomenclatures Revit à chaque modification du projet.|Da Laborplaner Tonelli ho usato Dynamo per aggiornare parametri e abachi di Revit a ogni modifica del progetto.|Bei Laborplaner Tonelli aktualisierte ich mit Dynamo die Revit-Parameter und Bauteillisten bei Änderungen der Laborplanung.
workflow|View workflow|Voir la méthode|Vedi il metodo|Zum Ablauf
illustration|Interactive illustration · Conceptual building model|Illustration interactive · Maquette conceptuelle|Illustrazione interattiva · Modello concettuale|Interaktive Darstellung · Konzeptmodell
bio|About me|À propos de moi|Chi sono|Über mich
bio1|I trained as an architect at Politecnico di Torino. My first projects took me from architectural detailing in Italy and the Netherlands to precast structures in Belgium.|J’ai étudié l’architecture au Politecnico di Torino. J’ai d’abord travaillé sur des détails architecturaux en Italie et aux Pays-Bas, puis sur des structures préfabriquées en Belgique.|Mi sono formato come architetto al Politecnico di Torino. Ho iniziato con il disegno di dettagli architettonici in Italia e nei Paesi Bassi, per poi passare alle strutture prefabbricate in Belgio.|Ich habe am Politecnico di Torino Architektur studiert. Nach der Detailplanung in Italien und den Niederlanden arbeitete ich in Belgien an Fertigteilkonstruktionen.
bio2|At Foster + Partners in London, I wrote scripts to handle changes across multiple Revit models. In Switzerland, I’ve worked with designers and engineers to define what goes into a model, check what comes out, and make both tasks easier to repeat.|Chez Foster + Partners à Londres, j’ai écrit des scripts pour modifier plusieurs maquettes Revit à la fois. En Suisse, j’ai travaillé avec des architectes et des ingénieurs pour définir les données à renseigner, contrôler les livrables et automatiser les tâches récurrentes.|Da Foster + Partners a Londra ho scritto script per applicare modifiche a più modelli Revit. In Svizzera ho collaborato con architetti e ingegneri per definire i dati da inserire, verificare le consegne e automatizzare le attività ricorrenti.|Bei Foster + Partners in London schrieb ich Skripte, um Änderungen über mehrere Revit-Modelle hinweg umzusetzen. In der Schweiz definierte ich mit Architektur- und Ingenieurteams die benötigten Daten, prüfte Lieferungen und automatisierte wiederkehrende Aufgaben.
education|Education|Formation|Formazione|Ausbildung
degree|Master’s in Architecture (LM-4)|Master en architecture (LM-4)|Laurea magistrale in Architettura (LM-4)|Master in Architektur (LM-4)
tools|Tools|Logiciels et outils|Strumenti|Software und Werkzeuge
languages|Languages|Langues|Lingue|Sprachen
spoken|Italian, English, French, German|Italien, anglais, français, allemand|Italiano, inglese, francese, tedesco|Italienisch, Englisch, Französisch, Deutsch
touch|Get in touch|Me contacter|Contattami|Kontakt aufnehmen
top|Back to top|Haut de page|Torna in alto|Nach oben
cert|Certifications|Certifications|Certificazioni|Zertifikate
focus|Selected achievements|Réalisations|Risultati|Projekterfahrung
profile|I work at the intersection of architectural design and model data. I coordinate multidisciplinary teams, automate quality checks in Revit and prepare asset information for handover.|Je relie la conception architecturale à la gestion des données BIM. Je coordonne les équipes pluridisciplinaires, automatise les contrôles dans Revit et prépare les données pour l’exploitation des bâtiments.|Mi occupo di progettazione architettonica e gestione dei dati BIM. Coordino gruppi multidisciplinari, automatizzo i controlli in Revit e preparo i dati per la gestione degli edifici.|Ich verbinde Architekturplanung mit BIM-Datenmanagement. Ich koordiniere interdisziplinäre Teams, automatisiere Prüfungen in Revit und bereite Anlagendaten für den Betrieb vor.
skill|Model coordination, quality assurance and asset data|Coordination BIM, contrôle qualité et données d’exploitation|Coordinamento BIM, controllo qualità e dati per la gestione|Modellkoordination, Qualitätssicherung und Anlagendaten
metric|12 towers · 20+ Revit models · 40 users|12 tours · 20+ maquettes Revit · 40 utilisateurs|12 torri · 20+ modelli Revit · 40 utenti|12 Türme · 20+ Revit-Modelle · 40 Nutzer
present|Present|Aujourd’hui|Oggi|Heute
personal|Independent projects|Projets personnels|Progetti personali|Eigene Projekte
practice|BIM automation and IT|Automatisation BIM et informatique|Automazione BIM e informatica|BIM-Automatisierung und IT
recent|I wrote a script to assign room names and numbers to objects for scheduling. I also manage Linux services on Proxmox and monitor them with Grafana.|J’ai écrit un script qui attribue aux objets le nom et le numéro de leur pièce pour les nomenclatures. Je gère aussi des services Linux sur Proxmox et les supervise avec Grafana.|Ho scritto uno script che assegna agli oggetti il nome e il numero del locale per gli abachi. Gestisco anche servizi Linux su Proxmox e li monitoro con Grafana.|Ich schrieb ein Skript, das Objekten für Bauteillisten den Raumnamen und die Raumnummer zuweist. Ich betreibe zudem Linux-Dienste auf Proxmox und überwache sie mit Grafana.
`)
const t=key=>words[key]||key
const languagePicker=document.querySelector('#language')
languagePicker.value=lang
languagePicker.onchange=()=>{
  currentURL.searchParams.set('lang',languagePicker.value)
  location.assign(currentURL.href)
}
try{localStorage.setItem('bim-lang',lang)}catch{}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
document.querySelectorAll('[data-text]').forEach(el=>el.textContent=t(el.dataset.text))
document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)))
document.querySelectorAll('[data-page]').forEach(a=>{
  const url=new URL(a.href)
  url.searchParams.set('lang',lang)
  a.href=url.href
})
const isCV=document.body.classList.contains('cv')
document.title='Pierluigi Ciullo — '+(isCV?t('cvTitle')+' · ':'')+t('role')
document.querySelector('meta[name=description]').content=t(isCV?'profile':'intro')
const themeSwitch=document.querySelector('#theme')
function paint(){themeSwitch.setAttribute('aria-checked',document.documentElement.dataset.theme==='dark')}
paint()
themeSwitch.onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;paint();try{localStorage.setItem('bim-theme',next)}catch{}}
