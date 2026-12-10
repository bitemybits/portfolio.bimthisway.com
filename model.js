function draw(type){
let out='',seed=17
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const p=([x,y,z=0])=>[(321+.89*x-.82*y).toFixed(1),(361+.37*x+.46*y-z).toFixed(1)].join(',')
const ink='#35465f',blue='#bad400',white='#fcfdff'
function path(a,f='none',s=ink,w=.78,extra=''){out+='<path d="M'+a.map(p).join('L')+(f=='none'?'':'Z')+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+extra+'/>'}
const line=(a,b,s,w,ext)=>path([a,b],'none',s,w,ext)
const plane=(x,y,z,w,d,c,s,l)=>path([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],c,s,l)
function box(x,y,z,w,d,h,c=white,a='#e1e8f1',b='#afbdd1',s=ink,l=.78){
path([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],a,s,l)
path([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],b,s,l)
plane(x,y,z+h,w,d,c,s,l)}
function post(x,y,z,h){box(x,y,z,4,4,h,white,'#fff','#a9b6c9',ink,.65)}
function glass(x,y,z,w,d,h,n,m){
for(let i=0;i<n;i++){
let u=x+w*i/n,v=u+w/n
path([[u,y+d,z],[v,y+d,z],[v,y+d,z+h],[u,y+d,z+h]],i%5===1?'#a7bedb55':'#d3e2f355',ink,.66)
line([u+2,y+d,z],[u+2,y+d,z+h],ink,.52)}
for(let i=0;i<m;i++){
let u=y+d*i/m,v=u+d/m
path([[x+w,u,z],[x+w,v,z],[x+w,v,z+h],[x+w,u,z+h]],i%4===1?'#7899cb66':'#91add055',ink,.65)
line([x+w,u+2,z],[x+w,u+2,z+h],ink,.5)}
for(let j of [4,h-8])path([[x,y+d,z+j],[x+w,y+d,z+j],[x+w,y,z+j]],'none',ink,.55)}
function tree(x,y,h){
let [u,v]=p([x,y]).split(',').map(Number)
out+='<g transform="translate('+u+' '+v+')" stroke="#73849b" stroke-width=".65"><path d="M0 0V-'+h*.8+' M-8 -'+h*.58+'L0 -'+h*.32+'L10 -'+h*.64+'" fill="none"/>'
for(let i=0;i<195;i++){let a=rand()*6.28,r=Math.sqrt(rand());out+='<circle cx="'+(Math.cos(a)*r*h*.24).toFixed(1)+'" cy="'+((Math.sin(a)*r*.34-.69)*h).toFixed(1)+'" r="'+(.3+rand()*.8).toFixed(1)+'" stroke="none" fill="#465972" opacity=".72"/>'}
out+='</g>'}
function group(k){out+='<g class="layer" style="--shift:'+k+'px">'}
function end(){out+='</g>'}
function guide(a,b){line(a,b,'#75879f',.75,'stroke-dasharray="5 5"')}
if(type==='hero'){
for(let x of [-36,0,105,210,315,420,460])line([x,-103],[x,366],'#bac4d0',.68)
for(let y of [-32,0,84,168,252,292])line([-94,y],[510,y],'#bac4d0',.68)
plane(2,-12,0,459,268,'#d9e0ea99','none')
for(let x of [0,420])for(let y of [0,252])guide([x,y,-23],[x,y,356])
tree(-34,123,74);tree(290,-68,62);tree(460,0,74)
box(-18,-16,0,456,284,5)
for(let x=0;x<431;x+=21)line([x,-16,5],[x,268,5],'#bac6d6',.48)
for(let y=0;y<268;y+=21)line([-18,y,5],[438,y,5],'#bac6d6',.48)
for(let i=0;i<5;i++)box(141,268+i*4,0,126,4,5-i)
box(50,40,5,310,156,39,white,'#b8c7d9','#7790b0')
glass(50,40,5,310,156,39,24,12)
for(let x=0;x<=410;x+=51)post(x+4,240,5,40)
for(let y=4;y<239;y+=48)post(410,y,5,40)
function level(i){
let z=[44,87,179][i]
group(i===2?26:0)
box(0,0,z,420,252,5)
for(let y of [12,90,172,235])for(let x=6;x<420;x+=50)post(x,y,z+5,38)
box(68,37,z+5,120,96,38,white,'#cad6e7','#8f9eb6')
box(233,68,z+5,80,97,38,'#daf340',blue,'#789203')
for(let x of [34,185,331])box(x,180,z+5,46,17,12)
glass(2,2,z+5,416,248,38,32,19)
end()}
level(0);level(1)
group(0)
box(0,0,130,420,252,6)
for(let x=0;x<=420;x+=21)line([x,0,136],[x,252,136],'#93a5bf',.5)
for(let y=0;y<=252;y+=21)line([0,y,136],[420,y,136],'#93a5bf',.5)
box(218,62,136,84,102,42,'#daf340',blue,'#698001')
for(let y of [4,244])for(let x=6;x<420;x+=50)post(x,y,136,36)
end()
group(10)
box(-2,-2,173,424,256,6,'#def445',blue,'#6c8000',blue)
for(let y of [2,245])for(let x=0;x<=420;x+=21)box(x,y,136,3,4,37,'#c6d6ff',blue,'#4a5605',blue,.5)
for(let y=4;y<245;y+=21)box(416,y,136,4,3,37,white,blue,'#4a5605',blue,.5)
for(let y of [2,245])for(let x=0;x<420;x+=42)path([[x,y,136],[x+21,y,173],[x+42,y,136]],'none',blue,2)
end()
level(2)
group(26)
box(0,0,222,420,252,5)
for(let x=0;x<=420;x+=21)line([x,0,227],[x,252,227],'#91a0b2',.54)
for(let y=0;y<=252;y+=42)line([0,y,227],[420,y,227],'#91a0b2',.54)
box(218,62,227,84,102,29,'#daf340',blue,'#799106')
for(let y of [6,127,240])for(let x=6;x<420;x+=50)post(x,y,227,31)
for(let y of [6,127,240])box(6,y,257,407,4,4)
end()
group(57)
box(-5,-5,318,430,262,7)
for(let x=0;x<=420;x+=10)line([x,0,325],[x,252,325],'#a8b6c8',.58)
for(let y of [0,63,126,189,252])line([0,y,325],[420,y,325],ink,.5)
for(let x of [45,238]){
box(x,60,325,133,113,6)
plane(x+4,64,331,125,105,'#dbe6f6')
for(let i=1;i<10;i++)line([x+4+i*12.5,64,331],[x+4+i*12.5,169,331],ink,.8)
for(let i=1;i<5;i++)line([x+4,64+i*21,331],[x+129,64+i*21,331],ink,.7)}
for(let y of [-5,254])box(-5,y,325,430,3,4)
for(let x of [-5,422])box(x,-2,325,3,256,4)
end()
for(let [x,y,h] of [[-12,288,61],[15,303,51],[389,290,69],[456,151,58],[471,165,42]])tree(x,y,h)
for(let [x,y] of [[108,297],[119,295],[318,278],[484,78]]){
let q=p([x,y])
out+='<g transform="translate('+q+')" fill="#263c5c"><circle cy="-16" r="1.65"/><path d="M-2 -13h4l1 8h-1v5h-1l-1 -7 -2 7h-1z"/></g>'}
}
return out}
document.querySelectorAll('[data-drawing]').forEach(el=>el.innerHTML=draw(el.dataset.drawing))
