/* =========================================================================
   ADDRESS WIDGET — Cascading Searchable State → District → Taluka → Village
   ---------------------------------------------------------------------
   Renders 4 searchable dropdowns into a container and keeps hidden
   <input> fields (or returns values via callback) so existing form-save
   logic can read state/district/taluka/village like normal fields.

   Usage:
     renderAddressWidget('containerId', 'prefix', {state:'Maharashtra',...})
     getAddressValue('prefix','state') -> string
     setAddressValue('prefix', {state, district, taluka, village})
     resetAddressWidget('prefix')
   ========================================================================= */

const ADDR_LEVELS = ['state','district','taluka','village'];
const ADDR_LABELS = {state:'State',district:'District',taluka:'Taluka',village:'Village'};
const ADDR_ICONS  = {state:'🗺️',district:'📍',taluka:'🏘️',village:'🏠'};

/** Returns option list for a given level based on currently selected parents. */
function addrOptions(level, sel){
  if(level==='state') return STATE_LIST;
  if(level==='district'){
    if(!sel.state || !LOCATION_DATA[sel.state]) return [];
    return Object.keys(LOCATION_DATA[sel.state].districts).sort();
  }
  if(level==='taluka'){
    if(!sel.state||!sel.district) return [];
    const d=LOCATION_DATA[sel.state]?.districts?.[sel.district];
    if(!d) return [];
    return Object.keys(d.talukas||{}).sort();
  }
  if(level==='village'){
    if(!sel.state||!sel.district||!sel.taluka) return [];
    const d=LOCATION_DATA[sel.state]?.districts?.[sel.district];
    if(!d) return [];
    return (d.talukas?.[sel.taluka])||[];
  }
  return [];
}

/** Renders a 4-field cascading address widget into #containerId. */
function renderAddressWidget(containerId, prefix, initial){
  initial = initial || {};
  const root = document.getElementById(containerId);
  if(!root) return;
  root.innerHTML = ADDR_LEVELS.map(level=>`
    <div class="fg addr-fg" data-level="${level}">
      <label>${ADDR_ICONS[level]} ${ADDR_LABELS[level]}${level==='state'?' <span class="req">*</span>':''}</label>
      <div class="addr-combo" id="${prefix}_${level}_combo">
        <input type="text" id="${prefix}_${level}_search" class="addr-search"
               placeholder="${level==='village'?'Type or select village…':'Search & select '+ADDR_LABELS[level].toLowerCase()+'…'}"
               autocomplete="off"
               oninput="addrFilter('${prefix}','${level}')"
               onfocus="addrOpen('${prefix}','${level}')"
               onblur="addrBlur('${prefix}','${level}')">
        <input type="hidden" id="${prefix}_${level}_value">
        <div class="addr-dropdown" id="${prefix}_${level}_list"></div>
      </div>
      <div class="vhint" id="${prefix}_${level}_hint"></div>
    </div>
  `).join('');

  // initialize selections
  window['_addr_'+prefix] = {state:'',district:'',taluka:'',village:''};
  window['_addrlevels_'+prefix] = ADDR_LEVELS;
  if(initial.state) setAddressValue(prefix, initial);
  else ADDR_LEVELS.forEach(l=>addrUpdateState(prefix,l));
}

/** Renders a 2-field State + District widget (used for Company addresses). */
function renderAddressWidgetShort(containerId, prefix, initial){
  initial = initial || {};
  const levels = ['state','district'];
  const root = document.getElementById(containerId);
  if(!root) return;
  root.innerHTML = levels.map(level=>`
    <div class="fg addr-fg" data-level="${level}">
      <label>${ADDR_ICONS[level]} ${ADDR_LABELS[level]}${level==='state'?' <span class="req">*</span>':''}</label>
      <div class="addr-combo" id="${prefix}_${level}_combo">
        <input type="text" id="${prefix}_${level}_search" class="addr-search"
               placeholder="Search & select ${ADDR_LABELS[level].toLowerCase()}…"
               autocomplete="off"
               oninput="addrFilter('${prefix}','${level}')"
               onfocus="addrOpen('${prefix}','${level}')"
               onblur="addrBlur('${prefix}','${level}')">
        <input type="hidden" id="${prefix}_${level}_value">
        <div class="addr-dropdown" id="${prefix}_${level}_list"></div>
      </div>
      <div class="vhint" id="${prefix}_${level}_hint"></div>
    </div>
  `).join('');

  window['_addr_'+prefix] = {state:'',district:'',taluka:'',village:''};
  window['_addrlevels_'+prefix] = levels;
  if(initial.state) setAddressValue(prefix, initial, levels);
  else levels.forEach(l=>addrUpdateState(prefix,l));
}

/** Programmatically set address values (used when editing an existing record). */
function setAddressValue(prefix, vals, levels){
  levels = levels || window['_addrlevels_'+prefix] || ADDR_LEVELS;
  const sel = window['_addr_'+prefix] || {state:'',district:'',taluka:'',village:''};
  levels.forEach(level=>{
    const v = vals[level] || '';
    sel[level] = v;
    const inp = document.getElementById(`${prefix}_${level}_search`);
    const hid = document.getElementById(`${prefix}_${level}_value`);
    if(inp) inp.value = v;
    if(hid) hid.value = v;
  });
  window['_addr_'+prefix] = sel;
  levels.forEach(level=>addrUpdateState(prefix, level));
}

/** Get a single address field's selected value. */
function getAddressValue(prefix, level){
  const sel = window['_addr_'+prefix];
  return sel ? (sel[level]||'') : '';
}

