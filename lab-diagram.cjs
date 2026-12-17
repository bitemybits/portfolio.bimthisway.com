// Shared, illustrative geometry for all translations. No operational identifiers.
module.exports = function drawLab(data, page, lang) {
  const label = key => page.local(data.lab[key]).replaceAll('&','&amp;').replaceAll('<','&lt;')
  const plates = [[800,335,192],[340,609,301],[1260,609,301]]
  const paths = [[427,519,672,362],[1173,519,928,362],[590,630,1010,630]]
  const hosts = [[800,320,'05'],[340,529,'01'],[1260,529,'03'],[181,598,'02'],[1419,598,'04']]
  const backups = [[466,608,'A'],[1134,608,'B']]
  const device = (type,[x,y,id]) => `<g transform="translate(${x} ${y})">
    <use href="#${type}" transform="scale(${id==='05'?1.32:1.18})"/>
    <text class="id ${type}" y="56">${type} ${id}</text>
  </g>`
  const floor = ([x,y,r]) => {
    const h=(r*.42).toFixed(2)
    return `<g transform="translate(${x} ${y})" stroke="#a7aaa1" stroke-width="1.65">
      <path d="M-${r} 0v9L0 ${+h+9}v-9Z" fill="#e6e7df"/>
      <path d="M${r} 0v9L0 ${+h+9}v-9Z" fill="#d7d9d1"/>
      <path d="M-${r} 0L0 -${h}L${r} 0L0 ${h}Z" fill="url(#grid)"/>
    </g>`
  }
  const link = ([x,y,u,v]) => `<path d="M${x} ${y}L${u} ${v}"/><use href="#end" x="${x}" y="${y}"/><use href="#end" x="${u}" y="${v}"/>`
  const syncWidth = Math.max(162,label('sync').length*15+32)
  return `<svg xmlns="http://www.w3.org/2000/svg" xml:lang="${lang}" viewBox="0 205 1600 570" width="1600" height="570" role="img" aria-labelledby="title desc">
<title id="title">${label('title')}</title>
<desc id="desc">${label('alt')}</desc>
<style>
  text{font:23px Arial,sans-serif;fill:#20211e;text-anchor:middle}
  .site{font:34px "Times New Roman",serif}
  .id,.sync{font:22px "Liberation Mono",monospace}
  .PBS,.sync{fill:#c53919}
  .net{fill:#275ba9}
  .tailscale{font-size:30px;letter-spacing:-1px;text-anchor:start}
  @media(max-width:800px){
    .id{font-size:29px}.site{font-size:41px}
    .net{font-size:26px}.sync{font-size:23px}
  }
</style>
<defs>
  <pattern id="grid" width="30" height="12.6" patternUnits="userSpaceOnUse">
    <rect width="30" height="12.6" fill="#f4f5f0"/>
    <path d="M4 3h.1m15 6.3h.1" stroke="#bfc2b9" stroke-width="1.65" stroke-linecap="round"/>
  </pattern>
  <g id="PVE" stroke="#20211e" stroke-width="1.65" stroke-linejoin="round">
    <path fill="#eeeee9" d="M-55 -2.1L5 23.1v-25L-55 -27.1Z"/>
    <path fill="#cbccc6" d="M5 23.1L55 2.1v-25L5 -1.9Z"/>
    <path fill="#fcfcfa" d="M-55 -27.1L-5 -48.1L55 -22.9L5 -1.9Z"/>
    <path d="M-50 -5v-15m4 16.68v-15m4 16.68v-15m4 16.68v-15m4 16.68v-15m4 16.68v-15m4 16.68v-15m4 16.68v-15m4 16.68v-15" stroke-width="1.2"/>
    <path d="M-6 6.48l4 1.68" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M11 15.6l38 -16m-38 12l38 -16m-38 12l38 -16m-38 12l38 -16m-38 12l38 -16" stroke-width=".9"/>
  </g>
  <path id="bay" fill="none" stroke-width="1.35" d="M-50 0l49 20.58m0 -6L-50 -6M-45 -1l6 2.52"/>
  <g id="PBS" stroke="#c53919" stroke-width="1.65" stroke-linejoin="round">
    <path fill="#ffcfb8" d="M-55 -2.1L5 23.1v-54L-55 -56.1Z"/>
    <path fill="#f5855c" d="M5 23.1L55 2.1v-54L5 -30.9Z"/>
    <path fill="#fff3eb" d="M-55 -56.1L-5 -77.1L55 -51.9L5 -30.9Z"/>
    <use href="#bay" y="-4"/><use href="#bay" y="-16"/><use href="#bay" y="-28"/><use href="#bay" y="-40"/>
    <path d="M11 15.6l38 -16${'m-38 12l38 -16'.repeat(12)}" stroke-width=".9"/>
  </g>
  <g id="end"><circle r="7" fill="#fcfcfa" stroke-width="3"/><circle r="2.6" stroke="none" fill="#275ba9"/></g>
</defs>
<rect y="205" width="1600" height="570" fill="#fcfcfa"/>
${plates.map(floor).join('\n')}
<g stroke="#275ba9" stroke-width="3.6">${paths.map(link).join('\n')}</g>
<path d="M201 540V425H93M1399 540V425H1507M940 312V257H1060" fill="none" stroke="#93958d" stroke-width="1.3"/>
<g fill="#20211e"><circle cx="201" cy="540" r="3.5"/><circle cx="1399" cy="540" r="3.5"/><circle cx="940" cy="312" r="3.5"/></g>
<text class="site" style="text-anchor:start" x="93" y="411">${label('site')} A</text>
<text class="site" style="text-anchor:end" x="1507" y="411">${label('site')} B</text>
<text class="site" style="text-anchor:start" x="964" y="244">${label('site')} C</text>
${hosts.map(p=>device('PVE',p)).join('\n')}
<g stroke="#c53919" stroke-width="2.7" stroke-linecap="round" fill="none">
  <path d="M539 577H1061" stroke-dasharray="6 6"/>
  <path d="M549 571L538 577L549 583M1051 571L1062 577L1051 583"/>
</g>
<rect x="${800-syncWidth/2}" y="557" width="${syncWidth}" height="39" fill="#fcfcfa"/>
<text x="800" y="584" class="sync">${label('sync')}</text>
${backups.map(p=>device('PBS',p)).join('\n')}
<g transform="translate(715 451)" fill="#275ba9">
  <g fill="#adbfda"><circle r="5.45"/><circle cx="14" r="5.45"/><circle cx="28" r="5.45"/><circle cy="28" r="5.45"/><circle cx="28" cy="28" r="5.45"/></g>
  <circle cy="14" r="5.45"/><circle cy="14" cx="14" r="5.45"/><circle cy="14" cx="28" r="5.45"/><circle cy="28" cx="14" r="5.45"/>
  <text x="42" y="24" class="net tailscale">Tailscale</text>
</g>
<text x="800" y="520" class="net">${label('access')}</text>
</svg>\n`
}
