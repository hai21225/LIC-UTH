// Wide double-spread 2D/2.5D pop-up book artwork: centered UTH Võ Oanh campus, two distinct ports (Left STS Gantry vs Right Portal Jib + Warehouse), and cross-river ship with synchronized dual-crane container hoists.
// Folding front cover uses the real assets/books/opac-27290.jpg so it matches #book-shelf 1:1.
const uthArt=(()=>{
 const FACADE_SYMBOL=`<symbol id="uth-facade" viewBox="0 0 290 174">
  <defs>
   <linearGradient id="uth-wall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#FCFDFD"/>
    <stop offset="100%" stop-color="#E7EFEF"/>
   </linearGradient>
   <linearGradient id="uth-wing-wall" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#E4EEEE"/>
    <stop offset="100%" stop-color="#CFE0E1"/>
   </linearGradient>
   <linearGradient id="uth-red-bay" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#9A1F19"/>
    <stop offset="22%" stop-color="#C83B32"/>
    <stop offset="100%" stop-color="#AF2B23"/>
   </linearGradient>
   <linearGradient id="uth-roof" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#477378"/>
    <stop offset="100%" stop-color="#2D5256"/>
   </linearGradient>
   <linearGradient id="uth-glass" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="#2B5B60"/>
    <stop offset="55%" stop-color="#143A3E"/>
    <stop offset="100%" stop-color="#0B2729"/>
   </linearGradient>
  </defs>
  <g id="uth-cupola">
   <ellipse cx="164" cy="40" rx="17" ry="14" fill="#4E7378"/>
   <path d="M148 39c3-13 29-13 32 0z" fill="#35585D"/>
   <path d="M158 27h12v-6l-6-6-6 6z" fill="#E9AD36"/>
   <path d="M164 15v-7" stroke="#C58B1D" stroke-width="2" stroke-linecap="round"/>
   <circle cx="164" cy="7.5" r="2" fill="#F3C754"/>
   <path d="M152 38h24" stroke="#E9AD36" stroke-width="1.2" opacity=".7"/>
  </g>
  <g id="uth-left-wing">
   <polygon points="8,84 36,84 36,154 8,154" fill="#D5E3E4"/>
   <polygon points="4,84 36,84 36,75 11,75" fill="url(#uth-roof)"/>
   <rect x="8" y="84" width="28" height="4" fill="#B2C8CA"/>
   <rect x="8" y="114" width="28" height="3.5" fill="#C0D3D5"/>
   <path d="M14 94a5.5 5.5 0 0 1 11 0v16H14z" fill="url(#uth-glass)"/>
   <path d="M14 126h11v22H14z" fill="url(#uth-glass)"/>
   <path d="M16 96v12m5-12v12" stroke="#89C4C6" stroke-width=".8" opacity=".4"/>
  </g>
  <g id="uth-right-wing">
   <polygon points="158,48 274,48 282,53 282,154 158,154" fill="url(#uth-wing-wall)"/>
   <polygon points="274,48 284,53 284,154 274,154" fill="#AEC6C8"/>
   <polygon points="156,48 278,48 270,38 156,38" fill="url(#uth-roof)"/>
   <polygon points="270,38 278,48 285,53 274,44" fill="#234549"/>
   <rect x="158" y="48" width="116" height="5" fill="#B5CCCE"/>
   <rect x="158" y="81" width="116" height="5" fill="#C2D5D6"/>
   <rect x="158" y="116" width="116" height="5" fill="#C2D5D6"/>
   <g fill="url(#uth-glass)">
    <rect x="168" y="57" width="17" height="20" rx="1"/>
    <rect x="192" y="57" width="17" height="20" rx="1"/>
    <rect x="216" y="57" width="17" height="20" rx="1"/>
    <path d="M240 65a8.5 8.5 0 0 1 17 0v12h-17z"/>
    <rect x="168" y="90" width="17" height="22" rx="1"/>
    <rect x="192" y="90" width="17" height="22" rx="1"/>
    <rect x="216" y="90" width="17" height="22" rx="1"/>
    <path d="M240 99a8.5 8.5 0 0 1 17 0v13h-17z"/>
   </g>
   <g stroke="#89C4C6" stroke-width=".8" opacity=".45">
    <path d="M174 58v18m6-18v18M198 58v18m6-18v18M222 58v18m6-18v18"/>
    <path d="M174 91v20m6-20v20M198 91v20m6-20v20M222 91v20m6-20v20"/>
   </g>
   <g fill="#EAF3F3" opacity=".6">
    <rect x="168" y="74" width="17" height="3"/>
    <rect x="192" y="74" width="17" height="3"/>
    <rect x="216" y="74" width="17" height="3"/>
    <rect x="168" y="109" width="17" height="3"/>
    <rect x="192" y="109" width="17" height="3"/>
    <rect x="216" y="109" width="17" height="3"/>
   </g>
   <g fill="#B9332A">
    <rect x="168" y="126" width="18" height="22" rx="1"/>
    <rect x="193" y="126" width="18" height="22" rx="1"/>
    <rect x="218" y="126" width="18" height="22" rx="1"/>
    <rect x="243" y="126" width="18" height="22" rx="1"/>
   </g>
   <g fill="#E9AD36" opacity=".48">
    <rect x="193" y="126" width="8" height="22"/>
    <rect x="218" y="126" width="8" height="22"/>
   </g>
   <g fill="#BED2D4">
    <rect x="162" y="53" width="4" height="101"/>
    <rect x="187" y="53" width="3.5" height="101"/>
    <rect x="211" y="53" width="3.5" height="101"/>
    <rect x="235" y="53" width="3.5" height="101"/>
    <rect x="262" y="53" width="4" height="101"/>
   </g>
  </g>
  <g id="uth-portico">
   <rect x="34" y="50" width="128" height="104" fill="url(#uth-wall)"/>
   <rect x="158" y="50" width="6" height="104" fill="#B8CBCD"/>
   <rect x="42" y="61" width="112" height="63" fill="#8C1D17"/>
   <g fill="url(#uth-red-bay)">
    <rect x="46" y="62" width="17" height="60"/>
    <rect x="68" y="62" width="17" height="60"/>
    <rect x="90" y="62" width="20" height="60"/>
    <rect x="115" y="62" width="17" height="60"/>
    <rect x="137" y="62" width="14" height="60"/>
   </g>
   <g stroke="#7A1712" stroke-width="1" opacity=".68">
    <path d="M46 69h17M46 76h17M46 83h17M46 90h17M46 97h17M46 104h17M46 111h17M46 118h17"/>
    <path d="M68 69h17M68 76h17M68 83h17M68 90h17M68 97h17M68 104h17M68 111h17M68 118h17"/>
    <path d="M90 69h20M90 76h20M90 83h20M90 90h20M90 97h20M90 104h20M90 111h20M90 118h20"/>
    <path d="M115 69h17M115 76h17M115 83h17M115 90h17M115 97h17M115 104h17M115 111h17M115 118h17"/>
    <path d="M137 69h14M137 76h14M137 83h14M137 90h14M137 97h14M137 104h14M137 111h14M137 118h14"/>
   </g>
   <rect x="42" y="61" width="112" height="5" fill="#002B2D" opacity=".25"/>
   <g id="uth-emblem">
    <rect x="92" y="76" width="16" height="19" rx="1.5" fill="#E9AD36" stroke="#9C6B10" stroke-width="1.2"/>
    <rect x="94.5" y="78.5" width="11" height="14" fill="none" stroke="#FFF1BD" stroke-width=".8"/>
    <circle cx="100" cy="85.5" r="3.6" fill="#B02C24"/>
    <circle cx="100" cy="85.5" r="1.5" fill="#F4CC52"/>
   </g>
   <rect x="40" y="122" width="116" height="4.5" fill="#D2DFDF"/>
   <g fill="url(#uth-glass)">
    <rect x="46" y="127" width="17" height="27"/>
    <rect x="68" y="127" width="17" height="27"/>
    <rect x="90" y="127" width="20" height="27"/>
    <rect x="115" y="127" width="17" height="27"/>
    <rect x="137" y="127" width="14" height="27"/>
   </g>
   <path d="M90 127h20v4H90z" fill="#018486" opacity=".55"/>
   <g id="uth-columns">
    <g><rect x="37" y="55" width="9" height="99" fill="#FFFFFF"/><rect x="44" y="55" width="2.2" height="99" fill="#C4D3D4"/><rect x="35.5" y="54" width="12" height="3.5" fill="#DFECEC"/><rect x="35.5" y="150" width="12" height="4" fill="#D2E1E2"/></g>
    <g><rect x="61" y="55" width="8" height="99" fill="#FFFFFF"/><rect x="67" y="55" width="2" height="99" fill="#C4D3D4"/><rect x="59.5" y="54" width="11" height="3.5" fill="#DFECEC"/><rect x="59.5" y="150" width="11" height="4" fill="#D2E1E2"/></g>
    <g><rect x="83" y="55" width="8" height="99" fill="#FFFFFF"/><rect x="89" y="55" width="2" height="99" fill="#C4D3D4"/><rect x="81.5" y="54" width="11" height="3.5" fill="#DFECEC"/><rect x="81.5" y="150" width="11" height="4" fill="#D2E1E2"/></g>
    <g><rect x="108" y="55" width="8" height="99" fill="#FFFFFF"/><rect x="114" y="55" width="2" height="99" fill="#C4D3D4"/><rect x="106.5" y="54" width="11" height="3.5" fill="#DFECEC"/><rect x="106.5" y="150" width="11" height="4" fill="#D2E1E2"/></g>
    <g><rect x="130" y="55" width="8" height="99" fill="#FFFFFF"/><rect x="136" y="55" width="2" height="99" fill="#C4D3D4"/><rect x="128.5" y="54" width="11" height="3.5" fill="#DFECEC"/><rect x="128.5" y="150" width="11" height="4" fill="#D2E1E2"/></g>
    <g><rect x="150" y="55" width="9.5" height="99" fill="#FFFFFF"/><rect x="157" y="55" width="2.5" height="99" fill="#BCCDD0"/><rect x="148.5" y="54" width="12.5" height="3.5" fill="#DFECEC"/><rect x="148.5" y="150" width="12.5" height="4" fill="#D2E1E2"/></g>
   </g>
   <g id="uth-pediment">
    <polygon points="28,49 98,17 168,49" fill="#FFFFFF" stroke="#B9CBCB" stroke-width="1.5"/>
    <polygon points="39,46.5 98,22.5 157,46.5" fill="#EAF2F2" stroke="#CCE0E0" stroke-width="1"/>
    <rect x="30" y="48.5" width="136" height="7" fill="#E4EFEF"/>
    <rect x="30" y="54" width="136" height="2" fill="#BDD2D3"/>
    <rect x="44" y="50.5" width="108" height="2.4" fill="#C83B32" opacity=".9"/>
    <text x="98" y="42.5" text-anchor="middle" fill="#005B5E" font-family="Be Vietnam Pro,sans-serif" font-size="13" font-weight="700" letter-spacing="1.6">UTH</text>
   </g>
  </g>
  <g id="uth-plinth">
   <rect x="26" y="154" width="256" height="6" fill="#DCE6E6"/>
   <rect x="18" y="160" width="268" height="5" fill="#C8D7D8"/>
   <rect x="10" y="165" width="276" height="5" fill="#B5C8C9" opacity=".78"/>
  </g>
 </symbol>`

 function defs(){
  return `<svg class="svg-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${FACADE_SYMBOL}</defs></svg>`
 }

 function pinIcon(name){
  return typeof glyphs!=='undefined'&&glyphs[name]?`<span class="icon" style="--size:17px">${glyphs[name]}</span>`:''
 }

 function heroPopupBook(idSuffix='hero',includePins=false){
  const pins=includePins?`
   <nav class="scene-landmarks" aria-label="Lối tắt dịch vụ thư viện">
    <a class="scene-pin pin-rooms" href="#/dat-phong" data-landmark="campus">
     <span class="pin-badge">${pinIcon('CalendarCheck')}</span>
     <span class="pin-copy"><strong>Đặt phòng học</strong></span>
     <span class="pin-arrow">${pinIcon('ArrowRight')}</span>
    </a>
    <a class="scene-pin pin-hours" href="#/co-so" data-landmark="port-left">
     <span class="pin-badge">${pinIcon('ClockCircle')}</span>
     <span class="pin-copy"><strong>Giờ mở cửa</strong></span>
     <span class="pin-arrow">${pinIcon('ArrowRight')}</span>
    </a>
    <a class="scene-pin pin-borrow" href="#/muon-tra" data-landmark="ship">
     <span class="pin-badge">${pinIcon('BookBookmark')}</span>
     <span class="pin-copy"><strong>Mượn &amp; trả sách</strong></span>
     <span class="pin-arrow">${pinIcon('ArrowRight')}</span>
    </a>
    <a class="scene-pin pin-digital" href="#/thu-vien-so" data-landmark="crane-right">
     <span class="pin-badge">${pinIcon('Laptop')}</span>
     <span class="pin-copy"><strong>Thư viện số</strong></span>
     <span class="pin-arrow">${pinIcon('ArrowRight')}</span>
    </a>
    <a class="scene-pin pin-db" href="#/co-so-du-lieu" data-landmark="port-right">
     <span class="pin-badge">${pinIcon('Database')}</span>
     <span class="pin-copy"><strong>Cơ sở dữ liệu</strong></span>
     <span class="pin-arrow">${pinIcon('ArrowRight')}</span>
    </a>
   </nav>`:''

  return `<div class="popup-book-root" data-book-scene="${idSuffix}">
   <div class="book-base-shadow" aria-hidden="true"></div>
   <div class="popup-book-pivot">
    <svg class="book-ribbon" viewBox="0 0 72 124" aria-hidden="true">
     <defs>
      <linearGradient id="rib-${idSuffix}" x1="0" y1="0" x2="1" y2="1">
       <stop offset="0%" stop-color="#F7CF63"/>
       <stop offset="48%" stop-color="#E9AD36"/>
       <stop offset="100%" stop-color="#B97B14"/>
      </linearGradient>
     </defs>
     <path d="M22 0 L46 0 C47 36 54 70 64 108 L45 94 L30 116 C25 76 21 38 22 0 Z" fill="url(#rib-${idSuffix})"/>
     <path d="M27 0 L33 0 C33 34 38 66 45 94 L40 99 C34 68 27 36 27 0 Z" fill="#FFF0B8" opacity=".46"/>
    </svg>

    <!-- RIGHT PAGE HALF: Continuous river + Right Logistics Terminal Wharf (Timber/Steel Jetty + KHO UTH + Portal Luffing Crane) -->
    <div class="book-right-half">
     <svg class="page-surface-svg page-right-svg" viewBox="0 0 240 248" aria-hidden="true">
      <defs>
       <linearGradient id="river-r-${idSuffix}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#018486"/>
        <stop offset="52%" stop-color="#0A9EA1"/>
        <stop offset="100%" stop-color="#005B5E"/>
       </linearGradient>
       <linearGradient id="gutter-r-${idSuffix}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#003C3E" stop-opacity=".28"/>
        <stop offset="26%" stop-color="#005254" stop-opacity=".08"/>
        <stop offset="100%" stop-color="#005254" stop-opacity="0"/>
       </linearGradient>
       <linearGradient id="wash-r-${idSuffix}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#D6EFEF" stop-opacity=".75"/>
        <stop offset="100%" stop-color="#F2F7F7" stop-opacity="0"/>
       </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="248" rx="4" fill="#00474A"/>
      <rect x="0" y="4" width="234" height="238" rx="2" fill="#CBDCDC"/>
      <rect x="0" y="4" width="230" height="234" rx="2" fill="#E3EFEF"/>
      <rect x="0" y="4" width="226" height="230" rx="1.5" fill="#F9FCFC"/>
      <path d="M0 4 H226 V132 C170 104 86 144 0 112 Z" fill="url(#wash-r-${idSuffix})"/>
      <g stroke="#D6E4E4" stroke-width=".6" opacity=".8">
       <path d="M0 28h226M0 56h226M0 84h226M0 112h226M0 140h226"/>
       <path d="M28 4v230M56 4v230M84 4v230M112 4v230M140 4v230M168 4v230M196 4v230"/>
      </g>
      <g class="abstract-compass" stroke="#018486" fill="none" opacity=".26">
       <circle cx="184" cy="46" r="28" stroke-width=".9" stroke-dasharray="3 3"/>
       <circle cx="184" cy="46" r="18" stroke-width=".8"/>
       <path d="M184 14v64M152 46h64" stroke-width=".7"/>
       <polygon points="184,22 188,46 184,70 180,46" fill="#018486" opacity=".35"/>
      </g>
      <g class="abstract-routes" fill="none">
       <path d="M0 78 C58 46 124 46 184 46" stroke="#018486" stroke-width="1.2" stroke-dasharray="5 4" opacity=".46"/>
       <path d="M0 96 C68 72 142 82 212 64" stroke="#E9AD36" stroke-width="1.3" stroke-dasharray="6 5" opacity=".58"/>
       <circle cx="184" cy="46" r="2.8" fill="#018486"/>
      </g>
      <!-- Center campus terrace right extension -->
      <path d="M0 130 H120 L132 162 H0 Z" fill="#E6F0F0"/>
      <path d="M0 144h116M0 156h124" stroke="#C5D9DA" stroke-width=".8"/>
      <!-- Seamless full-width river channel (right half) -->
      <path d="M0 158 C78 156 154 160 226 164 L226 234 L0 234 Z" fill="url(#river-r-${idSuffix})"/>
      <path d="M0 164 C78 162 154 166 226 170 L226 182 C154 178 78 174 0 176 Z" fill="#63D0D2" opacity=".26"/>
      <g class="river-ripples" fill="none" stroke="#C8F1F1" stroke-linecap="round">
       <path d="M10 198 Q46 193 82 198 T154 198" stroke-width="1.3" opacity=".54"/>
       <path d="M24 214 Q64 209 104 214 T182 214" stroke-width="1.1" opacity=".4"/>
       <path d="M6 226 Q56 221 106 226 T206 226" stroke-width="1" opacity=".32"/>
      </g>
      <!-- RIGHT PORT JETTY: Steel-framed logistics pier with dark teal fender apron (distinct from Left concrete quay) -->
      <path d="M138 140 L226 140 L226 192 L152 192 L132 174 Z" fill="#D4E6E6"/>
      <path d="M148 148h72M154 160h66M160 172h60" stroke="#9BBDBD" stroke-width=".9"/>
      <path d="M132 174 L152 192 L226 192 L226 200 L150 200 L130 181 Z" fill="#005254"/>
      <path d="M130 181 L150 200 L226 200 L226 206 L148 206 L128 187 Z" fill="#003638" opacity=".42"/>
      <path d="M134 173 L152 190 L226 190" fill="none" stroke="#B9ECEC" stroke-width="2" stroke-dasharray="6 4"/>
      <g fill="#E9AD36">
       <rect x="142" y="178" width="5" height="7" rx="1"/>
       <rect x="168" y="191" width="5" height="7" rx="1"/>
       <rect x="198" y="191" width="5" height="7" rx="1"/>
      </g>
      <rect x="0" y="4" width="20" height="230" fill="url(#gutter-r-${idSuffix})"/>
      <path d="M0 235 H230 V243 H0 Z" fill="#D6E4E4"/>
      <path d="M0 238 H230 M0 241 H230" stroke="#A8C2C3" stroke-width=".7"/>
     </svg>

     <div class="popup-piece piece-abstract-right" aria-hidden="true">
      <svg viewBox="0 0 180 110">
       <g class="abstract-float-a" opacity=".68">
        <path d="M18 82 C54 28 118 18 164 38" fill="none" stroke="#018486" stroke-width="1.4" stroke-dasharray="4 4"/>
        <polygon points="156,28 168,38 153,42" fill="#018486"/>
        <rect x="116" y="14" width="14" height="18" rx="1.5" fill="#D6EFEF" stroke="#018486" stroke-width="1.1" transform="rotate(-10 123 23)"/>
        <line x1="119" y1="20" x2="127" y2="18" stroke="#005B5E" stroke-width="1"/>
       </g>
       <g class="abstract-float-b" opacity=".52">
        <circle cx="88" cy="22" r="3.6" fill="#E9AD36"/>
        <circle cx="88" cy="22" r="8.5" fill="none" stroke="#E9AD36" stroke-width="1" opacity=".55"/>
       </g>
      </svg>
     </div>

     <!-- RIGHT PORT STRUCTURES: Sawtooth Logistics Warehouse (KHO UTH) + Animated Yard Truck + Solid 3-Container Stack -->
     <div class="popup-piece piece-port-right" data-part="port-right" aria-hidden="true">
      <svg viewBox="0 0 168 116">
       <defs>
        <clipPath id="right-truck-clip-${idSuffix}">
         <rect x="74" y="64" width="88" height="52"/>
        </clipPath>
       </defs>
       <ellipse cx="94" cy="109" rx="68" ry="5" fill="#003C3E" opacity=".2"/>
       <!-- Sawtooth Bonded Warehouse (KHO UTH) -->
       <g id="right-warehouse">
        <polygon points="56,36 86,20 86,36 116,20 116,36 146,20 146,36 154,36 154,96 56,96" fill="#F2F7F7" stroke="#8FB2B4" stroke-width="1.1"/>
        <polygon points="146,20 158,26 158,92 154,96 154,36 146,36" fill="#BBD4D5"/>
        <polygon points="56,36 86,20 92,24 62,36" fill="#005B5E"/>
        <polygon points="86,36 116,20 122,24 92,36" fill="#005B5E"/>
        <polygon points="116,36 146,20 152,24 122,36" fill="#005B5E"/>
        <rect x="56" y="36" width="98" height="10" fill="#018486"/>
        <rect x="56" y="45" width="98" height="2.4" fill="#E9AD36"/>
        <text x="105" y="43.5" text-anchor="middle" fill="#FFFFFF" font-family="Be Vietnam Pro,sans-serif" font-size="7" font-weight="700" letter-spacing="1.4">KHO UTH</text>
        <!-- Rolling loading bay shutters -->
        <g fill="#D6E4E4" stroke="#7A9EA0" stroke-width=".8">
         <rect x="64" y="64" width="22" height="32" rx="1"/>
         <rect x="93" y="64" width="22" height="32" rx="1"/>
         <rect x="122" y="64" width="22" height="32" rx="1"/>
        </g>
        <g stroke="#9BB8BA" stroke-width=".8">
         <path d="M64 71h22M64 78h22M64 85h22M93 71h22M93 78h22M93 85h22M122 71h22M122 78h22M122 85h22"/>
        </g>
        <rect x="64" y="53" width="80" height="5" fill="#003C3E" opacity=".78"/>
       </g>
       <!-- Yard stacks in front of depot: high-contrast Teal + Amber-Gold base supporting Crimson top -->
       <g id="right-yard-stacks">
        <g>
         <rect x="14" y="84" width="26" height="18" fill="#005B5E"/>
         <polygon points="40,84 46,80 46,98 40,102" fill="#003C3E"/>
         <polygon points="14,84 20,80 46,80 40,84" fill="#018486"/>
         <path d="M19 86v14M24 86v14M29 86v14M34 86v14" stroke="#003C3E" stroke-width=".95"/>
        </g>
        <g>
         <rect x="44" y="84" width="26" height="18" fill="#E9AD36"/>
         <polygon points="70,84 76,80 76,98 70,102" fill="#B57B13"/>
         <polygon points="44,84 50,80 76,80 70,84" fill="#F6CE65"/>
         <path d="M49 86v14M54 86v14M59 86v14M64 86v14" stroke="#B57B13" stroke-width=".95"/>
        </g>
        <g>
         <rect x="28" y="66" width="26" height="18" fill="#C83B32"/>
         <polygon points="54,66 60,62 60,80 54,84" fill="#8C201A"/>
         <polygon points="28,66 34,62 60,62 54,66" fill="#E05C52"/>
         <path d="M33 68v14M38 68v14M43 68v14M48 68v14" stroke="#8C201A" stroke-width=".95"/>
        </g>
       </g>
       <!-- Animated Logistics Chassis Truck: drives IN facing left, turns around in yard, receives Crimson box & drives OUT facing right -->
       <g clip-path="url(#right-truck-clip-${idSuffix})">
        <g id="right-yard-truck" class="right-truck-mover">
         <g class="right-truck-flip">
          <!-- Teal inbound/warehouse container -->
          <g class="truck-cargo-teal">
           <rect x="92" y="85" width="38" height="16" rx="1" fill="#018486"/>
           <polygon points="92,85 96,82 134,82 130,85" fill="#23A8AA"/>
           <path d="M98 87v12M105 87v12M112 87v12M119 87v12M125 87v12" stroke="#005254" stroke-width=".9"/>
          </g>
          <!-- Crimson container received from Right Portal Crane -->
          <g class="truck-cargo-crimson">
           <rect x="92" y="85" width="38" height="16" rx="1" fill="#C83B32"/>
           <polygon points="92,85 96,82 134,82 130,85" fill="#E05C52"/>
           <path d="M98 87v12M105 87v12M112 87v12M119 87v12M125 87v12" stroke="#8C201A" stroke-width=".9"/>
          </g>
          <!-- Cab & flatbed chassis -->
          <path d="M132 88 H146 L151 95 V103 H132 Z" fill="#FFFFFF" stroke="#005254" stroke-width=".9"/>
          <polygon points="136,90 144,90 148,95 136,95" fill="#003C3E"/>
          <rect x="148" y="97" width="3" height="2.6" fill="#E9AD36"/>
          <rect x="90" y="101" width="61" height="3.5" fill="#003C3E"/>
          <g class="truck-wheel">
           <circle cx="101" cy="105" r="4.2" fill="#082022"/><circle cx="101" cy="105" r="1.8" fill="#D6EFEF"/>
           <line x1="98.5" y1="105" x2="103.5" y2="105" stroke="#005B5E" stroke-width=".8"/>
          </g>
          <g class="truck-wheel">
           <circle cx="112" cy="105" r="4.2" fill="#082022"/><circle cx="112" cy="105" r="1.8" fill="#D6EFEF"/>
           <line x1="109.5" y1="105" x2="114.5" y2="105" stroke="#005B5E" stroke-width=".8"/>
          </g>
          <g class="truck-wheel">
           <circle cx="143" cy="105" r="4.4" fill="#082022"/><circle cx="143" cy="105" r="1.8" fill="#D6EFEF"/>
           <line x1="140.5" y1="105" x2="145.5" y2="105" stroke="#005B5E" stroke-width=".8"/>
          </g>
         </g>
        </g>
       </g>
      </svg>
     </div>

     <!-- RIGHT PORT CRANE: Distinct UTH Teal & Brass Slewing Portal Lattice Jib Crane (hoists Crimson container when ship docks at Right Port) -->
     <div class="popup-piece piece-crane-right" data-part="crane-right" aria-hidden="true">
      <svg viewBox="0 0 184 172">
       <ellipse cx="122" cy="164" rx="38" ry="4.8" fill="#003C3E" opacity=".24"/>
       <!-- Arched Portal Pedestal + Rotating Turret Cab + Angled Lattice Jib -->
       <g id="right-portal-crane">
        <!-- Arched gantry legs straddling yard lane -->
        <path d="M98 160 L108 106 H138 L148 160" fill="none" stroke="#00474A" stroke-width="6.5" stroke-linecap="square"/>
        <path d="M98 160 L108 106 H138 L148 160" fill="none" stroke="#018486" stroke-width="2.4"/>
        <path d="M104 132 H142" stroke="#E9AD36" stroke-width="3"/>
        <rect x="92" y="156" width="16" height="6" rx="1" fill="#E9AD36" stroke="#003C3E" stroke-width="1"/>
        <rect x="138" y="156" width="16" height="6" rx="1" fill="#E9AD36" stroke="#003C3E" stroke-width="1"/>
        <!-- Turntable & Slewing Machinery House -->
        <rect x="106" y="96" width="34" height="10" rx="1.5" fill="#003C3E"/>
        <rect x="108" y="72" width="38" height="24" rx="2" fill="#005B5E" stroke="#003C3E" stroke-width="1.3"/>
        <rect x="102" y="77" width="14" height="14" rx="1.5" fill="#FFFFFF" stroke="#003C3E" stroke-width="1.2"/>
        <rect x="104" y="80" width="9" height="6" fill="#018486"/>
        <rect x="144" y="76" width="12" height="18" rx="1" fill="#E9AD36" stroke="#003C3E" stroke-width="1.1"/>
        <!-- High Apex Mast -->
        <polygon points="122,30 112,72 136,72" fill="none" stroke="#00474A" stroke-width="2.8"/>
        <line x1="122" y1="30" x2="149" y2="76" stroke="#003C3E" stroke-width="2"/>
        <circle cx="122" cy="30" r="3" fill="#E9AD36"/>
        <!-- Angled Diagonal Lattice Boom extending LEFT over Right Berth -->
        <line x1="122" y1="30" x2="26" y2="48" stroke="#005B5E" stroke-width="2"/>
        <polygon points="116,74 22,48 26,56 112,82" fill="#006D70" stroke="#003C3E" stroke-width="1.3"/>
        <path d="M26 52 L114 78" stroke="#E9AD36" stroke-width="1.8" stroke-dasharray="7 5"/>
        <circle cx="24" cy="50" r="3.4" fill="#E9AD36" stroke="#003C3E" stroke-width="1"/>
       </g>
       <!-- Synchronized Right Crane Trolley + Cable + Spreader + Crimson Container -->
       <g class="right-crane-trolley">
        <rect x="20" y="51" width="16" height="6" rx="1" fill="#003C3E"/>
        <rect x="24" y="52.5" width="8" height="2.6" fill="#E9AD36"/>
        <g class="right-crane-cables">
         <line x1="24" y1="57" x2="24" y2="77" stroke="#003C3E" stroke-width="1.3"/>
         <line x1="32" y1="57" x2="32" y2="77" stroke="#003C3E" stroke-width="1.3"/>
        </g>
        <g class="right-crane-spreader">
         <rect x="16" y="76" width="24" height="4" rx="1" fill="#E9AD36" stroke="#8C5B0A" stroke-width=".8"/>
         <g class="right-crane-box">
          <rect x="14" y="80" width="28" height="17" fill="#C83B32"/>
          <polygon points="42,80 47,77 47,94 42,97" fill="#8C201A"/>
          <path d="M19 82v13M24 82v13M29 82v13M34 82v13M38 82v13" stroke="#8C201A" stroke-width="1.1"/>
         </g>
        </g>
       </g>
      </svg>
     </div>
    </div>

    <div class="book-spine-hinge" aria-hidden="true"></div>

    <!-- LEFT PAGE HALF: Continuous river + Left Concrete STS Container Port (Coral-Red A-Frame Gantry Crane + Harbor Beacon) -->
    <div class="book-left-half">
     <div class="book-left-inner">
      <svg class="page-surface-svg page-left-svg" viewBox="0 0 240 248" aria-hidden="true">
       <defs>
        <linearGradient id="river-l-${idSuffix}" x1="0" y1="0" x2="1" y2="1">
         <stop offset="0%" stop-color="#005B5E"/>
         <stop offset="48%" stop-color="#0A9EA1"/>
         <stop offset="100%" stop-color="#018486"/>
        </linearGradient>
        <linearGradient id="gutter-l-${idSuffix}" x1="0" y1="0" x2="1" y2="0">
         <stop offset="0%" stop-color="#005254" stop-opacity="0"/>
         <stop offset="74%" stop-color="#005254" stop-opacity=".08"/>
         <stop offset="100%" stop-color="#003C3E" stop-opacity=".28"/>
        </linearGradient>
        <linearGradient id="wash-l-${idSuffix}" x1="1" y1="0" x2="0" y2="1">
         <stop offset="0%" stop-color="#D6EFEF" stop-opacity=".75"/>
         <stop offset="100%" stop-color="#F2F7F7" stop-opacity="0"/>
        </linearGradient>
       </defs>
       <rect x="0" y="0" width="240" height="248" rx="4" fill="#00474A"/>
       <rect x="6" y="4" width="234" height="238" rx="2" fill="#CBDCDC"/>
       <rect x="10" y="4" width="230" height="234" rx="2" fill="#E3EFEF"/>
       <rect x="14" y="4" width="226" height="230" rx="1.5" fill="#F9FCFC"/>
       <path d="M14 4 H240 V112 C172 142 86 104 14 134 Z" fill="url(#wash-l-${idSuffix})"/>
       <g stroke="#D6E4E4" stroke-width=".6" opacity=".8">
        <path d="M14 28h226M14 56h226M14 84h226M14 112h226M14 140h226"/>
        <path d="M44 4v230M72 4v230M100 4v230M128 4v230M156 4v230M184 4v230M212 4v230"/>
       </g>
       <g class="abstract-orbit-left" fill="none" stroke="#018486" opacity=".24">
        <circle cx="56" cy="48" r="30" stroke-width=".9"/>
        <circle cx="56" cy="48" r="19" stroke-width=".8" stroke-dasharray="4 4"/>
        <path d="M28 80 C76 42 154 38 240 78" stroke-width="1.2" stroke-dasharray="5 4" opacity=".9"/>
        <path d="M42 94 C104 66 170 72 240 96" stroke="#E9AD36" stroke-width="1.3" stroke-dasharray="6 5" opacity="1"/>
       </g>
       <!-- Center campus terrace left extension -->
       <path d="M120 130 H240 V162 H108 Z" fill="#E6F0F0"/>
       <path d="M124 144h116M116 156h124" stroke="#C5D9DA" stroke-width=".8"/>
       <!-- Seamless full-width river channel (left half) -->
       <path d="M14 164 C86 160 162 156 240 158 L240 234 L14 234 Z" fill="url(#river-l-${idSuffix})"/>
       <path d="M14 170 C86 166 162 162 240 164 L240 176 C162 174 86 178 14 182 Z" fill="#63D0D2" opacity=".26"/>
       <g class="river-ripples" fill="none" stroke="#C8F1F1" stroke-linecap="round">
        <path d="M32 198 Q72 193 112 198 T192 198" stroke-width="1.3" opacity=".54"/>
        <path d="M48 214 Q88 209 128 214 T214 214" stroke-width="1.1" opacity=".4"/>
        <path d="M26 226 Q78 221 130 226 T228 226" stroke-width="1" opacity=".32"/>
       </g>
       <!-- LEFT PORT QUAY: Warm Concrete Container Wharf with Yellow-Black Curb (SP-ITC style) -->
       <path d="M14 140 L102 140 L108 174 L88 192 L14 192 Z" fill="#E6ECEC"/>
       <path d="M20 150h74M20 162h78M20 174h68" stroke="#C1CECF" stroke-width=".85"/>
       <path d="M14 192 L88 192 L108 174 L110 181 L90 200 L14 200 Z" fill="#8B9FA1"/>
       <path d="M14 200 L90 200 L110 181 L112 187 L92 206 L14 206 Z" fill="#003638" opacity=".38"/>
       <path d="M14 190 L88 190 L106 173" fill="none" stroke="#E9AD36" stroke-width="2.5" stroke-dasharray="7 5"/>
       <g fill="#2E4C4F">
        <rect x="28" y="185" width="4.5" height="6" rx="1"/>
        <rect x="58" y="185" width="4.5" height="6" rx="1"/>
        <rect x="86" y="184" width="4.5" height="6" rx="1"/>
       </g>
       <rect x="220" y="4" width="20" height="230" fill="url(#gutter-l-${idSuffix})"/>
       <path d="M10 235 H240 V243 H10 Z" fill="#D6E4E4"/>
       <path d="M10 238 H240 M10 241 H240" stroke="#A8C2C3" stroke-width=".7"/>
      </svg>

      <div class="popup-piece piece-abstract-left" aria-hidden="true">
       <svg viewBox="0 0 180 110">
        <g class="abstract-float-a" opacity=".68">
         <polygon points="18,74 44,32 70,74" fill="#018486" opacity=".16"/>
         <polygon points="18,74 44,32 70,74" fill="none" stroke="#018486" stroke-width="1.1"/>
         <circle cx="44" cy="32" r="3.4" fill="#E9AD36"/>
         <path d="M44 32 C84 12 132 16 170 38" fill="none" stroke="#E9AD36" stroke-width="1.4" stroke-dasharray="4 4"/>
        </g>
        <g class="abstract-float-b" opacity=".55">
         <rect x="118" y="18" width="15" height="19" rx="2" fill="#FFFFFF" stroke="#018486" stroke-width="1.1" transform="rotate(9 125 27)"/>
         <path d="M122 24h7M122 29h5" stroke="#005B5E" stroke-width="1"/>
        </g>
       </svg>
      </div>

      <!-- LEFT PORT STRUCTURES: Coastal Harbor Beacon + Multi-Tier Export Container Stacks -->
      <div class="popup-piece piece-port-left" data-part="port-left" aria-hidden="true">
       <svg viewBox="0 0 132 108">
        <ellipse cx="64" cy="100" rx="54" ry="5" fill="#003C3E" opacity=".2"/>
        <!-- Coastal Harbor Signal Tower / Beacon (clearly visible left of gantry) -->
        <g id="left-port-beacon">
         <polygon points="4,96 8,40 18,40 22,96" fill="#FFFFFF" stroke="#8BA5A7" stroke-width="1"/>
         <polygon points="6.2,65 19.8,65 20.8,78 5.2,78" fill="#D14A32"/>
         <polygon points="7.4,47 18.6,47 19.2,56 6.8,56" fill="#D14A32"/>
         <rect x="5" y="36" width="16" height="5" rx="1" fill="#003C3E"/>
         <rect x="8" y="27" width="10" height="9" rx="1" fill="#E9AD36"/>
         <polygon points="5,27 13,19 21,27" fill="#005B5E"/>
         <circle class="beacon-pulse" cx="13" cy="31.5" r="7.5" fill="#FBE08C" opacity=".48"/>
        </g>
        <!-- Multi-tier Export Container Yard (Navy, Gold, Coral) -->
        <g id="left-yard-stacks">
         <rect x="42" y="77" width="28" height="20" fill="#005B5E"/>
         <polygon points="70,77 76,73 76,93 70,97" fill="#003C3E"/>
         <polygon points="42,77 48,73 76,73 70,77" fill="#018486"/>
         <path d="M48 79v16M54 79v16M60 79v16M65 79v16" stroke="#003C3E" stroke-width="1"/>

         <rect x="74" y="77" width="28" height="20" fill="#D14A32"/>
         <polygon points="102,77 108,73 108,93 102,97" fill="#942C1B"/>
         <polygon points="74,77 80,73 108,73 102,77" fill="#E66953"/>
         <path d="M80 79v16M86 79v16M92 79v16M97 79v16" stroke="#942C1B" stroke-width="1"/>

         <rect x="52" y="57" width="28" height="20" fill="#E9AD36"/>
         <polygon points="80,57 86,53 86,73 80,77" fill="#B57B13"/>
         <polygon points="52,57 58,53 86,53 80,57" fill="#F7CE66"/>
         <path d="M58 59v16M64 59v16M70 59v16M75 59v16" stroke="#B57B13" stroke-width="1"/>

         <rect x="84" y="57" width="26" height="20" fill="#018486"/>
         <polygon points="110,57 116,53 116,73 110,77" fill="#005B5E"/>
         <polygon points="84,57 90,53 116,53 110,57" fill="#23A8AA"/>

         <rect x="66" y="38" width="26" height="19" fill="#F2F7F7" stroke="#A8C2C3" stroke-width=".8"/>
         <polygon points="92,38 98,34 98,53 92,57" fill="#C4D8D9"/>
        </g>
       </svg>
      </div>

      <!-- LEFT PORT CRANE: Distinct Coral-Red A-Frame STS Gantry Crane (hoists Gold container when ship docks at Left Port) -->
      <div class="popup-piece piece-crane-left" data-part="crane-left" aria-hidden="true">
       <svg viewBox="0 0 184 172">
        <ellipse cx="62" cy="164" rx="44" ry="4.8" fill="#003C3E" opacity=".24"/>
        <g id="left-sts-gantry">
         <!-- A-Frame Apex & Stay Cables -->
         <path d="M56 14 L172 60 L18 60 L56 14 Z" fill="none" stroke="#9C2D1B" stroke-width="2.4"/>
         <line x1="56" y1="14" x2="124" y2="60" stroke="#D14A32" stroke-width="1.8"/>
         <line x1="56" y1="14" x2="82" y2="60" stroke="#D14A32" stroke-width="1.8"/>
         <line x1="56" y1="14" x2="36" y2="60" stroke="#9C2D1B" stroke-width="1.8"/>
         <circle cx="56" cy="14" r="3" fill="#E9AD36"/>
         <!-- Horizontal Cantilever Boom extending RIGHT over Left Berth -->
         <rect x="12" y="57" width="166" height="8" rx="1" fill="#D14A32"/>
         <rect x="12" y="57" width="166" height="2.4" fill="#F5C95D"/>
         <path d="M20 65h150" stroke="#8C2314" stroke-width="1.6"/>
         <!-- Operator Machinery Cab -->
         <rect x="40" y="41" width="36" height="16" rx="1.5" fill="#FFFFFF" stroke="#9C2D1B" stroke-width="1.4"/>
         <rect x="45" y="45" width="11" height="6" fill="#018486"/>
         <rect x="60" y="45" width="10" height="6" fill="#D6EFEF"/>
         <!-- Portal Gantry Legs -->
         <path d="M36 65 L22 160 M80 65 L94 160 M43 65 L32 160 M73 65 L84 160" stroke="#9C2D1B" stroke-width="5" stroke-linecap="square"/>
         <path d="M36 65 L22 160 M80 65 L94 160" stroke="#E05C44" stroke-width="2"/>
         <rect x="28" y="106" width="60" height="7" rx="1" fill="#D14A32"/>
         <rect x="30" y="104" width="56" height="2.2" fill="#F5C95D"/>
         <path d="M34 106 L76 65 M82 106 L40 65 M28 152 L84 113 M88 152 L34 113" stroke="#8C2314" stroke-width="2"/>
         <rect x="16" y="156" width="22" height="7" rx="1" fill="#E9AD36" stroke="#003C3E" stroke-width="1.1"/>
         <rect x="78" y="156" width="22" height="7" rx="1" fill="#E9AD36" stroke="#003C3E" stroke-width="1.1"/>
        </g>
        <!-- Synchronized Left STS Trolley + Cable + Spreader + Gold Container -->
        <g class="left-crane-trolley">
         <rect x="48" y="64" width="20" height="7" rx="1" fill="#003C3E"/>
         <rect x="52" y="66" width="6" height="3" fill="#E9AD36"/>
         <g class="left-crane-cables">
          <line x1="53" y1="71" x2="53" y2="91" stroke="#003C3E" stroke-width="1.3"/>
          <line x1="63" y1="71" x2="63" y2="91" stroke="#003C3E" stroke-width="1.3"/>
         </g>
         <g class="left-crane-spreader">
          <rect x="46" y="90" width="24" height="4" rx="1" fill="#E9AD36" stroke="#8C5B0A" stroke-width=".8"/>
          <g class="left-crane-box">
           <rect x="44" y="94" width="28" height="17" fill="#E9AD36"/>
           <polygon points="72,94 77,91 77,108 72,111" fill="#B57B13"/>
           <path d="M49 96v13M54 96v13M59 96v13M64 96v13M68 96v13" stroke="#B57B13" stroke-width="1.1"/>
          </g>
         </g>
        </g>
       </svg>
      </div>
     </div>
     <div class="book-front-cover">
      <img class="real-cover-img" src="assets/books/opac-27290.jpg" alt="Giáo trình Quản trị Logistics">
      <span class="cover-spine-crease" aria-hidden="true"></span>
     </div>
    </div>

    <!-- CENTERED SKYLINE & UTH VÕ OANH CAMPUS (Directly on pivot so campus stands dead-center between Left Port and Right Port) -->
    <div class="popup-piece piece-skyline" aria-hidden="true">
     <svg viewBox="0 0 180 112">
      <g fill="#C6DADA" opacity=".82">
       <rect x="10" y="56" width="20" height="56"/>
       <rect x="34" y="40" width="24" height="72"/>
       <path d="M74 112 V42 H78 V27 H82 V14 L86 3 L90 14 V25 H94 V40 H99 V112 Z"/>
       <rect x="108" y="46" width="24" height="66"/>
       <rect x="138" y="58" width="22" height="54"/>
      </g>
      <g fill="#F9FCFC" opacity=".58">
       <rect x="39" y="48" width="14" height="2"/><rect x="39" y="56" width="14" height="2"/>
       <rect x="81" y="30" width="9" height="2"/><rect x="80" y="42" width="11" height="2"/>
       <rect x="113" y="54" width="14" height="2"/><rect x="113" y="62" width="14" height="2"/>
      </g>
     </svg>
    </div>

    <div class="popup-piece piece-campus" data-part="campus" aria-hidden="true">
     <svg viewBox="0 0 368 206">
      <ellipse cx="184" cy="196" rx="164" ry="6.5" fill="#003C3E" opacity=".2"/>
      <!-- Waving flag above UTH Võ Oanh -->
      <g id="campus-flag">
       <line x1="168" y1="6" x2="168" y2="44" stroke="#476366" stroke-width="2"/>
       <g class="flag-wave">
        <path d="M169 8 Q181 6 194 11 L192 26 Q180 22 169 23 Z" fill="#C83B32"/>
        <polygon points="181,12.2 182.4,15.8 186.2,15.8 183.1,18 184.2,21.5 181,19.4 177.8,21.5 178.9,18 175.8,15.8 179.6,15.8" fill="#F5CE4B"/>
       </g>
      </g>
      <!-- Centered UTH Võ Oanh Facade -->
      <use href="#uth-facade" x="40" y="24" width="286" height="170"/>
      <!-- Left Phượng Tree flanking campus -->
      <g id="campus-phuong-tree" class="tree-sway">
       <path d="M29 194 C31 174 33 158 35 140 C37 158 39 174 41 194 Z" fill="#5A3D2B"/>
       <path d="M35 156 L14 140 M35 150 L56 136" stroke="#5A3D2B" stroke-width="3.2" stroke-linecap="round"/>
       <path d="M6 142 C4 128 18 118 32 120 C44 110 60 114 66 128 C72 138 66 150 52 152 C40 156 16 156 6 142 Z" fill="#2E6B42"/>
       <path d="M10 132 C12 120 26 112 38 116 C46 106 60 110 64 124 C70 130 64 140 54 138 C42 140 24 140 10 132 Z" fill="#C83B32"/>
       <path d="M18 126 C22 116 36 112 46 116 C56 118 60 126 54 132 C44 136 28 134 18 126 Z" fill="#E15B2F"/>
      </g>
      <!-- Right Green Campus Tree -->
      <g id="campus-right-tree" class="tree-sway">
       <path d="M332 194 L334 156 L340 156 L342 194 Z" fill="#5D4230"/>
       <path d="M337 160 L324 146 M337 156 L350 144" stroke="#5D4230" stroke-width="2.8" stroke-linecap="round"/>
       <path d="M318 148 C314 134 326 122 340 124 C354 126 362 138 357 150 C351 160 326 160 318 148 Z" fill="#2F6E47"/>
       <path d="M324 142 C324 130 334 124 345 128 C354 132 354 144 344 148 C334 152 324 148 324 142 Z" fill="#4B9159"/>
      </g>
      <!-- UTH Students on central academic plaza -->
      <g id="uth-students">
       <circle cx="134" cy="171" r="3.4" fill="#082022"/>
       <rect x="130.5" y="176" width="7" height="10" rx="1.5" fill="#FFFFFF" stroke="#005254" stroke-width=".8"/>
       <rect x="132" y="177.5" width="4" height="6" rx="1" fill="#018486"/>
       <path d="M132.5 186 L132 195 M135.5 186 L136 195" stroke="#003C3E" stroke-width="1.8" stroke-linecap="round"/>

       <circle cx="152" cy="173" r="3.2" fill="#082022"/>
       <rect x="148.5" y="178" width="7" height="9" rx="1.5" fill="#D6EFEF" stroke="#005254" stroke-width=".8"/>
       <rect x="150" y="179.5" width="4" height="5" rx="1" fill="#E9AD36"/>
       <path d="M150.5 187 L150 195 M153.5 187 L154 195" stroke="#003C3E" stroke-width="1.8" stroke-linecap="round"/>

       <circle cx="242" cy="173" r="3.1" fill="#082022"/>
       <rect x="239" y="178" width="6.5" height="9" rx="1.5" fill="#FFFFFF" stroke="#005254" stroke-width=".8"/>
       <path d="M240.5 187 L240 195 M243.5 187 L244 195" stroke="#003C3E" stroke-width="1.7" stroke-linecap="round"/>
      </g>
     </svg>
    </div>

    <!-- CROSS-RIVER UTH CONTAINER SHIP (Sails full river width Left Port <-> Right Port, synced with both cranes) -->
    <div class="popup-piece piece-ship-lane" data-part="ship" aria-hidden="true">
     <svg viewBox="0 0 442 96">
      <g class="ship-voyage-mover">
       <g class="ship-heading-flip">
        <g class="ship-bob-group">
         <ellipse cx="0" cy="82" rx="46" ry="5" fill="#003C3E" opacity=".28"/>
         <path class="ship-wake" d="M-56 80 Q-34 86 -12 81 T32 82 T54 79" fill="none" stroke="#C8F1F1" stroke-width="1.5" opacity=".7"/>
         <!-- Bridge superstructure (stern at left when sailing right) -->
         <rect x="-39" y="37" width="17" height="23" fill="#FFFFFF" stroke="#B6CFCF" stroke-width=".9"/>
         <polygon points="-22,37 -18,35 -18,58 -22,60" fill="#CFE0E1"/>
         <rect x="-36" y="29" width="13" height="8" fill="#FFFFFF" stroke="#B6CFCF" stroke-width=".8"/>
         <rect x="-40" y="31" width="19" height="2.6" fill="#005254"/>
         <rect x="-33" y="22" width="5.5" height="7" fill="#E9AD36"/>
         <rect x="-33" y="24.5" width="5.5" height="2" fill="#018486"/>
         <line x1="-30.2" y1="16" x2="-30.2" y2="22" stroke="#003C3E" stroke-width="1.3"/>
         <g fill="#003C3E">
          <rect x="-36" y="42" width="3.5" height="3.5"/><rect x="-30" y="42" width="3.5" height="3.5"/>
          <rect x="-36" y="49" width="3.5" height="3.5"/><rect x="-30" y="49" width="3.5" height="3.5"/>
         </g>
         <!-- Deck containers (base tier + synced hoistable Gold & Crimson boxes) -->
         <g id="ship-deck-containers">
          <rect x="-17" y="47" width="18" height="12" fill="#018486"/>
          <rect x="2" y="47" width="18" height="12" fill="#005B5E"/>
          <rect x="21" y="47" width="18" height="12" fill="#D14A32"/>
          <path d="M-12 49v8M-7 49v8M-2 49v8M7 49v8M12 49v8M17 49v8M26 49v8M31 49v8M36 49v8" stroke="#003C3E" stroke-width=".75" opacity=".34"/>
          <!-- Top-front Gold container (picked up by Left STS Crane) -->
          <g class="ship-cargo-gold">
           <rect x="-13" y="34" width="19" height="13" fill="#E9AD36"/>
           <path d="M-8 36v9M-3 36v9M2 36v9" stroke="#B57B13" stroke-width=".9"/>
          </g>
          <!-- Top-rear Crimson container (picked up by Right Portal Jib Crane) -->
          <g class="ship-cargo-crimson">
           <rect x="8" y="34" width="19" height="13" fill="#C83B32"/>
           <path d="M13 36v9M18 36v9M23 36v9" stroke="#8C201A" stroke-width=".9"/>
          </g>
         </g>
         <!-- Deep UTH Hull -->
         <path d="M-46 59 L48 59 L38 78 L-37 78 Z" fill="#003C3E"/>
         <path d="M-40 72 L41 72 L38 78 L-37 78 Z" fill="#C83B32"/>
         <path d="M-46 59 L48 59 L45 62.5 L-44 62.5 Z" fill="#018486"/>
         <text class="ship-hull-mark" x="2" y="70.5" text-anchor="middle" fill="#FFFFFF" font-family="Be Vietnam Pro,sans-serif" font-size="8.5" font-weight="700" letter-spacing="1.8">UTH</text>
        </g>
       </g>
      </g>
     </svg>
    </div>
   </div>
  </div>${pins}`
 }

 function researchStackSvg(){
  return `<svg class="research-stack-svg" viewBox="0 0 560 336" role="img" aria-label="Minh họa chồng giáo trình UTH cùng dải đánh dấu vàng tạo đường cho xe container">
   <defs>
    <linearGradient id="res-ribbon" x1="0" y1="0" x2="1" y2="1">
     <stop offset="0%" stop-color="#F7D167"/>
     <stop offset="52%" stop-color="#E9AD36"/>
     <stop offset="100%" stop-color="#BA7E14"/>
    </linearGradient>
    <linearGradient id="res-book-green" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0%" stop-color="#018486"/>
     <stop offset="100%" stop-color="#005254"/>
    </linearGradient>
    <linearGradient id="res-book-dark" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0%" stop-color="#005B5E"/>
     <stop offset="100%" stop-color="#003C3E"/>
    </linearGradient>
   </defs>
   <ellipse cx="268" cy="302" rx="242" ry="22" fill="#002224" opacity=".6"/>
   <g id="book-bottom">
    <path d="M34 236 L184 236 L350 221 L350 270 L184 288 L34 288 Z" fill="url(#res-book-dark)"/>
    <path d="M184 240 L342 226 L342 266 L184 282 Z" fill="#E8F2F2"/>
    <path d="M188 248 L338 235 M188 258 L338 245 M188 268 L338 255" stroke="#B6CFCF" stroke-width="1"/>
    <path d="M34 236 C22 236 20 288 34 288 L184 288 L184 236 Z" fill="url(#res-book-green)"/>
    <rect x="44" y="241" width="130" height="42" fill="none" stroke="#B9ECEC" stroke-width="1" opacity=".48"/>
    <text x="109" y="269" text-anchor="middle" fill="#C8F1F1" font-family="Source Serif 4 Variable,Georgia,serif" font-size="22" font-weight="600" letter-spacing="4">UTH</text>
   </g>
   <g id="book-middle">
    <path d="M42 178 L192 178 L356 164 L356 213 L192 231 L42 231 Z" fill="#C6DADA"/>
    <path d="M192 182 L348 169 L348 209 L192 225 Z" fill="#F2F7F7"/>
    <path d="M196 191 L344 179 M196 201 L344 189 M196 211 L344 199" stroke="#C5D8D9" stroke-width="1"/>
    <path d="M42 178 C30 178 28 231 42 231 L192 231 L192 178 Z" fill="#D6EFEF"/>
    <rect x="52" y="183" width="130" height="42" fill="none" stroke="#005B5E" stroke-width="1" opacity=".35"/>
    <text x="117" y="212" text-anchor="middle" fill="#005254" font-family="Source Serif 4 Variable,Georgia,serif" font-size="22" font-weight="600" letter-spacing="4">UTH</text>
   </g>
   <g id="book-top">
    <polygon points="46,125 204,94 346,113 194,137" fill="#018486"/>
    <polygon points="56,124 202,99 330,114 192,133" fill="#005B5E"/>
    <path d="M46 125 L194 125 L346 113 L346 160 L194 176 L46 176 Z" fill="url(#res-book-dark)"/>
    <path d="M194 129 L338 118 L338 156 L194 170 Z" fill="#ECF4F4"/>
    <path d="M198 137 L334 127 M198 147 L334 137 M198 157 L334 147" stroke="#BDD2D3" stroke-width="1"/>
    <path d="M46 125 C34 125 32 176 46 176 L194 176 L194 125 Z" fill="url(#res-book-green)"/>
    <rect x="56" y="130" width="128" height="41" fill="none" stroke="#E9AD36" stroke-width="1" opacity=".55"/>
    <text x="120" y="158" text-anchor="middle" fill="#E9AD36" font-family="Source Serif 4 Variable,Georgia,serif" font-size="21" font-weight="600" letter-spacing="4">UTH</text>
   </g>
   <g id="top-containers">
    <rect x="92" y="84" width="66" height="32" fill="#018486"/>
    <polygon points="158,84 166,79 166,111 158,116" fill="#005B5E"/>
    <path d="M102 87v26M112 87v26M122 87v26M132 87v26M142 87v26M150 87v26" stroke="#005254" stroke-width="1.3"/>
    <rect x="168" y="84" width="66" height="32" fill="#C83B32"/>
    <polygon points="234,84 242,79 242,111 234,116" fill="#8C201A"/>
    <path d="M178 87v26M188 87v26M198 87v26M208 87v26M218 87v26M226 87v26" stroke="#8E221B" stroke-width="1.3"/>
    <rect x="132" y="54" width="62" height="30" fill="#E9AD36"/>
    <polygon points="194,54 202,49 202,79 194,84" fill="#B57B13"/>
    <path d="M142 57v24M152 57v24M162 57v24M172 57v24M182 57v24" stroke="#B67D15" stroke-width="1.3"/>
   </g>
   <g id="gold-ribbon-road">
    <path d="M216 168 C270 166 262 228 302 252 C344 276 424 278 548 320 L404 330 C320 300 268 290 246 254 C228 226 238 184 194 176 Z" fill="url(#res-ribbon)"/>
    <path d="M218 174 C264 176 260 234 298 256 C340 280 410 286 518 322" fill="none" stroke="#FFF4C9" stroke-width="1.8" stroke-dasharray="10 8" opacity=".68"/>
   </g>
   <g id="uth-container-truck" class="research-truck">
    <ellipse cx="388" cy="280" rx="76" ry="8" fill="#6E4709" opacity=".34"/>
    <path d="M310 208 L402 222 L402 264 L310 248 Z" fill="#018486"/>
    <polygon points="310,208 332,200 422,214 402,222" fill="#2BB1B4"/>
    <path d="M324 214v32M338 216v32M352 218v32M366 220v32M380 222v32M394 224v32" stroke="#005254" stroke-width="1.3" opacity=".6"/>
    <text x="356" y="240" text-anchor="middle" fill="#FFFFFF" font-family="Be Vietnam Pro,sans-serif" font-size="16" font-weight="700" letter-spacing="2" transform="skewY(9)">UTH</text>
    <path d="M406 228 L436 234 L450 252 L450 274 L406 266 Z" fill="#FFFFFF"/>
    <polygon points="414,235 434,239 443,251 414,246" fill="#003C3E"/>
    <rect x="441" y="258" width="8" height="6" fill="#E9AD36"/>
    <path d="M310 248 L450 272 L450 278 L310 254 Z" fill="#003C3E"/>
    <g fill="#082022"><circle cx="334" cy="259" r="10"/><circle cx="358" cy="263" r="10"/><circle cx="432" cy="276" r="10.5"/></g>
    <g fill="#D6EFEF"><circle cx="334" cy="259" r="4.5"/><circle cx="358" cy="263" r="4.5"/><circle cx="432" cy="276" r="4.8"/></g>
   </g>
  </svg>`
 }

 return {defs,heroPopupBook,researchStackSvg}
})()