/** Reset/clear the widget (used when opening "Add new" modal). */
function resetAddressWidget(prefix, defaults){
  const levels = window['_addrlevels_'+prefix] || ADDR_LEVELS;
  setAddressValue(prefix, defaults || {}, levels);
  levels.forEach(level=>{
    if(!defaults || !defaults[level]){
      const sel = window['_addr_'+prefix];
      sel[level]='';
      const inp = document.getElementById(`${prefix}_${level}_search`);
      const hid = document.getElementById(`${prefix}_${level}_value`);
      if(inp) inp.value='';
      if(hid) hid.value='';
    }
  });
  levels.forEach(level=>addrUpdateState(prefix, level));
}

/** Enable/disable + placeholder text for each level based on parent selections. */
function addrUpdateState(prefix, level){
  const levels = window['_addrlevels_'+prefix] || ADDR_LEVELS;
  const sel = window['_addr_'+prefix];
  const inp = document.getElementById(`${prefix}_${level}_search`);
  if(!inp) return;
  const opts = addrOptions(level, sel);
  const idx = levels.indexOf(level);
  const parentLevel = idx>0 ? levels[idx-1] : null;
  const parentMissing = parentLevel && !sel[parentLevel];

  if(parentMissing){
    inp.disabled = true;
    inp.placeholder = `Select ${ADDR_LABELS[parentLevel]} first`;
  }else{
    inp.disabled = false;
    if(level==='village' && opts.length===0){
      inp.placeholder = 'No listed villages — type your village name';
    }else{
      inp.placeholder = `Search & select ${ADDR_LABELS[level].toLowerCase()}…`;
    }
  }
}

/** Render the filtered dropdown list for a level. */
function addrFilter(prefix, level){
  const sel = window['_addr_'+prefix];
  const inp = document.getElementById(`${prefix}_${level}_search`);
  const list = document.getElementById(`${prefix}_${level}_list`);
  const q = inp.value.trim().toLowerCase();
  let opts = addrOptions(level, sel);
  let filtered = q ? opts.filter(o=>o.toLowerCase().includes(q)) : opts;

  // For village level with no preset list, allow free text entry
  const allowFree = level==='village';

  if(filtered.length===0 && !allowFree){
    list.innerHTML = `<div class="addr-empty">No matches found</div>`;
  }else{
    let html = filtered.slice(0,80).map(o=>`<div class="addr-opt" onmousedown="addrSelect('${prefix}','${level}','${o.replace(/'/g,"\\'")}')">${o}</div>`).join('');
    if(allowFree && q && !opts.some(o=>o.toLowerCase()===q)){
      html += `<div class="addr-opt addr-opt-free" onmousedown="addrSelect('${prefix}','${level}','${q.replace(/'/g,"\\'")}',true)">➕ Use "<b>${inp.value.trim()}</b>" (custom village)</div>`;
    }
    list.innerHTML = html || `<div class="addr-empty">Start typing…</div>`;
  }
  list.classList.add('open');

  // mark hidden value as "uncommitted" while typing
  if(level!=='village'){
    const hid = document.getElementById(`${prefix}_${level}_value`);
    if(hid.value !== inp.value) {
      // don't clear immediately; selection confirmed only via addrSelect
    }
  }
}

/** Open dropdown on focus, populated with all current options. */
function addrOpen(prefix, level){
  const inp = document.getElementById(`${prefix}_${level}_search`);
  if(inp.disabled) return;
  addrFilter(prefix, level);
}

/** Close dropdown on blur (with small delay so mousedown selection registers). */
function addrBlur(prefix, level){
  setTimeout(()=>{
    const list = document.getElementById(`${prefix}_${level}_list`);
    if(list) list.classList.remove('open');
    // Validate: if free text doesn't match a committed value and level requires selection
    const sel = window['_addr_'+prefix];
    const inp = document.getElementById(`${prefix}_${level}_search`);
    const hid = document.getElementById(`${prefix}_${level}_value`);
    if(level!=='village'){
      if(inp.value.trim()==='' ){
        sel[level]=''; hid.value='';
      }else if(sel[level] !== inp.value.trim()){
        // user typed something but didn't pick from list -> revert to last committed value
        inp.value = sel[level] || '';
      }
    }else{
      // village: accept free text
      if(inp.value.trim()===''){ sel[level]=''; hid.value=''; }
      else { sel[level]=inp.value.trim(); hid.value=sel[level]; }
    }
  }, 150);
}

/** User picked an option from the dropdown. */
function addrSelect(prefix, level, value, isFree){
  const levels = window['_addrlevels_'+prefix] || ADDR_LEVELS;
  const sel = window['_addr_'+prefix];
  sel[level] = value;
  const inp = document.getElementById(`${prefix}_${level}_search`);
  const hid = document.getElementById(`${prefix}_${level}_value`);
  inp.value = value;
  hid.value = value;
  document.getElementById(`${prefix}_${level}_list`).classList.remove('open');

  // Clear all dependent (child) levels
  const idx = levels.indexOf(level);
  for(let i=idx+1;i<levels.length;i++){
    const childLevel = levels[i];
    sel[childLevel]='';
    const cInp=document.getElementById(`${prefix}_${childLevel}_search`);
    const cHid=document.getElementById(`${prefix}_${childLevel}_value`);
    if(cInp) cInp.value='';
    if(cHid) cHid.value='';
  }
  // Update enabled/disabled state + placeholders for this and child levels
  levels.forEach(l=>addrUpdateState(prefix,l));
}

/** Close all open address dropdowns (call on outside click). */
document.addEventListener('click', e=>{
  if(!e.target.closest('.addr-combo')){
    document.querySelectorAll('.addr-dropdown.open').forEach(d=>d.classList.remove('open'));
  }
});

/** Returns the full address as a single readable string (for table display etc). */
function formatAddress(vals){
  const parts=[vals.village,vals.taluka,vals.district,vals.state].filter(Boolean);
  return parts.length?parts.join(', '):'—';
}
