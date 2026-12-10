const projects=[
['sany','SANY Cloud City','Shenzhen, China','Design Systems Coordinator','Foster + Partners','2018 – 2019','SANY Cloud City (三一云都) brings research facilities, offices, shops and staff apartments together in Shenzhen’s Longhua district. The two-phase campus covers approximately 655,000 m². SANY handed over the first phase in June 2021.','I coordinated model exchanges across 12 towers. The London design team had 40 users working across 20+ Revit models.','Revit · BIM coordination'],
['marseille','Marseille Provence Airport','Marseille, France','BIM Coordinator','Foster + Partners','Detailed design','The Terminal 1 extension connects the existing halls with a shared check-in and departures space. A grid of skylights brings daylight into the centre of the terminal.','I set up and maintained the working files, supported the design team and managed model data exchanges during detailed design.','Model setup · Technical support · Data exchange'],
['tulip','The Tulip','London, United Kingdom','BIM Coordinator','Foster + Partners','Schematic design','The Tulip was a proposal for a public viewing tower in the City of London. The design team needed to turn complex Rhino geometry into a coordinated set of planning drawings.','I managed the workflow from Rhino to Revit, trained the team and led production of the drawing package for the planning application.','Rhino · Revit · Planning drawings'],
['haymarket','Haymarket Edinburgh','Edinburgh, United Kingdom','BIM Coordinator','Foster + Partners','Schematic design','For this mixed-use development, the team needed to compare floor areas across design options and share model updates with consultants.','I set up the Revit files, defined how the team would manage design options and maintained the view templates. I guided the team, coordinated exchanges with consultants and wrote a Dynamo script to calculate and compare floor areas across building masses.','Revit · Dynamo · Design options'],
['tower','China Resources Land','China','Design Systems Coordinator','Foster + Partners','2018 – 2019','The design team needed to keep model information consistent across multiple Revit files as the design evolved.','I coordinated model exchanges and wrote Python and Dynamo scripts to update Revit data across models. I also automated recurring steps in the production of technical documentation.','Python · Dynamo · Revit'],
['hospital','Kantonsspital Aarau','Aarau, Switzerland','BIM / Revit Specialist','Burckhardt+Partner AG','2019 – 2022','The hospital team needed consistent model parameters to extract quantities and review design information.','At Kantonsspital Aarau, I managed Revit parameters, checked model quality and prepared quantity takeoffs. I used Dynamo to transfer and check data and trained designers in the Revit workflows behind those checks.','Revit · Dynamo · Quantity takeoffs'],
['data','STACK GEN02 Data Centre','Geneva, Switzerland','BIM Coordinator','CSC Costruzioni SA · Webuild Group','2022','On a 20 MW data centre, designers, consultants and the construction team exchanged models as technical interfaces evolved.','I coordinated model exchanges for STACK GEN02, reviewed deliverables and managed revisions. I tracked interfaces between disciplines so the site team could follow changes through each submission.','Model exchange · Revision control'],
['hagnau','Hagnau Ost','Muttenz, Switzerland','VDC Quality Assurance','Burckhardt+Partner AG','2019 – 2020','The Hagnau Ost and West masterplan places new buildings and public spaces on either side of the road near the River Birs. My work focused on Hagnau Ost.','I supported the team with modelling and drawing production for submission, helped colleagues use Dynamo for specific tasks and assisted with model quality checks.','VDC · Modelling · Dynamo'],
['lab','Laboratory planning','Switzerland','BIM Specialist','Laborplaner Tonelli AG','2022 – 2024','Laboratory planners needed to keep Revit parameters and schedules consistent as project information changed.','I built Dynamo scripts to extract and update model parameters and schedules. I standardised the data and documented the steps so designers could run the same process on subsequent revisions.','Dynamo · Revit schedules']
]
const jobs=[
['2024 – 2025','Itten+Brechbühl SA','BIM Master','Lausanne, Switzerland','I translated information requirements into a BIM execution plan, structured COBie asset data and reviewed Revit submissions in the common data environment.'],
['2022 – 2024','Laborplaner Tonelli AG','BIM Specialist, Laboratory Planning','Gelterkinden, Switzerland',projects.find(p=>p[0]==='lab')[7]],
['2022','CSC Costruzioni SA','BIM Coordinator','Lugano, Switzerland',projects.find(p=>p[0]==='data')[7]],
['2019 – 2022','Burckhardt+Partner AG','BIM / Revit Specialist','Basel and Lausanne, Switzerland',projects.find(p=>p[0]==='hospital')[7]],
['2018 – 2019','Foster + Partners','Design Systems Coordinator','London, United Kingdom','I worked on SANY Cloud City in Shenzhen, China Resources Land, The Tulip in London, Haymarket in Edinburgh and Marseille Provence Airport. At SANY Cloud City, I coordinated model exchanges for 40 users working across 20+ Revit models and 12 towers.'],
['2016 – 2018','Ergon NV','Structural Technician','Lier, Belgium','I modelled precast structures in Tekla and prepared digital deliverables.'],
['2011 – 2016','Early architectural roles','Architectural Assistant','Italy and the Netherlands','At Nüssli Italia, Studioschaeffer and DMV Architecten, I worked on temporary structures, 3D models, CAD drawings and architectural details.']]
const $=s=>document.querySelector(s)
const grid=$('.projects'),modal=$('dialog')
const photos=[
['sanymain.jpg','Research campus','I coordinated 20+ Revit models for 40 users across all 12 towers of SANY Cloud City.','Aerial rendering of SANY Cloud City around a landscaped central courtyard','Campus masterplan · SANY','https://zsy.sany.com.cn/product_wisdom/','SANY project profile'],
['marseille-hall.webp','Aviation','I maintained the project files and coordinated data exchanges for the Terminal 1 extension.','Passengers in the sunlit central hall at Marseille Provence Airport','Terminal 1 · Central hall','references/marseille.webp','Foster + Partners project page (capture)'],
['tulip-interior.webp','Visitor attraction','I managed the Rhino to Revit workflow and led production of the planning drawings for the proposed tower.','Visitors looking out over London from the curved glass walkway','Viewing gallery · Rendering via designboom','https://worldarchitecture.org/architecture-news/egczg/foster--partners-reveals-updated-visuals-for-the-tulip-tower-in-london.html','Interior renderings · World Architecture Community'],
['haymarket-view.webp','Mixed use','I set up design options in Revit and wrote a Dynamo script to compare floor areas across building masses.','Street-level rendering of the glazed office buildings at Haymarket','Haymarket · Street perspective','https://www.haymarketedinburgh.com/','Visit Haymarket Edinburgh'],
['suhewan-skyline.webp','Offices','I used Dynamo and Python to update model data and automate recurring documentation tasks.','Suhewan tower with the river and Shanghai skyline at sunset','Suhewan, Shanghai · Skyline rendering','references/suhewan-shanghai.webp','China Resources Land Suhewan · Foster + Partners (page capture)'],
['aarau-park.webp','Healthcare','I managed model parameters and checked the data used for hospital quantity takeoffs.','Kantonsspital Aarau seen through the trees from the park','Dreiklang · Park view rendering','https://www.ksa.ch/de/kantonsspital-aarau/ueber-uns/die-bauprojekte/neubau-dreiklang','Kantonsspital Aarau · Project page'],
['gen02.jpg','Infrastructure','I coordinated model exchanges between designers, consultants and site teams on a 20 MW data centre.','Exterior of the Geneva GEN02 data centre','GEN02 · STACK Infrastructure','https://www.stackinfra.com/locations/emea/geneva/gen02/'],
['hagnau.jpg','Urban design','I helped the team prepare models and drawings for submission and supported Dynamo users on Hagnau Ost.','Illustration of the Hagnau towers across the River Birs','Riverside perspective · Work samples, p. 2','https://burckhardt.swiss/en/project/site-development-hagnau-east-and-west-muttenz/','Burckhardt project page']]
const galleries={
tulip:[['tulip-overlook.webp','View through the glass floor towards the illuminated streets of London','Observation deck · Rendering via designboom'],['tulip-skyline.webp','The proposed Tulip tower overlooking the Thames at dusk','London skyline · Rendering via designboom']],
tower:[['suhewan-facade.webp','Glazed corner of the office tower overlooking Shanghai at dusk','Suhewan, Shanghai · Façade detail'],['suhewan-park.webp','Tower elevation framed by trees from the park','Suhewan, Shanghai · View from the park'],['suhewan-entry.webp','Illuminated canopy and lobby at the office entrance','Suhewan, Shanghai · Entrance at dusk']],
sany:[['sany1.jpg','Entrance between the towers at SANY Cloud City','Entrance · Completed buildings'],['sany2.jpg','Street perspective of SANY Cloud City at sunset','Street perspective · Rendering']],
haymarket:[['haymarket.jpg','Schematic building model with a glazed corner entrance','Schematic model · Work samples, p. 3']],
marseille:[['marseille-roof.webp','Angled roof coffers and skylights','Terminal 1 · Skylight detail'],['marseille-checkin.webp','Terminal 1 check-in area','Terminal 1 · Check-in'],['marseille-model.jpg','Model section through the terminal roof','Design model · Work samples, p. 3']],
hospital:[['aarau-atrium.webp','Rendering of the reception area under the glazed atrium','Dreiklang · Reception atrium rendering'],['aarau.webp','Sunlight on the façade of the Dreiklang hospital building','Dreiklang · Kantonsspital Aarau']],
hagnau:[['hagnau-plan.webp','Site plan showing Birsplatz and Hagnauplatz in Muttenz','Hagnau Ost + West · Site plan']]
}
const resources={
sany:[['Phase 1 handover · SANY','https://zsy.sany.com.cn/product_service/40.html'],['Campus images · SANY Cloud City property listing','https://www.sanyiyundu.cn/'],['Façade photographs · Guangtian','https://www.sohu.com/a/539881299_121123923'],['Phase 2 planning notice · City of Shenzhen','https://www.sz.gov.cn/szzt2010/wgkzl/glgk/jgxxgk/gtzy/content/mpost_13032922.html'],['Phase 2 site plan (PDF)','https://www.sz.gov.cn/attachment/1/1759/1759273/13032922.pdf']],
tulip:[['Glass walkway · DesignMag','https://www.designmag.cz/architektura/92798-planovana-londynska-vyhlidkova-vez-the-tulip-s-tvarem-tulipanu-ukazuje-sve-interiery.html'],['The Tulip · ArchDaily','https://www.archdaily.com/950742/foster-plus-partners-shares-new-images-of-londons-tulip-tower'],['The Tulip · Foster + Partners (page capture)','references/tulip.webp']],

hagnau:[['Hagnau Ost + West · Burckhardt (page capture)','references/hagnau.webp']]
}
localize(projects,jobs,photos,galleries,resources)
if(isCV){
 const ranges=['08/2024 – 06/2025','12/2022 – 05/2024','06/2022 – 10/2022','08/2019 – 06/2022','03/2018 – 07/2019','05/2016 – 03/2018','2011 – 2016']
 const roles=jobs.map((row,i)=>[ranges[i],...row.slice(1)])
 roles.unshift(['2025 – '+t('present'),t('personal'),t('practice'),t('city'),t('recent')])
 $('#geneva').textContent=label('Geneva')
 $('#timeline').innerHTML=roles.map(([date,firm,role,city,description])=>`<section class="position"><div><h3>${firm}</h3><small>${date}</small></div><strong>${role}</strong> · ${city}<p>${description}</p></section>`).join('')
}else{
grid.innerHTML=photos.map(([file,category,summary,alt],i)=>{
let [,name,place,,,date]=projects[i]
return `<button class="card ${projects[i][0]}" onclick="showCase(${i})"><span class="art"><img src="img/${file}" alt="${alt}"></span><span class="desc"><small>${category} · ${place.split(',')[0]}</small><strong>${name}</strong><span class="teaser">${summary}</span><span class="meta"><span>${date}</span><span class="read">${t('view')}</span></span></span></button>`}).join('')
window.showCase=function(i){
let [id,name,place,role,firm,date,context,work,tools]=projects[i]
const pic=photos[i]
const slides=pic?[[pic[0],pic[3],pic[4]],...(galleries[id]||[])]:[]
const links=pic?[[pic[6]||t('source'),pic[5]],...(resources[id]||[])]:[]
$('article').innerHTML=`${pic?`<figure class="${id}"><a class="large" href="img/${pic[0]}" target="_blank" rel="noopener" aria-label="${t('full')}"><img src="img/${pic[0]}" alt="${pic[3]}"></a><figcaption aria-live="polite"></figcaption>${slides.length>1?`<div class="thumbs" role="group" aria-label="${t('images')}">${slides.map(([file,alt],j)=>`<button aria-label="${t('show')} ${j+1}: ${alt}"><img alt="" src="img/${file}"></button>`).join('')}</div>`:''}</figure>`:''}<small>${place}</small><h2 id="caseTitle">${name}</h2><strong>${role}</strong><p>${firm} · ${date}</p><p>${context}</p><h3>${t('contribution')}</h3><p>${work}</p><small>${tools}</small>${links.length?`<section class="references"><h3>${t('refs')}</h3>${links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener">${label}</a>`).join('')}</section>`:''}<button class="button" onclick="showCase(${(i+1)%projects.length})">${t('next')}</button>`
let current=0
const thumbs=modal.querySelectorAll('.thumbs button')
function select(n){
current=(n+slides.length)%slides.length
const [file,alt,caption]=slides[current]
$('.large').href='img/'+file
$('.large img').src='img/'+file
$('.large img').alt=alt
$('.large').classList.toggle('atrium',file==='aarau-atrium.webp')
$('figcaption').textContent=(slides.length>1?(current+1)+' / '+slides.length+' · ':'')+caption
thumbs.forEach((b,k)=>b.setAttribute('aria-pressed',k===current))
}
if(pic)select(0)
thumbs.forEach((b,k)=>b.onclick=()=>select(k))
modal.onkeydown=e=>{
if(slides.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){
e.preventDefault()
select(current+(e.key==='ArrowLeft'?-1:1))
if(e.target.closest('.thumbs'))thumbs[current].focus()
}}
if(!modal.open)modal.showModal()
modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal)modal.close()}
$('.jobs').innerHTML=jobs.map(([date,company,role,place,job])=>`<details><summary><small>${date}</small><div><h3>${company}</h3><span>${role}</span></div><b class="plus" aria-hidden="true">+</b></summary><div class="more"><small>${place}</small><p>${job}</p></div></details>`).join('')
for(let s of ['.controls','.views'])$(s).querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{
$(s).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
if(s==='.controls')$('.drawing').classList.toggle('assembled',!!i)
else grid.classList.toggle('list',!!i)
})

}
