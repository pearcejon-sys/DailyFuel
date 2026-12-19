'use strict';const $=id=>document.getElementById(id);const key='dailyfuel-v1';const date=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};let data={target:2000,allowance:50,theme:'auto',entries:[],favourites:[]};try{const saved=localStorage.getItem(key);if(saved)data=JSON.parse(saved)}catch(e){$('message').textContent='Could not read saved diary.'}let foods=[];let editing=null;
const starterFavourites = [
  {
    "category": "Breakfast & drinks",
    "name": "Tea or coffee with milk",
    "qty": 1.0,
    "unit": "cup",
    "rate": 20.0
  },
  {
    "category": "Breakfast & drinks",
    "name": "Medium egg",
    "qty": 1.0,
    "unit": "item",
    "rate": 80.0
  },
  {
    "category": "Snacks & treats",
    "name": "Banana",
    "qty": 1.0,
    "unit": "item",
    "rate": 110.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Olive oil",
    "qty": 1.0,
    "unit": "tsp",
    "rate": 40.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Olive oil",
    "qty": 1.0,
    "unit": "tbsp",
    "rate": 120.0
  },
  {
    "category": "Snacks & treats",
    "name": "Mini Twister",
    "qty": 1.0,
    "unit": "item",
    "rate": 39.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Cucumber",
    "qty": 100.0,
    "unit": "g",
    "rate": 16.0
  },
  {
    "category": "Snacks & treats",
    "name": "Apple",
    "qty": 1.0,
    "unit": "item",
    "rate": 80.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Lettuce",
    "qty": 100.0,
    "unit": "g",
    "rate": 15.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Medium baked potato",
    "qty": 1.0,
    "unit": "item",
    "rate": 190.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Tomato",
    "qty": 100.0,
    "unit": "g",
    "rate": 20.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Tinned tuna",
    "qty": 1.0,
    "unit": "tin",
    "rate": 112.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Cooked chicken breast",
    "qty": 100.0,
    "unit": "g",
    "rate": 140.0
  },
  {
    "category": "Snacks & treats",
    "name": "Strawberries",
    "qty": 100.0,
    "unit": "g",
    "rate": 33.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Prawns",
    "qty": 100.0,
    "unit": "g",
    "rate": 100.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Light mayonnaise",
    "qty": 1.0,
    "unit": "tbsp",
    "rate": 40.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Parmesan",
    "qty": 1.0,
    "unit": "tbsp",
    "rate": 22.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Anchovies",
    "qty": 1.0,
    "unit": "item",
    "rate": 8.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Mushrooms",
    "qty": 100.0,
    "unit": "g",
    "rate": 10.0
  },
  {
    "category": "Breakfast & drinks",
    "name": "Muesli",
    "qty": 80.0,
    "unit": "g",
    "rate": 400.0
  },
  {
    "category": "Breakfast & drinks",
    "name": "Porridge oats",
    "qty": 40.0,
    "unit": "g",
    "rate": 380.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Baked beans",
    "qty": 0.5,
    "unit": "tin",
    "rate": 340.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Light salad cream",
    "qty": 1.0,
    "unit": "tbsp",
    "rate": 55.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Cheddar",
    "qty": 30.0,
    "unit": "g",
    "rate": 400.0
  },
  {
    "category": "Breakfast & drinks",
    "name": "Semi-skimmed milk",
    "qty": 100.0,
    "unit": "ml",
    "rate": 50.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Pasta",
    "qty": 100.0,
    "unit": "g",
    "rate": 150.0
  },
  {
    "category": "Ingredients & sides",
    "name": "New potatoes",
    "qty": 100.0,
    "unit": "g",
    "rate": 75.0
  },
  {
    "category": "Breakfast & drinks",
    "name": "Squash",
    "qty": 1.0,
    "unit": "pint",
    "rate": 10.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Rice",
    "qty": 150.0,
    "unit": "g",
    "rate": 133.33333333
  },
  {
    "category": "Ingredients & sides",
    "name": "Sourdough bread",
    "qty": 100.0,
    "unit": "g",
    "rate": 240.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Jackson's bread",
    "qty": 1.0,
    "unit": "slice",
    "rate": 105.0
  },
  {
    "category": "Snacks & treats",
    "name": "Rice Krispies Squares",
    "qty": 1.0,
    "unit": "bar",
    "rate": 156.0
  },
  {
    "category": "Sandwiches & lunches",
    "name": "BLT sandwich",
    "qty": 1.0,
    "unit": "item",
    "rate": 324.0
  },
  {
    "category": "Sandwiches & lunches",
    "name": "Ham salad sandwich",
    "qty": 1.0,
    "unit": "item",
    "rate": 345.0
  },
  {
    "category": "Sandwiches & lunches",
    "name": "Tuna sandwich",
    "qty": 1.0,
    "unit": "item",
    "rate": 325.0
  },
  {
    "category": "Sandwiches & lunches",
    "name": "Pastrami sandwich",
    "qty": 1.0,
    "unit": "item",
    "rate": 350.0
  },
  {
    "category": "Main meals",
    "name": "Tuna Nap",
    "qty": 1.0,
    "unit": "portion",
    "rate": 500.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Standard sausage",
    "qty": 1.0,
    "unit": "item",
    "rate": 170.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Olive bread",
    "qty": 1.0,
    "unit": "portion",
    "rate": 194.0
  },
  {
    "category": "Ingredients & sides",
    "name": "M&S Caesar dressing",
    "qty": 1.0,
    "unit": "tbsp",
    "rate": 66.0
  },
  {
    "category": "Main meals",
    "name": "Chicken dippers",
    "qty": 5.0,
    "unit": "item",
    "rate": 46.8
  },
  {
    "category": "Ingredients & sides",
    "name": "Wafer-thin ham",
    "qty": 1.0,
    "unit": "slice",
    "rate": 15.0
  },
  {
    "category": "Snacks & treats",
    "name": "Mini Eggs",
    "qty": 1.0,
    "unit": "item",
    "rate": 16.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Ketchup",
    "qty": 1.0,
    "unit": "tbsp",
    "rate": 17.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Bacon",
    "qty": 1.0,
    "unit": "rasher",
    "rate": 56.0
  },
  {
    "category": "Sandwiches & lunches",
    "name": "Submarine roll",
    "qty": 1.0,
    "unit": "item",
    "rate": 626.0
  },
  {
    "category": "Sandwiches & lunches",
    "name": "Chicken, salad and mayo sandwich (own bread)",
    "qty": 1.0,
    "unit": "item",
    "rate": 356.0
  },
  {
    "category": "Snacks & treats",
    "name": "Banana bar",
    "qty": 1.0,
    "unit": "bar",
    "rate": 129.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Harry Ramsden's Chips",
    "qty": 100.0,
    "unit": "g",
    "rate": 171.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Side salad",
    "qty": 1.0,
    "unit": "portion",
    "rate": 40.0
  },
  {
    "category": "Main meals",
    "name": "Chilli and rice",
    "qty": 1.0,
    "unit": "portion",
    "rate": 600.0
  },
  {
    "category": "Main meals",
    "name": "Stir-fry",
    "qty": 1.0,
    "unit": "portion",
    "rate": 580.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Garlic baguette",
    "qty": 1.0,
    "unit": "item",
    "rate": 575.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Garlic baguette",
    "qty": 1.0,
    "unit": "slice",
    "rate": 64.0
  },
  {
    "category": "Ingredients & sides",
    "name": "Cooked broccoli",
    "qty": 100.0,
    "unit": "g",
    "rate": 35.0
  }
];
const units = ["g", "ml", "portion", "item", "slice", "tsp", "tbsp", "tin", "cup", "pint", "bar", "rasher"];
const favouriteKey=f=>f.name.trim().toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ')+'|'+f.unit;
function migrateFavourites(d){
 if(d.favouritesSeeded13===true)return false;
 const keys=new Set(d.favourites.map(favouriteKey));
 for(const f of starterFavourites){const k=favouriteKey(f);if(!keys.has(k)){d.favourites.push({...f});keys.add(k)}}
 d.favouritesSeeded13=true;
 return true;
}
let favouriteBeingEdited=null;
function portion(f){return f.qty||(['g','ml'].includes(f.unit)?100:1)}
function portionCalories(f){return Math.round(portion(f)*f.rate/(['g','ml'].includes(f.unit)?100:1))}
function cancelFavouriteEdit(){favouriteBeingEdited=null;$('foodSubmit').textContent='Add food';$('cancelFavouriteEdit').hidden=true;$('fav').disabled=false}
function chooseFavourite(f,edit=false){editing=null;cancelFavouriteEdit();fill(f);$('fav').checked=false;if(edit){favouriteBeingEdited=f;$('foodSubmit').textContent='Save favourite changes';$('cancelFavouriteEdit').hidden=false;$('fav').disabled=true}$('foodForm').scrollIntoView({behavior:'smooth',block:'start'})}
function renderFavourites(){
 const list=$('favourites');list.replaceChildren();
 const q=$('favouriteSearch').value.toLowerCase().trim();
 const groups=['Breakfast & drinks','Sandwiches & lunches','Main meals','Ingredients & sides','Snacks & treats','Other favourites'];
 const selected=data.favourites.filter(f=>f.name.toLowerCase().includes(q));
 for(const group of groups){const fs=selected.filter(f=>(groups.includes(f.category)?f.category:'Other favourites')===group).sort((a,b)=>a.name.localeCompare(b.name,'en-GB'));if(!fs.length)continue;
 const heading=document.createElement('h3');heading.className='fav-heading';heading.textContent=group;list.append(heading);
 for(const f of fs)row(list,f.name,portion(f)+' '+f.unit+' · '+portionCalories(f)+' kcal',[['Use',()=>chooseFavourite(f)],['Edit',()=>chooseFavourite(f,true)],['Delete',()=>{if(confirm('Delete this favourite?')){if(favouriteBeingEdited===f)cancelFavouriteEdit();data.favourites=data.favourites.filter(x=>x!==f);save();renderFavourites();search()}}]])
 }
 if(!selected.length)list.textContent='No matching favourites.';
 $('favouriteCount').textContent=data.favourites.length;
}
function save(){try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){$('message').textContent='Storage failed. Export a backup before closing.';return false}}function notify(s){$('message').textContent=s}function row(parent,name,detail,actions){const el=document.createElement('div');el.className='entry';const info=document.createElement('div');const b=document.createElement('b');b.textContent=name;const sm=document.createElement('small');sm.textContent=detail;info.append(b,sm);el.append(info);for(const [label,fn] of actions){const btn=document.createElement('button');btn.textContent=label;btn.onclick=fn;el.append(btn)}parent.append(el)}function dialColour(ratio){const stops=[[0,[53,173,104]],[.25,[53,173,104]],[.5,[199,189,37]],[.65,[229,181,28]],[.8,[237,148,30]],[.9,[239,100,39]],[1,[223,57,57]]];const x=Math.max(0,Math.min(1,ratio));for(let i=1;i<stops.length;i++){const [b,bc]=stops[i], [a,ac]=stops[i-1];if(x<=b){const t=(x-a)/(b-a);return 'rgb('+ac.map((v,k)=>Math.round(v+(bc[k]-v)*t)).join(',')+')'}}return '#df3939'}function render(){const list=data.entries.filter(e=>e.day===$('day').value);const food=list.filter(e=>e.type==='food').reduce((a,e)=>a+e.cal,0);const burn=list.filter(e=>e.type==='exercise').reduce((a,e)=>a+e.cal,0);const credit=Math.round(burn*data.allowance/100),budget=data.target+credit,left=budget-food;$('goal').textContent=data.target;$('eaten').textContent=food;$('credit').textContent=credit;$('remaining').textContent=Math.abs(left).toLocaleString('en-GB');$('status').textContent=left<0?'kcal over target':'kcal remaining';$('ring').style.setProperty('--progress',Math.min(360,360*food/budget)+'deg');$('ring').style.setProperty('--ring',dialColour(food/budget));$('diary').replaceChildren();if(!list.length)$('diary').textContent='Nothing logged for this day.';for(const e of list)row($('diary'),e.name,`${e.type==='food'?e.meal+' · '+e.qty+' '+e.unit:'Exercise'} · ${e.cal} kcal`,[['Edit',()=>{cancelFavouriteEdit();editing=e.id;if(e.type==='food'){fill(e);$('qty').value=e.qty;$('meal').value=e.meal;preview();$('foodForm').scrollIntoView()}else{$('activity').value=e.name;$('burn').value=e.cal;$('exerciseForm').scrollIntoView()}notify('Editing entry — submit to save.')}],['Delete',()=>{if(confirm('Delete this entry?')){data.entries=data.entries.filter(x=>x.id!==e.id);save();render()}}]]);renderFavourites()}function preview(){const u=$('unit').value;$('rateLabel').firstChild.textContent='kcal per '+(['g','ml'].includes(u)?'100 ':'')+u;const n=Number($('qty').value)*Number($('rate').value)/(['g','ml'].includes(u)?100:1);$('preview').textContent=$('rate').value?`Estimated total: ${Math.round(n)} kcal`:'';return Math.round(n)}function fill(f){$('name').value=f.name;$('unit').value=f.unit;$('rate').value=f.rate;$('qty').value=f.qty||(['g','ml'].includes(f.unit)?100:1);preview()}function search(){const q=$('search').value.toLowerCase().trim();$('results').replaceChildren();if(!q)return;for(const f of [...data.favourites,...foods].filter(f=>f.name.toLowerCase().includes(q)).slice(0,12)){const b=document.createElement('button');b.textContent=f.name+' · '+portion(f)+' '+f.unit+' · '+portionCalories(f)+' kcal';b.onclick=()=>{chooseFavourite(f);$('search').value='';search()};$('results').append(b)}}function add(e){const old=data.entries.find(x=>x.id===editing&&x.type===e.type);if(old){e.id=old.id;e.day=old.day;data.entries=data.entries.map(x=>x.id===old.id?e:x)}else{e.id=crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random();e.day=$('day').value;data.entries.push(e)}editing=null;save();render()}$('day').value=date();$('day').onchange=()=>{editing=null;cancelFavouriteEdit();render()};$('favouriteSearch').oninput=renderFavourites;$('cancelFavouriteEdit').onclick=()=>{cancelFavouriteEdit();$('foodForm').reset();preview()};$('search').oninput=search;for(const id of ['qty','rate','unit'])$(id).oninput=preview;$('foodForm').onsubmit=e=>{e.preventDefault();const f={type:'food',name:$('name').value.trim(),qty:Number($('qty').value),unit:$('unit').value,rate:Number($('rate').value),meal:$('meal').value,cal:preview()};if(!f.name||!Number.isFinite(f.cal))return;if(favouriteBeingEdited){const old=favouriteBeingEdited;if(data.favourites.some(x=>x!==old&&favouriteKey(x)===favouriteKey(f)))return notify('A favourite already exists with that name and unit.');data.favourites=data.favourites.map(x=>x===old?{...f,category:old.category}:x);cancelFavouriteEdit();save();render();search();e.target.reset();preview();notify('Favourite updated.');return}if($('fav').checked){const old=data.favourites.find(x=>favouriteKey(x)===favouriteKey(f));data.favourites=data.favourites.filter(x=>favouriteKey(x)!==favouriteKey(f));data.favourites.push({...f,category:old?.category||'Other favourites'})}add(f);e.target.reset();preview()};$('exerciseForm').onsubmit=e=>{e.preventDefault();add({type:'exercise',name:$('activity').value.trim(),cal:Number($('burn').value)});e.target.reset()};$('estimate').onclick=()=>{const w=Number($('weight').value),m=Number($('minutes').value);if(w<=0||m<=0)return notify('Enter weight and duration.');$('burn').value=Math.max(1,Math.round((Number($('met').value)-1)*3.5*w/200*m));$('activity').value=$('met').selectedOptions[0].textContent+' – '+m+' min'};function settings(){$('target').value=data.target;$('allowance').value=data.allowance;$('theme').value=data.theme;document.documentElement.dataset.theme=data.theme}$('saveSettings').onclick=()=>{if(!$('target').checkValidity()||!$('allowance').checkValidity()||!Number($('target').value)||$('allowance').value==='')return notify('Enter a positive target and allowance from 0 to 100.');data.target=Number($('target').value);data.allowance=Number($('allowance').value);data.theme=$('theme').value;save();settings();render()};$('export').onclick=()=>{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=url;a.download='DailyFuel-'+date()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};$('import').onchange=async()=>{try{const f=$('import').files[0];if(!f)return;const d=JSON.parse(await f.text());const validNum=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0;const validFood=e=>typeof e.name==='string'&&validNum(e.rate)&&validNum(e.qty)&&units.includes(e.unit);if(!validNum(d.target)||d.target===0||!validNum(d.allowance)||d.allowance>100||!['auto','light','dark'].includes(d.theme)||!Array.isArray(d.entries)||!Array.isArray(d.favourites)||!d.favourites.every(validFood)||!d.entries.every(e=>typeof e.id==='string'&&typeof e.name==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)&&validNum(e.cal)&&(e.type==='exercise'||(e.type==='food'&&validFood(e)&&typeof e.meal==='string'))))throw Error();if(confirm('Replace the current diary with this backup?')){data=d;editing=null;cancelFavouriteEdit();migrateFavourites(data);save();settings();render();search();notify('Backup restored.')}}catch(e){notify('Invalid backup file.')}finally{$('import').value=''}};if(migrateFavourites(data))save();settings();render();preview();fetch('foods.json').then(r=>r.json()).then(f=>{foods=f;search()}).catch(()=>notify('Food database unavailable; manual entry still works.'));if('serviceWorker'in navigator){let reloading=false;const hadController=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!reloading){reloading=true;location.reload()}});navigator.serviceWorker.register('service-worker.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>notify('Offline installation unavailable.'));}
