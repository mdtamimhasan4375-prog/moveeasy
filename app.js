"use strict";
/* MoveEasy — Dhaka moving & packing. All data and systems run in the browser. */
const PHONE = "+880 1700-123456";
const PHONE_LINK = "tel:+8801700123456";
const EMAIL = "hello@moveeasy.com.bd";

const SERVICES = [
 {id:"home-1-2-room",name:"Home Shifting — 1 to 2 Room Flat",cat:"Home Shifting",price:8500,unit:"flat rate",dur:"3–5 hours",rating:4.9,reviews:1240,img:"images/svc-home-12.jpg",desc:"Complete shifting for a 1–2 room flat anywhere in Dhaka: trained crew, covered truck, furniture wrapping and room-to-room placement in your new home.",includes:["3 trained movers + supervisor","Covered 1.5-ton truck","Furniture blanket wrapping","Bed & wardrobe dismantle and refit","Room-wise box labelling"]},
 {id:"home-3-room",name:"Home Shifting — 3 Room Flat",cat:"Home Shifting",price:14500,unit:"flat rate",dur:"5–7 hours",rating:4.9,reviews:1875,img:"images/svc-home-3.jpg",desc:"Our most booked move. A 4-person crew packs, carries and sets up a full 3-room family flat in a single day, with lift booking handled by us.",includes:["4 trained movers + supervisor","Covered 2.5-ton truck","Full packing materials included","Fridge, washing machine & TV handling","Lift / stair carry up to 5 floors"]},
 {id:"home-4-5-room",name:"Home Shifting — 4 to 5 Room / Duplex",cat:"Home Shifting",price:22000,unit:"flat rate",dur:"Full day",rating:4.8,reviews:642,img:"images/svc-home-45.jpg",desc:"Large family homes and duplexes moved by a 6-person crew with two trucks when needed, a dedicated move coordinator and next-day unpacking support.",includes:["6 trained movers + coordinator","Up to 2 covered trucks","Premium packing for every room","Piano, safe & heavy-item handling","Free post-move cleaning of new flat"]},
 {id:"office-relocation",name:"Office Relocation",cat:"Office & Corporate",price:28500,unit:"from",dur:"1–2 days",rating:4.9,reviews:318,img:"images/svc-office.jpg",desc:"Weekend and overnight office moves across Dhaka so your team loses zero working hours. IT equipment, files and workstations packed, labelled and reinstalled desk by desk.",includes:["Move coordinator & floor plan","IT & server-safe packing","Workstation dismantle and setup","Confidential file handling","Night / weekend scheduling"]},
 {id:"packing-only",name:"Packing Only Service",cat:"Packing",price:4500,unit:"from",dur:"2–4 hours",rating:4.8,reviews:906,img:"images/svc-packing.jpg",desc:"Professional packers bring cartons, bubble wrap, foam and tape, then pack your whole home room by room with an inventory list you keep.",includes:["All cartons & wrapping materials","Room-wise inventory list","Fragile-item special wrapping","Wardrobe boxes for clothes","Boxes sealed & labelled"]},
 {id:"unpacking-setup",name:"Unpacking & Home Setup",cat:"Packing",price:3800,unit:"from",dur:"2–3 hours",rating:4.8,reviews:521,img:"images/svc-unpacking.jpg",desc:"We open every box, place furniture where you point, hang curtains, set up beds and take all the packing waste away with us.",includes:["Furniture placement & assembly","Curtain & picture hanging","Kitchen shelf arrangement","Packing-waste removal","Same-day booking available"]},
 {id:"furniture-moving",name:"Furniture Moving & Rearranging",cat:"Home Shifting",price:3200,unit:"from",dur:"1–3 hours",rating:4.7,reviews:733,img:"images/svc-furniture.jpg",desc:"Single sofas, beds, wardrobes and dining sets moved across town or rearranged inside your home, wrapped in blankets and corner guards.",includes:["2–3 movers with trolley","Blanket & corner protection","Stair carry included","Dismantle / refit of beds","Same-day slots"]},
 {id:"piano-heavy",name:"Piano & Heavy Item Moving",cat:"Special Care",price:9500,unit:"from",dur:"2–4 hours",rating:5.0,reviews:164,img:"images/svc-piano.jpg",desc:"Upright and grand pianos, iron safes, treadmills and stone-top tables moved by our heavy-item specialists with piano dollies and lifting straps.",includes:["4 heavy-item specialists","Piano dolly & lifting straps","Floor & wall protection","Stair-climb equipment","Damage protection up to ৳2,00,000"]},
 {id:"truck-with-crew",name:"Truck Rental with Crew",cat:"Transport",price:6500,unit:"per trip",dur:"Up to 4 hours",rating:4.7,reviews:458,img:"images/svc-truck.jpg",desc:"A covered truck with driver and two loaders for your own packing plan. Choose 1.5, 2.5 or 3.5-ton sizes, fuel and tolls inside Dhaka included.",includes:["Covered truck + driver","2 loaders included","Fuel & city tolls included","Extra hours at ৳900/hour","GPS-tracked vehicle"]},
 {id:"intercity-move",name:"Intercity Move — Dhaka to Chattogram & Beyond",cat:"Transport",price:32000,unit:"from",dur:"1–2 days",rating:4.8,reviews:289,img:"images/svc-intercity.jpg",desc:"Dhaka to Chattogram, Sylhet, Khulna, Rajshahi and every district town. Highway-grade packing, sealed truck and live location sharing until delivery.",includes:["Highway-grade double packing","Sealed, GPS-tracked truck","Live location for family","Delivery-day crew at destination","Transit protection included"]},
 {id:"storage",name:"Household Storage — Monthly",cat:"Extras",price:3500,unit:"per month",dur:"Monthly",rating:4.8,reviews:377,img:"images/svc-storage.jpg",desc:"Clean, CCTV-monitored storage units in Tejgaon and Uttara for the gap between homes. Pay monthly, access your things any day from 8am to 8pm.",includes:["CCTV & fire-safe facility","Units from 50 to 400 sq ft","Free pickup within Dhaka","Pest control every month","Access 7 days a week"]},
 {id:"cleaning-after-move",name:"Cleaning After Move",cat:"Extras",price:4200,unit:"from",dur:"3–5 hours",rating:4.7,reviews:614,img:"images/svc-cleaning.jpg",desc:"Deep cleaning of the flat you are leaving (to protect your deposit) or the one you are entering, including kitchen degreasing and bathroom descaling.",includes:["Full flat deep clean","Kitchen & bathroom detailing","Floor scrubbing","Window & balcony wash","Deposit-handover ready"]},
 {id:"ac-dismantle-refit",name:"AC Dismantle & Refit",cat:"Extras",price:2800,unit:"per AC",dur:"1–2 hours",rating:4.8,reviews:845,img:"images/svc-ac.jpg",desc:"Certified AC technicians remove your split AC without losing gas, transport it safely and refit it in the new home with a cooling test.",includes:["Gas-safe removal","Copper pipe & bracket check","Refit with vacuum test","Cooling performance check","30-day service warranty"]},
 {id:"wardrobe-packing",name:"Wardrobe & Clothes Packing",cat:"Packing",price:2400,unit:"from",dur:"1–2 hours",rating:4.9,reviews:402,img:"images/svc-wardrobe.jpg",desc:"Hanging clothes travel in tall wardrobe cartons so sarees, suits and panjabis arrive crease-free and go straight onto the rail.",includes:["Tall wardrobe cartons","Hanger-to-hanger transfer","Shoe & bag packing","Seasonal clothes vacuum bags","Unpack-to-rail option"]},
 {id:"kitchen-packing",name:"Kitchen Packing Specialists",cat:"Packing",price:2600,unit:"from",dur:"2–3 hours",rating:4.9,reviews:558,img:"images/svc-kitchen.jpg",desc:"Crockery, glassware, spices and appliances packed piece by piece in dish cartons with dividers, so the first cup of tea in the new home is easy.",includes:["Dish cartons with dividers","Glass & ceramic wrapping","Spice & dry-food sealing","Appliance foam packing","First-night essentials box"]},
 {id:"fragile-art",name:"Fragile, Art & Antique Handling",cat:"Special Care",price:5500,unit:"from",dur:"2–4 hours",rating:5.0,reviews:197,img:"images/svc-fragile.jpg",desc:"Paintings, mirrors, chandeliers, musical instruments and family antiques crated in foam and plywood, carried by hand and insured in transit.",includes:["Custom foam crating","Hand-carry, never stacked","Photo condition report","Transit insurance included","White-glove placement"]},
 {id:"same-day-express",name:"Same-Day Express Move",cat:"Transport",price:9900,unit:"from",dur:"Within 6 hours",rating:4.8,reviews:431,img:"images/svc-express.jpg",desc:"Lease ended suddenly? Book before 2pm and our express crew packs and moves a 1–3 room flat the same evening, anywhere in Dhaka.",includes:["Crew dispatched within 2 hours","Packing materials on board","Evening & night slots","Priority truck allocation","Move coordinator on call"]},
 {id:"student-move",name:"Student & Bachelor Move",cat:"Home Shifting",price:3900,unit:"flat rate",dur:"2–3 hours",rating:4.8,reviews:689,img:"images/svc-student.jpg",desc:"Mess, hostel and sublet moves for students and young professionals: bed, table, books and bags shifted with a pickup and two friendly movers.",includes:["Pickup + 2 movers","Books & PC safe packing","Hostel / mess friendly timing","Student ID discount applied","Share-with-friend option"]},
 {id:"senior-move",name:"Senior Citizen Move Care",cat:"Special Care",price:12500,unit:"from",dur:"Full day, unhurried",rating:5.0,reviews:238,img:"images/svc-senior.jpg",desc:"A patient, unhurried move for parents and grandparents: familiar items set up first, medicines and essentials hand-carried, family kept updated at every step.",includes:["Patient, trained senior crew","Essentials hand-carried","Furniture set up before arrival ends","Family WhatsApp updates","Next-day check-in call"]},
 {id:"corporate-bulk",name:"Corporate & Bulk Relocation",cat:"Office & Corporate",price:75000,unit:"from",dur:"Planned project",rating:4.9,reviews:96,img:"images/svc-corporate.jpg",desc:"Head offices, warehouses, banks and hospital departments relocated under a project plan with asset tagging, insurance and a single point of contact.",includes:["Project manager & asset tagging","Insurance & compliance papers","Phased night moves","Warehouse racking support","Post-move audit report"]},
 {id:"loading-labour",name:"Loading & Unloading Labour",cat:"Transport",price:2200,unit:"from",dur:"2 hours",rating:4.6,reviews:512,img:"images/svc-labour.jpg",desc:"Strong, experienced loaders by the hour for your own truck or pickup — stairs, narrow lanes and heavy wardrobes handled safely.",includes:["2–6 loaders, your choice","Trolley & straps included","Stair & lane carrying","Hourly extension available","Supervisor on request"]},
 {id:"boxes-materials",name:"Boxes & Packing Materials Supply",cat:"Packing",price:1500,unit:"starter kit",dur:"Delivered in 24h",rating:4.7,reviews:844,img:"images/svc-materials.jpg",desc:"Sturdy double-wall cartons, bubble wrap, foam sheets, tape and markers delivered to your door, with free pickup of unused sealed kits.",includes:["20 double-wall cartons","Bubble wrap & foam sheets","Tape, cutter & markers","Free delivery in Dhaka","Unused kit return"]},
];

const MOVERS = [
 {id:"rahim",name:"Rahim Uddin",role:"Crew Leader",exp:9,moves:1420,rating:5.0,reviews:486,area:"Mirpur & Pallabi",img:"images/mover-1.jpg",skills:["Large flats","Stair carries","Team leading"]},
 {id:"sumon",name:"Sumon Das",role:"Heavy-Item Specialist",exp:8,moves:980,rating:4.9,reviews:301,area:"Tejgaon & Farmgate",img:"images/mover-2.jpg",skills:["Piano & safes","Trolley work","Loading"]},
 {id:"farhana",name:"Farhana Akter",role:"Packing Specialist",exp:6,moves:860,rating:5.0,reviews:412,area:"Dhanmondi & Mohammadpur",img:"images/mover-3.jpg",skills:["Kitchen packing","Wardrobes","Fragile items"]},
 {id:"tanvir",name:"Tanvir Hasan",role:"Move Coordinator",exp:7,moves:1150,rating:4.9,reviews:358,area:"Uttara & Airport",img:"images/mover-4.jpg",skills:["Office moves","Inventory","Scheduling"]},
 {id:"arif",name:"Arif Chowdhury",role:"Senior Mover",exp:10,moves:1630,rating:4.9,reviews:529,area:"Gulshan & Banani",img:"images/mover-5.jpg",skills:["Duplex homes","Furniture refit","Senior moves"]},
 {id:"nasrin",name:"Nasrin Sultana",role:"Packing Specialist",exp:5,moves:640,rating:4.9,reviews:287,area:"Badda & Rampura",img:"images/mover-6.jpg",skills:["Clothes & sarees","Books","Labelling"]},
 {id:"imran",name:"Imran Hossain",role:"Senior Mover",exp:6,moves:790,rating:4.8,reviews:244,area:"Motijheel & Wari",img:"images/mover-7.jpg",skills:["Narrow lanes","Old Dhaka","Express moves"]},
 {id:"shakil",name:"Shakil Ahmed",role:"Crew Leader",exp:8,moves:1210,rating:4.9,reviews:393,area:"Bashundhara & Baridhara",img:"images/mover-8.jpg",skills:["Family flats","AC handling","Storage runs"]},
 {id:"arifin",name:"Arifin Islam",role:"Mover & Driver",exp:7,moves:905,rating:4.8,reviews:276,area:"Jatrabari & Demra",img:"images/mover-9.jpg",skills:["Intercity driving","Truck loading","Night moves"]},
 {id:"priya",name:"Priya Rani",role:"Fragile & Art Handler",exp:6,moves:720,rating:5.0,reviews:331,area:"Banani & Gulshan",img:"images/mover-10.jpg",skills:["Art & antiques","Ceramics","Crating"]},
];

const AREAS = [
 ["Uttara","North Dhaka","45–60 min",0],["Mirpur","North Dhaka","40–55 min",0],["Pallabi","North Dhaka","45–60 min",0],
 ["Dhanmondi","Central Dhaka","30–45 min",0],["Mohammadpur","Central Dhaka","35–50 min",0],["Gulshan","East Dhaka","35–50 min",500],
 ["Banani","East Dhaka","35–50 min",500],["Baridhara","East Dhaka","40–55 min",500],["Bashundhara R/A","East Dhaka","45–60 min",500],
 ["Badda","East Dhaka","40–55 min",0],["Rampura","East Dhaka","40–55 min",0],["Khilgaon","East Dhaka","45–60 min",0],
 ["Motijheel","South Dhaka","40–55 min",0],["Wari","South Dhaka","45–60 min",0],["Jatrabari","South Dhaka","50–70 min",0],
 ["Lalbagh","Old Dhaka","50–70 min",300],["Hazaribagh","Old Dhaka","45–60 min",300],["Tejgaon","Central Dhaka","30–45 min",0],
 ["Farmgate","Central Dhaka","30–45 min",0],["Keraniganj","Greater Dhaka","60–90 min",1000]
].map(a=>({name:a[0],zone:a[1],eta:a[2],fee:a[3]}));

const ADDONS = [
 {id:"packing",name:"Full packing by our team",price:3500},
 {id:"unpacking",name:"Unpacking & setup at new home",price:3000},
 {id:"ac",name:"AC dismantle & refit (per AC)",price:2800},
 {id:"cleaning",name:"Deep cleaning of new flat",price:4200},
 {id:"storage",name:"7 days storage between homes",price:2500},
 {id:"insurance",name:"Extra damage protection up to ৳5,00,000",price:1200},
 {id:"extra-mover",name:"Extra mover for faster finish",price:1500},
 {id:"boxes",name:"20 extra cartons with tape & wrap",price:1500},
];

const REVIEWS = [
 {name:"Sharmin Akter",area:"Mirpur → Uttara",stars:5,text:"Booked at 9 in the morning, crew arrived by 11. Every box was labelled room-wise and not a single glass broke. The flat rate stayed the flat rate — no surprise charges at the end."},
 {name:"Engr. Mahmudul Hasan",area:"Dhanmondi → Bashundhara",stars:5,text:"They moved our 4-room flat including a piano and two ACs in one day. Rahim's team wrapped everything like it was their own. Worth every taka."},
 {name:"Tania Rahman",area:"Office move, Gulshan",stars:5,text:"Our 22-person office shifted over a weekend and Monday morning everything just worked — desks, PCs, even the printer. The coordinator's floor plan made it painless."},
 {name:"Ariful Islam",area:"Student move, Farmgate",stars:5,text:"As a student I expected to be overcharged. Instead the student flat rate was honoured, my PC was packed in foam, and the movers helped set up my table in the new mess."},
 {name:"Begum Rokeya Sultana",area:"Senior move, Wari",stars:5,text:"I am 68 and was nervous about moving. The crew was patient, set up my bed and prayer corner first, and kept my daughter updated on WhatsApp the whole day."},
 {name:"Kazi Nabil Ahmed",area:"Dhaka → Chattogram",stars:4,text:"Intercity move took two days with live location sharing, so my parents could watch the truck on the highway. One carton arrived dented but contents were fine inside the double packing."},
];

const FAQS = [
 ["How much does home shifting cost in Dhaka?","Our flat rates start at ৳3,900 for a student move and ৳8,500 for a 1–2 room flat. A 3-room family flat is ৳14,500 including crew, covered truck and packing materials. The price we confirm at booking is the price you pay — lift charges and normal stair carry up to 5 floors are included."],
 ["How early should I book?","Two to three days ahead is ideal for weekends and month-end dates, which fill first. Same-day express moves are possible if you book before 2pm, subject to crew availability in your area."],
 ["Do you provide packing materials?","Yes. Every full home-shifting package includes double-wall cartons, bubble wrap, foam, tape and labels. If you prefer to pack yourself, our boxes and materials kit can be delivered to your door within 24 hours."],
 ["What if something breaks during the move?","Every move includes basic damage protection, and you can add cover up to ৳5,00,000 at checkout for ৳1,200. We photograph fragile items before packing, and approved claims are settled within 7 working days."],
 ["Can you move my AC, fridge and washing machine?","Yes. Fridges and washing machines are part of every home package. AC dismantle and refit is done by certified technicians as an add-on at ৳2,800 per AC, including a cooling test in the new home."],
 ["Do you move outside Dhaka?","We run intercity moves to Chattogram, Sylhet, Khulna, Rajshahi, Barishal, Rangpur, Mymensingh and all district towns, with highway-grade packing, a sealed GPS-tracked truck and live location sharing."],
 ["How do I pay?","Pay by bKash, Nagad, card, or cash after the service is complete. A small booking advance is only needed for intercity and corporate moves; inside Dhaka you can pay everything at the end."],
 ["Can I reschedule or cancel?","Yes, free of charge up to 24 hours before your slot from your dashboard. Inside 24 hours we will still try our best to move your slot without a fee — call us and we will sort it out."],
];

const ARTICLES = [
 {id:"moving-checklist-dhaka",title:"The Complete Dhaka Home-Shifting Checklist: 14 Days to Moving Day",cat:"Planning",read:"6 min read",date:"18 December 2026",img:"images/blog-checklist.jpg",intro:"A calm move is a planned move. Here is the exact day-by-day checklist our coordinators give every family shifting inside Dhaka.",body:[
  ["Two weeks before","Confirm your new flat's handover date and lift booking rules — many Dhaka buildings allow shifting only between 9am and 5pm, and some need a written notice to the owners' association. Book your movers now if your date falls on a weekend or month-end; those slots go first. Start a simple inventory on your phone: photograph each room, then note what stays, what goes and what gets donated."],
  ["One week before","Order cartons or confirm that your package includes them. Pack the rooms you use least first — guest room, store room, winter clothes. Label every box on two sides with the room name and a short contents list; future-you, standing in the new flat at midnight, will be grateful. Arrange gas, electricity and internet transfer or new connections so the new home is live on day one."],
  ["Two days before","Pack a first-night box: bed sheets, towels, toiletries, phone chargers, basic utensils, tea and snacks, medicines and a change of clothes for everyone. Defrost and empty the fridge. Take photos of your AC remote settings, router wiring and TV connections so setup is guesswork-free."],
  ["Moving day","Keep valuables, documents and jewellery with you, never in the truck. Walk the crew through the flat and point out fragile items. Before the truck leaves, do a final sweep of every room, balcony and cupboard. At the new home, direct boxes room by room — with good labels this takes minutes, not hours."],
  ["The first evening","Make the beds first, then the kitchen basics, then everything else can wait. Order in, rest, and unpack one room at a time over the week. A move is finished when the last box is gone, not on the first night."]]},
 {id:"pack-fragile-items",title:"How to Pack Fragile Items So Nothing Breaks: A Packer's Method",cat:"Packing",read:"5 min read",date:"11 December 2026",img:"images/blog-fragile.jpg",intro:"Crockery, glassware and showpieces survive the truck when each piece is wrapped, cushioned and immobilised. Our packing specialists share their method.",body:[
  ["The three rules","Wrap every piece individually, cushion the box on all six sides, and leave no room for movement. If you shake a sealed box and hear anything shift, open it and add more padding — movement inside the box is what breaks things, not the road."],
  ["Plates and bowls","Wrap plates in packing paper or bubble wrap and stack them vertically, like records, never flat. Bowls nest with a layer of paper between each one. Fill gaps with crumpled paper so the stack cannot lean."],
  ["Glasses and cups","Stuff each glass with crumpled paper, wrap the outside, and place it upside down in a divided dish carton. Handles and stems are the weak points — give them extra wrap."],
  ["Showpieces and frames","Bubble wrap with the bubbles facing inward, tape the wrap (never tape the item itself), then float the piece in the centre of a box surrounded by foam or clothes. Mark the box FRAGILE on every side and tell the crew it rides on top of the load."],
  ["When to hand it over","Antiques, large mirrors and chandeliers deserve custom crating. Our fragile and art team photographs each piece, crates it in foam and plywood, and hand-carries it — insurance included."]]},
 {id:"labelling-system",title:"Label Like a Professional: The Room-and-Colour System That Saves Hours",cat:"Packing",read:"4 min read",date:"4 December 2026",img:"images/blog-labels.jpg",intro:"Ten minutes of labelling saves three hours of hunting. The simple system our crews use on every Dhaka move.",body:[
  ["Room first, contents second","Write the destination room in big letters — KITCHEN, BEDROOM 1, DRAWING — then two or three key contents underneath. The crew only needs the room name to place the box correctly; you need the contents list at midnight."],
  ["Colour tape by room","Assign each room a colour of tape and put a strip on every box for that room, plus a matching strip on the new room's door. Even a tired crew at 8pm cannot misplace a box when the colours match."],
  ["Number the boxes","Number boxes within each room (Kitchen 1 of 6, 2 of 6…) and keep a phone note of what is in each number. If a box is missing at the end of the day, you will know exactly which one and what was inside."],
  ["Mark the essentials","First-night boxes get a star and travel last into the truck so they come out first. Medicines, documents and chargers never go in the truck at all — they stay in your own bag."]]},
 {id:"first-week-new-home",title:"Settling In: Your First Week in the New Flat, Done Right",cat:"New Home",read:"5 min read",date:"27 November 2026",img:"images/blog-settle.jpg",intro:"The truck has left and the boxes are stacked. Here is how to turn a new flat into home within a week, without burning out.",body:[
  ["Day one: sleep and eat","Beds made, curtains up in the bedrooms, kitchen basics unpacked, bathroom essentials in place. That is a successful first day. Everything else is optional."],
  ["Days two and three: the working rooms","Set up the kitchen fully and one comfortable corner in the drawing room. Hang the big furniture into final position before opening more boxes — boxes need floor space, and furniture defines it."],
  ["Days four to seven: one room at a time","Finish a room completely before starting the next; half-done rooms everywhere is what makes a new flat feel chaotic for a month. Flatten empty cartons as you go and stack them by the door for pickup."],
  ["Small fixes, big comfort","Check every tap, switch and window latch in the first week and report issues to the landlord while the handover is fresh. Change the main door lock cylinder — you never know how many keys exist. Then invite someone over for tea; a home feels like home once it has hosted."]]},
];

/* ---------- helpers & storage ---------- */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const taka = n => "৳" + Number(n).toLocaleString("en-IN");
const store = {
  get(k, d){ try{ const v = localStorage.getItem("moveeasy_" + k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem("moveeasy_" + k, JSON.stringify(v)); }catch(e){} }
};
function toast(msg, isErr){
  let box = $("#toasts");
  if(!box){ box = document.createElement("div"); box.id = "toasts"; document.body.appendChild(box); }
  const t = document.createElement("div");
  t.className = "toast" + (isErr ? " err" : "");
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.remove(), 4200);
}
function modal(html){
  closeModal();
  const bg = document.createElement("div");
  bg.className = "modal-bg"; bg.id = "modal-bg";
  bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + "</div>";
  bg.addEventListener("click", e => { if(e.target === bg) closeModal(); });
  document.body.appendChild(bg);
  return bg;
}
function closeModal(){ const m = $("#modal-bg"); if(m) m.remove(); }
const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const svcById = id => SERVICES.find(s => s.id === id);
const moverById = id => MOVERS.find(m => m.id === id);
function areaOptions(sel){
  return AREAS.map(a => '<option value="' + esc(a.name) + '"' + (a.name === sel ? " selected" : "") + ">" + esc(a.name) + "</option>").join("");
}
function fieldError(input, msg){
  const f = input.closest(".field");
  if(!f) return;
  f.classList.add("bad");
  let e = f.querySelector(".err");
  if(!e){ e = document.createElement("div"); e.className = "err"; f.appendChild(e); }
  e.textContent = msg;
  input.addEventListener("input", () => f.classList.remove("bad"), { once:true });
}
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const validPhone = v => /^(\+?880|0)1[3-9]\d{8}$/.test(v.replace(/[\s-]/g, ""));

/* ---------- auth (salted hash only, never plain text) ---------- */
async function hashPassword(password, salt){
  const text = salt + "::" + password;
  if(window.crypto && crypto.subtle){
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for(let i = 0; i < text.length; i++){
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}
const users = () => store.get("users", []);
const session = () => store.get("session", null);
const currentUser = () => { const s = session(); return s ? users().find(u => u.email === s.email) || null : null; };
function logout(){
  store.set("session", null);
  toast("You have been logged out. See you soon!");
  setTimeout(() => location.href = "index.html", 600);
}

/* ---------- favourites ---------- */
const favs = () => store.get("favs", { services:[], movers:[] });
function toggleFav(kind, id, btn){
  const f = favs();
  const list = f[kind];
  const i = list.indexOf(id);
  if(i >= 0){ list.splice(i, 1); toast("Removed from your favourites."); }
  else { list.push(id); toast("Saved to your favourites."); }
  store.set("favs", f);
  if(btn){ btn.classList.toggle("on", i < 0); btn.textContent = i < 0 ? "♥" : "♡"; }
  return i < 0;
}
const favBtn = (kind, id) => {
  const on = favs()[kind].includes(id);
  return '<button type="button" class="fav-btn' + (on ? " on" : "") + '" aria-label="Save to favourites" onclick="toggleFav(\'' + kind + "','" + id + '\',this)">' + (on ? "♥" : "♡") + "</button>";
};

/* ---------- chrome ---------- */
function header(active){
  const u = currentUser();
  const nav = [["index.html","Home"],["services.html","Services"],["movers.html","Our Crew"],["plans.html","Prices"],["areas.html","Areas"],["blog.html","Guides"],["about.html","About"],["contact.html","Contact"]];
  return '<div class="topbar"><div class="wrap"><span>🚚 Flat-rate moving across Dhaka — crew arrives within 60 minutes of your slot</span>' +
    '<span>Call us: <a href="' + PHONE_LINK + '">' + PHONE + '</a> · 7am–11pm, every day</span></div></div>' +
  '<header class="site"><div class="wrap">' +
    '<a class="logo" href="index.html"><span class="mark"><svg width="26" height="26" viewBox="0 0 100 100"><path d="M14 72 L40 28 L56 56 L68 40 L88 72 Z" fill="#ff7a45"/></svg></span>Move<em>Easy</em></a>' +
    '<nav class="main" id="main-nav">' + nav.map(n => '<a href="' + n[0] + '"' + (active === n[0] ? ' class="on"' : "") + ">" + n[1] + "</a>").join("") + "</nav>" +
    '<div class="head-actions">' +
      '<a class="call-pill" href="' + PHONE_LINK + '">📞<span class="num">' + PHONE + "</span></a>" +
      '<button type="button" class="icon-btn" id="theme-btn" aria-label="Switch colour theme">🌙</button>' +
      (u ? '<a class="btn small teal" href="dashboard.html">Hi, ' + esc(u.name.split(" ")[0]) + "</a>"
         : '<a class="btn small ghost" href="login.html">Log in</a>') +
      '<a class="btn small" href="booking.html">Get a Quote</a>' +
      '<button type="button" class="icon-btn burger" id="burger" aria-label="Open menu">☰</button>' +
    "</div></div></header>";
}
function footer(){
  return '<footer class="site"><div class="wrap cols">' +
    "<div><a class=\"logo\" href=\"index.html\" style=\"color:#fff!important\"><span class=\"mark\" style=\"background:rgba(255,255,255,.15)\"><svg width=\"26\" height=\"26\" viewBox=\"0 0 100 100\"><path d=\"M14 72 L40 28 L56 56 L68 40 L88 72 Z\" fill=\"#ff7a45\"/></svg></span>Move<em>Easy</em></a>" +
    "<p style=\"margin-top:14px;max-width:20rem\">Dhaka's flat-rate moving and packing team. Trained crew, covered trucks and damage protection on every move — from a single room to a whole office.</p>" +
    '<p style="margin-top:14px">📍 House 12, Road 5, Tejgaon Industrial Area, Dhaka 1208<br>📞 <a href="' + PHONE_LINK + '" style="display:inline">' + PHONE + '</a><br>✉️ <a href="mailto:' + EMAIL + '" style="display:inline">' + EMAIL + "</a></p></div>" +
    "<div><h4>Popular Services</h4>" + SERVICES.slice(0,6).map(s => '<a href="service.html?id=' + s.id + '">' + esc(s.name.split("—")[0].trim()) + "</a>").join("") + "</div>" +
    '<div><h4>Company</h4><a href="about.html">About us</a><a href="movers.html">Meet the crew</a><a href="areas.html">Service areas</a><a href="plans.html">Packages &amp; calculator</a><a href="blog.html">Moving guides</a><a href="faq.html">FAQs</a></div>' +
    '<div><h4>Your Move</h4><a href="booking.html">Book a move</a><a href="services.html">All services &amp; prices</a><a href="dashboard.html">My bookings</a><a href="login.html">Log in</a><a href="signup.html">Create account</a><a href="contact.html">Contact us</a></div>' +
    '</div><div class="wrap base"><span>© 2026 MoveEasy Ltd. All rights reserved.</span><span>Trade Licence: TRAD/DNCC/014582/2026 · Prices include VAT</span></div></footer>';
}
function render(active, mainHtml){
  $("#app").innerHTML = header(active) + "<main>" + mainHtml + "</main>" + footer();
  const tb = $("#theme-btn");
  const syncTheme = () => { tb.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙"; };
  syncTheme();
  tb.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store.set("theme", next); localStorage.setItem("moveeasy_theme", next);
    syncTheme();
    toast(next === "dark" ? "Dark theme on." : "Light theme on.");
  });
  $("#burger").addEventListener("click", () => $("#main-nav").classList.toggle("open"));
}
function pageHero(crumb, title, sub){
  return '<div class="page-hero"><div class="wrap"><div class="crumbs">' + crumb + "</div><h1>" + title + "</h1><p>" + sub + '</p><div class="route-line" style="max-width:340px"></div></div></div>';
}
function serviceCard(s){
  return '<article class="card"><div class="img-wrap"><a href="service.html?id=' + s.id + '"><img class="cover" src="' + s.img + '" alt="' + esc(s.name) + '" loading="lazy"></a>' + favBtn("services", s.id) + "</div>" +
    '<div class="body"><div><span class="chip">' + esc(s.cat) + '</span> <span class="stars">' + stars(s.rating) + '</span> <span class="small muted">' + s.rating.toFixed(1) + " (" + s.reviews.toLocaleString() + ')</span></div>' +
    '<h3><a href="service.html?id=' + s.id + '" style="color:inherit">' + esc(s.name) + "</a></h3>" +
    '<p class="muted small">' + esc(s.desc) + '</p><p class="small">🕐 ' + esc(s.dur) + "</p>" +
    '<div class="foot"><span class="price">' + taka(s.price) + ' <span class="small muted" style="font-weight:600">' + esc(s.unit) + '</span></span>' +
    '<a class="btn small" href="booking.html?service=' + s.id + '">Book</a></div></div></article>';
}
function moverCard(m){
  return '<article class="card"><div class="img-wrap"><img class="mover-photo" src="' + m.img + '" alt="' + esc(m.name) + ', ' + esc(m.role) + ' at MoveEasy" loading="lazy">' + favBtn("movers", m.id) + "</div>" +
    '<div class="body"><div><span class="chip coral">' + esc(m.role) + '</span></div><h3>' + esc(m.name) + "</h3>" +
    '<p class="small"><span class="stars">' + stars(m.rating) + "</span> " + m.rating.toFixed(1) + " (" + m.reviews + " reviews)</p>" +
    '<p class="small muted">' + m.exp + " years experience · " + m.moves.toLocaleString() + " moves completed<br>📍 Usually works in " + esc(m.area) + "</p>" +
    "<div>" + m.skills.map(k => '<span class="chip" style="margin:0 4px 6px 0">' + esc(k) + "</span>").join("") + "</div>" +
    '<div class="foot"><a class="btn small teal" href="booking.html?mover=' + m.id + '">Request ' + esc(m.name.split(" ")[0]) + '</a></div></div></article>';
}
function reviewCard(r){
  const initials = r.name.replace(/^(Engr\.|Begum)\s+/, "").split(" ").map(w => w[0]).slice(0,2).join("");
  return '<article class="review"><div class="stars">' + stars(r.stars) + '</div><p style="margin-top:10px">“' + esc(r.text) + '”</p>' +
    '<div class="who"><span class="avatar' + (r.stars === 5 ? "" : " coral") + '">' + esc(initials) + '</span><div><b>' + esc(r.name) + '</b><div class="small muted">' + esc(r.area) + "</div></div></div></article>";
}
function ctaBand(){
  return '<section class="block" style="padding-top:10px"><div class="wrap"><div class="cta-band"><div>' +
    "<h2>Moving this month? Lock your flat rate today.</h2><div class=\"route-line\" style=\"max-width:280px\"></div>" +
    "<p>Weekend and month-end slots fill fast in Dhaka. Book in two minutes, pay after the move, and reschedule free up to 24 hours before.</p></div>" +
    '<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="booking.html">Get My Flat-Rate Quote</a>' +
    '<a class="btn ghost" style="border-color:#fff;color:#fff!important" href="' + PHONE_LINK + '">📞 ' + PHONE + "</a></div></div></div></section>";
}

/* ---------- home ---------- */
function pageHome(){
  const featured = ["home-3-room","office-relocation","packing-only","intercity-move","same-day-express","storage"].map(svcById);
  render("index.html",
  '<section class="hero"><div class="wrap"><div>' +
    '<span class="chip coral">★ 4.9 from 9,400+ Dhaka moves</span>' +
    '<h1>Moving home in Dhaka?<br>We carry it <span class="hl">all.</span></h1>' +
    '<p class="lead">Flat-rate home shifting, packing and office relocation with a trained crew, covered truck and damage protection — booked in two minutes, paid after the move.</p>' +
    '<form class="quote-card" id="quick-quote"><h3>🚚 Get your instant flat-rate quote</h3><div class="quote-grid">' +
      '<div class="field" style="margin:0"><label class="f" for="q-from">Moving from</label><select id="q-from">' + areaOptions("Mirpur") + '</select></div>' +
      '<div class="quote-arrow">➜</div>' +
      '<div class="field" style="margin:0"><label class="f" for="q-to">Moving to</label><select id="q-to">' + areaOptions("Uttara") + '</select></div></div>' +
      '<div class="quote-grid" style="margin-top:12px;grid-template-columns:1fr 1fr">' +
      '<div class="field" style="margin:0"><label class="f" for="q-size">Home size</label><select id="q-size"><option value="home-1-2-room">1–2 room flat</option><option value="home-3-room" selected>3 room flat</option><option value="home-4-5-room">4–5 room / duplex</option><option value="student-move">Student / bachelor</option><option value="office-relocation">Office</option></select></div>' +
      '<div class="field" style="margin:0"><label class="f" for="q-date">Moving date</label><input type="date" id="q-date"></div></div>' +
      '<button class="btn" type="submit" style="width:100%;margin-top:16px">See My Price &amp; Book →</button>' +
      '<p class="small muted" style="margin-top:10px;text-align:center">No advance needed inside Dhaka · Free reschedule up to 24h before</p></form>' +
    '<div class="trust-row"><span>Damage protection included</span><span>Trained, verified crew</span><span>Covered GPS trucks</span></div>' +
  '</div><div class="hero-photo"><img src="images/hero.jpg" alt="MoveEasy crew loading packed boxes into a covered truck">' +
    '<div class="hero-badge"><b>9,400+</b><span class="small">moves completed<br>across Bangladesh</span></div></div></div></section>' +

  '<section class="block"><div class="wrap"><div class="stat-row">' +
    [["9,400+","Moves completed"],["4.9 ★","Average rating"],["20","Dhaka areas served"],["98%","On-time arrivals"]].map(s =>
      '<div class="stat"><b>' + s[0] + '</b><span class="muted">' + s[1] + "</span></div>").join("") +
  "</div></div></section>" +

  '<section class="block alt" style="padding-top:56px"><div class="wrap">' +
    '<div class="sec-head"><span class="chip">Our services</span><h2>Every kind of move, one flat rate</h2><p>From a student\'s single room to a head office — pick a service, see the full price upfront, and book your slot.</p></div>' +
    '<div class="grid c3">' + featured.map(serviceCard).join("") + "</div>" +
    '<p style="text-align:center;margin-top:32px"><a class="btn teal" href="services.html">See all ' + SERVICES.length + ' services &amp; prices →</a></p>' +
  "</div></section>" +

  '<section class="block"><div class="wrap">' +
    '<div class="sec-head center"><span class="chip coral">How it works</span><h2>From quote to keys in four steps</h2></div>' +
    '<div class="grid c4">' +
    [["1","Tell us your move","Pick your areas, home size and date. Your flat rate appears instantly — no survey visit needed for most flats."],
     ["2","We confirm your crew","A coordinator calls to confirm lift timing, parking and any fragile items, then assigns your crew by name."],
     ["3","Packing & moving day","The crew packs, wraps, carries and loads. You watch the truck on live location until it reaches the new home."],
     ["4","Settle in & pay","Furniture placed room by room, boxes where they belong. Pay by bKash, Nagad, card or cash — after the work."]]
     .map(s => '<div class="step"><div class="num">' + s[0] + "</div><h3>" + s[1] + '</h3><p class="muted small" style="margin-top:8px">' + s[2] + "</p></div>").join("") +
    "</div></div></section>" +

  '<section class="block alt"><div class="wrap">' +
    '<div class="sec-head"><span class="chip">Customer reviews</span><h2>Dhaka families who moved the easy way</h2></div>' +
    '<div class="grid c3">' + REVIEWS.slice(0,3).map(reviewCard).join("") + "</div>" +
  "</div></section>" +

  '<section class="block"><div class="wrap"><div class="layout-2col">' +
    '<div><span class="chip coral">Service areas</span><h2 style="font-size:2rem;margin:12px 0">We move homes in 20 Dhaka neighbourhoods</h2>' +
    '<p class="muted">From Uttara to Jatrabari and Old Dhaka\'s narrow lanes, our crews know the buildings, lifts and loading spots. Check your area for arrival times and any area fee.</p>' +
    '<form id="area-check" style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><select id="area-sel" style="flex:1;min-width:200px" aria-label="Choose your area">' + areaOptions("Dhanmondi") + '</select>' +
    '<button class="btn teal" type="submit">Check my area</button></form><div id="area-result" style="margin-top:16px"></div></div>' +
    '<div class="img-wrap"><img src="images/about-team.jpg" alt="MoveEasy packing team at work" style="border-radius:24px;box-shadow:var(--shadow-lg);aspect-ratio:4/3;object-fit:cover;width:100%"></div>' +
  "</div></div></section>" + ctaBand());

  const d = $("#q-date");
  d.min = new Date().toISOString().slice(0,10);
  $("#quick-quote").addEventListener("submit", e => {
    e.preventDefault();
    const from = $("#q-from").value, to = $("#q-to").value;
    if(from === to){ toast("Your from and to areas are the same — pick two different areas, or book a within-building move by phone.", true); return; }
    const q = new URLSearchParams({ service: $("#q-size").value, from, to });
    if(d.value) q.set("date", d.value);
    location.href = "booking.html?" + q.toString();
  });
  $("#area-check").addEventListener("submit", e => {
    e.preventDefault();
    const a = AREAS.find(x => x.name === $("#area-sel").value);
    $("#area-result").innerHTML = '<div class="card"><div class="body"><b>✅ Yes — we move homes in ' + esc(a.name) + "</b>" +
      '<span class="small muted">' + esc(a.zone) + " · Crew arrival " + esc(a.eta) + " from your slot" +
      (a.fee ? " · Area fee " + taka(a.fee) : " · No area fee") + '</span>' +
      '<a class="btn small" href="booking.html?from=' + encodeURIComponent(a.name) + '">Book a move in ' + esc(a.name) + "</a></div></div>";
  });
}

/* ---------- services list ---------- */
function pageServices(){
  const cats = ["All", ...new Set(SERVICES.map(s => s.cat))];
  render("services.html",
    pageHero('<a href="index.html">Home</a> › Services', "Moving services & flat prices",
      SERVICES.length + " services with the full price shown upfront. Crew, covered truck and damage protection are included in every home-shifting rate.") +
    '<section class="block" style="padding-top:26px"><div class="wrap">' +
    '<div class="toolbar"><div class="grow"><input type="search" id="svc-search" aria-label="Search services"></div>' +
    '<select id="svc-sort" style="width:auto" aria-label="Sort services"><option value="popular">Sort: Most booked</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option><option value="rating">Highest rated</option></select></div>' +
    '<div class="pills" id="svc-cats" style="margin-bottom:26px">' + cats.map((c,i) => '<button type="button" class="pill' + (i===0?" on":"") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>").join("") + "</div>" +
    '<div class="grid c3" id="svc-grid"></div><div id="svc-empty"></div>' +
    "</div></section>" + ctaBand());

  let cat = "All";
  function draw(){
    const q = $("#svc-search").value.trim().toLowerCase();
    const sort = $("#svc-sort").value;
    let list = SERVICES.filter(s =>
      (cat === "All" || s.cat === cat) &&
      (!q || (s.name + " " + s.cat + " " + s.desc).toLowerCase().includes(q)));
    if(sort === "price-low") list.sort((a,b) => a.price - b.price);
    else if(sort === "price-high") list.sort((a,b) => b.price - a.price);
    else if(sort === "rating") list.sort((a,b) => b.rating - a.rating || b.reviews - a.reviews);
    else list.sort((a,b) => b.reviews - a.reviews);
    $("#svc-grid").innerHTML = list.map(serviceCard).join("");
    $("#svc-empty").innerHTML = list.length ? "" :
      '<div class="empty"><div class="big">🔍</div><h3>No service matches that search</h3><p class="muted">Try a shorter word, or call us — we handle unusual moves every week.</p><p style="margin-top:16px"><a class="btn" href="' + PHONE_LINK + '">📞 ' + PHONE + "</a></p></div>";
  }
  $("#svc-search").addEventListener("input", draw);
  $("#svc-sort").addEventListener("change", draw);
  $$("#svc-cats .pill").forEach(p => p.addEventListener("click", () => {
    $$("#svc-cats .pill").forEach(x => x.classList.remove("on"));
    p.classList.add("on"); cat = p.dataset.cat; draw();
  }));
  draw();
}

/* ---------- service detail ---------- */
function pageService(){
  const id = new URLSearchParams(location.search).get("id");
  const s = svcById(id) || SERVICES[1];
  const related = SERVICES.filter(x => x.cat === s.cat && x.id !== s.id).slice(0,3);
  const rel = related.length ? related : SERVICES.filter(x => x.id !== s.id).slice(0,3);
  render("services.html",
    pageHero('<a href="index.html">Home</a> › <a href="services.html">Services</a> › ' + esc(s.name), esc(s.name), esc(s.desc)) +
    '<section class="block" style="padding-top:26px"><div class="wrap"><div class="layout-2col"><div>' +
      '<div class="img-wrap"><img src="' + s.img + '" alt="' + esc(s.name) + '" style="border-radius:24px;box-shadow:var(--shadow-lg);width:100%;aspect-ratio:16/9;object-fit:cover">' + favBtn("services", s.id) + "</div>" +
      '<h2 style="margin:30px 0 14px">What is included</h2><ul class="ticks">' + s.includes.map(i => "<li>" + esc(i) + "</li>").join("") + "</ul>" +
      '<h2 style="margin:30px 0 14px">How this service works</h2>' +
      '<p class="muted">Book online in two minutes and a coordinator calls to confirm your slot, lift timing and parking. On the day, your named crew arrives in uniform with ID cards, protects floors and door frames, and works room by room. You pay only after the job is complete — by bKash, Nagad, card or cash.</p>' +
      '<h2 style="margin:30px 0 14px">Recent reviews</h2><div class="grid c2">' + REVIEWS.slice(0,2).map(reviewCard).join("") + "</div>" +
    '</div><aside class="sticky"><div class="form-card">' +
      '<span class="chip">' + esc(s.cat) + '</span>' +
      '<p style="margin-top:14px"><span class="stars">' + stars(s.rating) + "</span> <b>" + s.rating.toFixed(1) + '</b> <span class="muted small">from ' + s.reviews.toLocaleString() + " bookings</span></p>" +
      '<p style="margin:16px 0 4px"><span class="price" style="font-size:2rem">' + taka(s.price) + '</span> <span class="muted">' + esc(s.unit) + "</span></p>" +
      '<p class="small muted">🕐 Typical duration: ' + esc(s.dur) + "<br>🛡️ Damage protection included<br>↩️ Free reschedule up to 24h before</p>" +
      '<div class="route-line"></div>' +
      '<a class="btn" style="width:100%" href="booking.html?service=' + s.id + '">Book this service →</a>' +
      '<a class="btn ghost" style="width:100%;margin-top:10px" href="' + PHONE_LINK + '">📞 Call ' + PHONE + "</a>" +
      '<p class="small muted" style="margin-top:14px;text-align:center">Use code <b>MOVE10</b> at checkout for 10% off your first booking.</p>' +
    "</div></aside></div>" +
    '<h2 style="margin:52px 0 22px">You may also need</h2><div class="grid c3">' + rel.map(serviceCard).join("") + "</div>" +
    "</div></section>" + ctaBand());
}

/* ---------- movers ---------- */
function pageMovers(){
  render("movers.html",
    pageHero('<a href="index.html">Home</a> › Our Crew', "Meet your moving crew",
      "Every MoveEasy mover is background-checked, uniformed and trained in packing, stair carries and fragile handling. Request a favourite by name when you book — we will do our best to assign them.") +
    '<section class="block" style="padding-top:26px"><div class="wrap">' +
    '<div class="toolbar"><div class="grow"><input type="search" id="mv-search" aria-label="Search crew"></div>' +
    '<select id="mv-sort" style="width:auto" aria-label="Sort crew"><option value="rating">Sort: Highest rated</option><option value="moves">Most moves completed</option><option value="exp">Most experienced</option></select></div>' +
    '<div class="grid c3" id="mv-grid"></div><div id="mv-empty"></div>' +
    "</div></section>" + ctaBand());
  function draw(){
    const q = $("#mv-search").value.trim().toLowerCase();
    const sort = $("#mv-sort").value;
    let list = MOVERS.filter(m => !q || (m.name + " " + m.role + " " + m.area + " " + m.skills.join(" ")).toLowerCase().includes(q));
    if(sort === "moves") list.sort((a,b) => b.moves - a.moves);
    else if(sort === "exp") list.sort((a,b) => b.exp - a.exp);
    else list.sort((a,b) => b.rating - a.rating || b.reviews - a.reviews);
    $("#mv-grid").innerHTML = list.map(moverCard).join("");
    $("#mv-empty").innerHTML = list.length ? "" :
      '<div class="empty"><div class="big">🧑‍🤝‍🧑</div><h3>No crew member matches that search</h3><p class="muted">Try a skill like “packing” or an area like “Uttara”.</p></div>';
  }
  $("#mv-search").addEventListener("input", draw);
  $("#mv-sort").addEventListener("change", draw);
  draw();
}

/* ---------- plans & calculator ---------- */
function pagePlans(){
  const plans = [
    {name:"Essential",price:8500,tag:"",desc:"For 1–2 room flats and light loads.",feats:["3 movers + covered truck","Furniture wrapping","Bed & wardrobe refit","Damage protection ৳50,000","Pay after the move"],svc:"home-1-2-room"},
    {name:"Family",price:14500,tag:"Most booked",desc:"The complete 3-room family move.",feats:["4 movers + supervisor","Full packing materials","Kitchen & wardrobe packing","AC handling (1 unit)","Damage protection ৳1,00,000","Free reschedule"],svc:"home-3-room"},
    {name:"Premium",price:22000,tag:"",desc:"Large homes, duplexes, zero effort.",feats:["6 movers + coordinator","Packing + unpacking & setup","Post-move deep cleaning","Damage protection ৳2,00,000","Next-day check-in visit"],svc:"home-4-5-room"},
  ];
  render("plans.html",
    pageHero('<a href="index.html">Home</a> › Prices', "Moving packages & price calculator",
      "Choose a package or build your own estimate. Every price is a flat rate confirmed before we start — the number you see is the number you pay.") +
    '<section class="block" style="padding-top:34px"><div class="wrap"><div class="grid c3">' +
    plans.map(p => '<article class="card plan-card' + (p.tag ? " pop" : "") + '">' + (p.tag ? '<span class="tag">' + p.tag + "</span>" : "") +
      '<div class="body" style="padding-top:30px"><h3>' + p.name + '</h3><p class="muted small">' + p.desc + "</p>" +
      '<p><span class="price" style="font-size:2rem">' + taka(p.price) + '</span> <span class="muted small">flat rate</span></p>' +
      '<ul class="ticks">' + p.feats.map(f => "<li>" + f + "</li>").join("") + "</ul>" +
      '<div class="foot"><a class="btn" style="width:100%" href="booking.html?service=' + p.svc + '">Book ' + p.name + "</a></div></div></article>").join("") +
    "</div></div></section>" +

    '<section class="block alt"><div class="wrap"><div class="sec-head"><span class="chip coral">Instant estimate</span>' +
    "<h2>Price calculator</h2><p>Adjust the details and watch your estimate update live. Book straight from your estimate and we honour the figure.</p></div>" +
    '<div class="layout-2col"><form class="form-card" id="calc-form">' +
      '<div class="field"><label class="f" for="c-size">Home size</label><select id="c-size">' +
        '<option value="3900">Student / single room — base ৳3,900</option>' +
        '<option value="8500">1–2 room flat — base ৳8,500</option>' +
        '<option value="14500" selected>3 room flat — base ৳14,500</option>' +
        '<option value="22000">4–5 room / duplex — base ৳22,000</option>' +
        '<option value="28500">Office — base ৳28,500</option></select></div>' +
      '<div class="grid c2" style="gap:14px">' +
        '<div class="field"><label class="f" for="c-from">Moving from</label><select id="c-from">' + areaOptions("Mirpur") + "</select></div>" +
        '<div class="field"><label class="f" for="c-to">Moving to</label><select id="c-to">' + areaOptions("Uttara") + "</select></div></div>" +
      '<div class="grid c2" style="gap:14px">' +
        '<div class="field"><label class="f" for="c-floor">Highest floor (no lift)</label><select id="c-floor"><option value="0">Ground / lift available</option><option value="800">2nd–3rd floor, stairs</option><option value="1600">4th–5th floor, stairs</option><option value="2800">6th floor or higher, stairs</option></select></div>' +
        '<div class="field"><label class="f" for="c-pack">Packing level</label><select id="c-pack"><option value="0">I pack myself</option><option value="2000">Fragile & kitchen only (+৳2,000)</option><option value="3500" selected>Full packing by crew (+৳3,500)</option></select></div></div>' +
      '<label class="f">Add-ons</label><div style="display:grid;gap:10px" id="c-addons">' +
        ADDONS.filter(a => a.id !== "packing").map(a =>
          '<label class="checkline"><input type="checkbox" value="' + a.id + '"><span>' + esc(a.name) + '</span><span class="amt">+' + taka(a.price) + "</span></label>").join("") +
      "</div></form>" +
      '<aside class="sticky"><div class="calc-out"><span class="small" style="opacity:.85">Your instant estimate</span>' +
      '<div class="big" id="calc-total">৳0</div><div id="calc-lines"></div>' +
      '<button type="button" class="btn" id="calc-book" style="width:100%;margin-top:18px;background:#fff;color:var(--coral-d)!important;box-shadow:none">Book this estimate →</button>' +
      '<p class="small" style="margin-top:12px;opacity:.85">Estimate honoured at booking for standard flats. Intercity and corporate moves get a coordinator-confirmed quote.</p>' +
      "</div></aside></div></div></section>" + ctaBand());

  function calc(){
    const base = +$("#c-size").value;
    const from = AREAS.find(a => a.name === $("#c-from").value);
    const to = AREAS.find(a => a.name === $("#c-to").value);
    const areaFee = (from ? from.fee : 0) + (to ? to.fee : 0);
    const floor = +$("#c-floor").value;
    const pack = +$("#c-pack").value;
    let addons = 0; const chosen = [];
    $$("#c-addons input:checked").forEach(cb => {
      const a = ADDONS.find(x => x.id === cb.value);
      addons += a.price; chosen.push(a.id);
    });
    const total = base + areaFee + floor + pack + addons;
    const lines = [["Base package", base]];
    if(pack) lines.push(["Packing", pack]);
    if(floor) lines.push(["Stair carry", floor]);
    if(areaFee) lines.push(["Area fee", areaFee]);
    if(addons) lines.push(["Add-ons (" + chosen.length + ")", addons]);
    $("#calc-total").textContent = taka(total);
    $("#calc-lines").innerHTML = lines.map(l =>
      '<div class="summary-row"><span>' + l[0] + "</span><b>" + taka(l[1]) + "</b></div>").join("");
    return { total, chosen, pack };
  }
  $("#calc-form").addEventListener("change", calc);
  $("#calc-form").addEventListener("input", calc);
  calc();
  $("#calc-book").addEventListener("click", () => {
    const { total, chosen, pack } = calc();
    const sizeMap = { "3900":"student-move", "8500":"home-1-2-room", "14500":"home-3-room", "22000":"home-4-5-room", "28500":"office-relocation" };
    const addons = [...chosen];
    if(pack === 3500) addons.unshift("packing");
    store.set("calc_estimate", { total, addons });
    const q = new URLSearchParams({ service: sizeMap[$("#c-size").value], from: $("#c-from").value, to: $("#c-to").value, estimate: total });
    location.href = "booking.html?" + q.toString();
  });
}

/* ---------- areas ---------- */
function pageAreas(){
  render("areas.html",
    pageHero('<a href="index.html">Home</a> › Areas', "Service areas in Dhaka",
      "We serve 20 neighbourhoods across Dhaka with local crews who know the buildings and lanes. Intercity moves run to every district in Bangladesh.") +
    '<section class="block" style="padding-top:26px"><div class="wrap">' +
    '<form id="area-form" class="form-card" style="margin-bottom:34px"><h3 style="margin-bottom:14px">Check your neighbourhood</h3>' +
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><input type="search" id="area-input" style="flex:1;min-width:220px" aria-label="Type your area name">' +
    '<button class="btn teal" type="submit">Check coverage</button></div><div id="area-out" style="margin-top:16px"></div></form>' +
    '<div class="area-grid">' + AREAS.map(a =>
      '<div class="area-card"><b>' + esc(a.name) + '</b><div class="small muted">' + esc(a.zone) + "<br>Crew arrival: " + esc(a.eta) +
      (a.fee ? "<br>Area fee: " + taka(a.fee) : "<br>No area fee") +
      '</div><a class="small" style="font-weight:700" href="booking.html?from=' + encodeURIComponent(a.name) + '">Book from ' + esc(a.name) + " →</a></div>").join("") +
    "</div>" +
    '<div class="card" style="margin-top:30px"><div class="body"><h3>Moving outside Dhaka?</h3>' +
    '<p class="muted">Intercity moves to Chattogram, Sylhet, Khulna, Rajshahi, Barishal, Rangpur and Mymensingh start at ' + taka(32000) + ' with highway packing and live truck tracking.</p>' +
    '<div class="foot"><a class="btn small" href="service.html?id=intercity-move">See intercity moves</a></div></div></div>' +
    "</div></section>" + ctaBand());
  $("#area-form").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#area-input").value.trim().toLowerCase();
    const out = $("#area-out");
    if(!q){ out.innerHTML = '<p class="small" style="color:var(--red);font-weight:700">Please type an area name first.</p>'; return; }
    const a = AREAS.find(x => x.name.toLowerCase().includes(q));
    out.innerHTML = a
      ? '<p><b>✅ Great news — we serve ' + esc(a.name) + ".</b> <span class=\"muted\">" + esc(a.zone) + ", crew arrival " + esc(a.eta) + (a.fee ? ", area fee " + taka(a.fee) : ", no area fee") + '.</span> <a href="booking.html?from=' + encodeURIComponent(a.name) + '" style="font-weight:700">Book now →</a></p>'
      : '<p><b>We may still cover “' + esc($("#area-input").value.trim()) + '”.</b> <span class="muted">It is outside our 20 listed neighbourhoods, but greater-Dhaka and intercity crews run daily — call <a href="' + PHONE_LINK + '">' + PHONE + "</a> and we will confirm in a minute.</span></p>";
  });
}

/* ---------- booking wizard ---------- */
function bookingDraft(){ return store.get("booking_draft", null); }
function pageBooking(){
  const q = new URLSearchParams(location.search);
  const u = currentUser();
  const calc = store.get("calc_estimate", null);
  let draft = bookingDraft() || {};
  draft = Object.assign({
    serviceId: q.get("service") || "home-3-room",
    from: q.get("from") || "Mirpur", to: q.get("to") || "Uttara",
    homeSize: "3 room", date: q.get("date") || "", slot: "9:00 AM – 11:00 AM",
    addons: (calc && calc.addons) || [], moverId: q.get("mover") || "",
    name: u ? u.name : "", phone: u ? (u.phone || "") : "", email: u ? u.email : "",
    fromAddress: "", toAddress: "", notes: "",
    estimate: q.get("estimate") ? +q.get("estimate") : null
  }, draft.serviceId && !q.get("service") ? draft : {});
  if(q.get("service")) draft.serviceId = q.get("service");
  if(q.get("from")) draft.from = q.get("from");
  if(q.get("to")) draft.to = q.get("to");
  if(q.get("date")) draft.date = q.get("date");
  if(q.get("mover")) draft.moverId = q.get("mover");
  if(q.get("estimate")) draft.estimate = +q.get("estimate");
  let step = 1;

  render("booking.html",
    pageHero('<a href="index.html">Home</a> › Book a Move', "Book your move",
      "Four quick steps. Your flat rate updates as you go, and nothing is charged until the move is done.") +
    '<section class="block" style="padding-top:22px"><div class="wrap"><div id="wiz"></div></div></section>');

  const steps = ["Move details", "Date & time", "Add-ons", "Your details"];
  function totals(){
    const s = svcById(draft.serviceId) || SERVICES[1];
    const from = AREAS.find(a => a.name === draft.from);
    const to = AREAS.find(a => a.name === draft.to);
    const areaFee = (from ? from.fee : 0) + (to ? to.fee : 0);
    const addonsTotal = draft.addons.reduce((sum, id) => {
      const a = ADDONS.find(x => x.id === id); return sum + (a ? a.price : 0);
    }, 0);
    const base = draft.estimate && draft.estimate > s.price ? draft.estimate - addonsTotal : s.price;
    return { s, areaFee, addonsTotal, base, total: base + areaFee + addonsTotal };
  }
  function summaryHtml(){
    const t = totals();
    return '<aside class="sticky"><div class="form-card"><h3>Your move summary</h3><div class="route-line"></div>' +
      '<div class="summary-row"><span>' + esc(t.s.name) + "</span><b>" + taka(t.base) + "</b></div>" +
      '<div class="summary-row"><span>Route</span><b>' + esc(draft.from) + " → " + esc(draft.to) + "</b></div>" +
      (draft.date ? '<div class="summary-row"><span>Date &amp; slot</span><b>' + esc(draft.date) + ", " + esc(draft.slot) + "</b></div>" : "") +
      (draft.moverId && moverById(draft.moverId) ? '<div class="summary-row"><span>Requested crew</span><b>' + esc(moverById(draft.moverId).name) + "</b></div>" : "") +
      (t.areaFee ? '<div class="summary-row"><span>Area fee</span><b>' + taka(t.areaFee) + "</b></div>" : "") +
      (t.addonsTotal ? '<div class="summary-row"><span>Add-ons (' + draft.addons.length + ")</span><b>" + taka(t.addonsTotal) + "</b></div>" : "") +
      '<div class="summary-row total"><span>Flat-rate total</span><span>' + taka(t.total) + "</span></div>" +
      '<p class="small muted" style="margin-top:10px">🛡️ Damage protection included · Pay after the move · Free reschedule up to 24h before</p>' +
      '<p class="small" style="margin-top:12px"><span class="stars">★★★★★</span> <span class="muted">“Crew arrived on time, flat rate honoured to the taka.” — Sharmin, Mirpur</span></p>' +
      "</div></aside>";
  }
  function draw(){
    store.set("booking_draft", draft);
    const wizHead = '<div class="wiz-steps">' + steps.map((label, i) => {
      const n = i + 1;
      return (i ? '<span class="wiz-link"></span>' : "") +
        '<span class="wiz-step' + (n === step ? " on" : n < step ? " done" : "") + '"><span class="dot">' + (n < step ? "✓" : n) + "</span>" + label + "</span>";
    }).join("") + "</div>";
    let body = "";
    if(step === 1){
      body = '<div class="field"><label class="f" for="b-service">Service</label><select id="b-service">' +
        SERVICES.map(s => '<option value="' + s.id + '"' + (s.id === draft.serviceId ? " selected" : "") + ">" + esc(s.name) + " — " + taka(s.price) + " " + esc(s.unit) + "</option>").join("") + "</select></div>" +
        '<div class="grid c2" style="gap:14px">' +
        '<div class="field"><label class="f" for="b-from">Moving from (area)</label><select id="b-from">' + areaOptions(draft.from) + "</select></div>" +
        '<div class="field"><label class="f" for="b-to">Moving to (area)</label><select id="b-to">' + areaOptions(draft.to) + "</select></div></div>" +
        '<div class="field"><label class="f" for="b-size">Home size</label><select id="b-size">' +
        ["Student / single room","1 room","2 room","3 room","4 room","5 room / duplex","Office"].map(h =>
          '<option' + (h === draft.homeSize ? " selected" : "") + ">" + h + "</option>").join("") + "</select></div>" +
        '<div class="field"><label class="f" for="b-mover">Request a crew member (optional)</label><select id="b-mover"><option value="">No preference — assign your best crew</option>' +
        MOVERS.map(m => '<option value="' + m.id + '"' + (m.id === draft.moverId ? " selected" : "") + ">" + esc(m.name) + " — " + esc(m.role) + "</option>").join("") + "</select></div>";
    } else if(step === 2){
      const today = new Date(); today.setDate(today.getDate() + 1);
      body = '<div class="field"><label class="f" for="b-date">Moving date</label><input type="date" id="b-date" min="' +
        new Date().toISOString().slice(0,10) + '" value="' + esc(draft.date) + '"></div>' +
        '<label class="f">Arrival slot</label><div class="radio-cards" id="b-slots">' +
        ["7:00 AM – 9:00 AM","9:00 AM – 11:00 AM","11:00 AM – 1:00 PM","2:00 PM – 4:00 PM","4:00 PM – 6:00 PM"].map(sl =>
          '<label><input type="radio" name="slot" value="' + sl + '"' + (sl === draft.slot ? " checked" : "") + "> 🕐 " + sl +
          (sl.startsWith("9:00") ? ' <span class="chip coral">Most popular</span>' : "") + "</label>").join("") + "</div>" +
        '<p class="small muted" style="margin-top:14px">Weekend and month-end slots fill first. Same-day express is available on the <a href="service.html?id=same-day-express">express service</a> when you book before 2pm.</p>';
    } else if(step === 3){
      body = '<p class="muted" style="margin-bottom:16px">Optional extras, added to your flat rate. You can also ask the coordinator later — prices stay the same.</p>' +
        '<div style="display:grid;gap:10px">' + ADDONS.map(a =>
          '<label class="checkline"><input type="checkbox" class="b-addon" value="' + a.id + '"' + (draft.addons.includes(a.id) ? " checked" : "") + "><span><b>" + esc(a.name) + '</b></span><span class="amt">+' + taka(a.price) + "</span></label>").join("") + "</div>";
    } else {
      body = '<div class="grid c2" style="gap:14px">' +
        '<div class="field"><label class="f" for="b-name">Your full name</label><input id="b-name" value="' + esc(draft.name) + '" autocomplete="name"></div>' +
        '<div class="field"><label class="f" for="b-phone">Mobile number</label><input id="b-phone" value="' + esc(draft.phone) + '" autocomplete="tel" inputmode="tel"></div></div>' +
        '<div class="field"><label class="f" for="b-email">Email address</label><input type="email" id="b-email" value="' + esc(draft.email) + '" autocomplete="email"></div>' +
        '<div class="grid c2" style="gap:14px">' +
        '<div class="field"><label class="f" for="b-fromaddr">Pickup address (house, road)</label><input id="b-fromaddr" value="' + esc(draft.fromAddress) + '"></div>' +
        '<div class="field"><label class="f" for="b-toaddr">New home address (house, road)</label><input id="b-toaddr" value="' + esc(draft.toAddress) + '"></div></div>' +
        '<div class="field"><label class="f" for="b-notes">Anything we should know? (lift, narrow lane, heavy items…)</label><textarea id="b-notes" rows="3">' + esc(draft.notes) + "</textarea></div>" +
        (u ? '<p class="small muted">Booking as <b>' + esc(u.name) + "</b> — this move will appear in your dashboard.</p>"
           : '<p class="small muted">Booking as a guest is fine. <a href="signup.html">Create a free account</a> to track, reschedule and rate your move from a dashboard.</p>');
    }
    $("#wiz").innerHTML = wizHead + '<div class="layout-2col"><div class="form-card">' + body +
      '<div style="display:flex;gap:12px;margin-top:26px;flex-wrap:wrap">' +
      (step > 1 ? '<button type="button" class="btn ghost" id="wiz-back">← Back</button>' : "") +
      '<button type="button" class="btn" id="wiz-next" style="margin-left:auto">' + (step === 4 ? "Continue to checkout →" : "Continue →") + "</button></div></div>" +
      summaryHtml() + "</div>";
    bindStep();
  }
  function collect(){
    if(step === 1){
      draft.serviceId = $("#b-service").value;
      draft.from = $("#b-from").value; draft.to = $("#b-to").value;
      draft.homeSize = $("#b-size").value; draft.moverId = $("#b-mover").value;
    } else if(step === 2){
      draft.date = $("#b-date").value;
      const sl = $('input[name="slot"]:checked');
      if(sl) draft.slot = sl.value;
    } else if(step === 3){
      draft.addons = $$(".b-addon:checked").map(cb => cb.value);
    } else if(step === 4){
      draft.name = $("#b-name").value.trim(); draft.phone = $("#b-phone").value.trim();
      draft.email = $("#b-email").value.trim();
      draft.fromAddress = $("#b-fromaddr").value.trim(); draft.toAddress = $("#b-toaddr").value.trim();
      draft.notes = $("#b-notes").value.trim();
    }
    store.set("booking_draft", draft);
  }
  function bindStep(){
    const back = $("#wiz-back");
    if(back) back.addEventListener("click", () => { collect(); step--; draw(); window.scrollTo({top:0,behavior:"smooth"}); });
    $$("#wiz select, #wiz input, #wiz textarea").forEach(el =>
      el.addEventListener("change", () => { collect(); draw(); }));
    $("#wiz-next").addEventListener("click", () => {
      collect();
      if(step === 1 && draft.from === draft.to && draft.serviceId.startsWith("home")){
        toast("From and to areas are the same. That is fine for a within-area move — just add both addresses in step 4.", false);
      }
      if(step === 2 && !draft.date){
        fieldError($("#b-date"), "Please choose your moving date.");
        toast("Please choose a moving date to continue.", true); return;
      }
      if(step === 4){
        let ok = true;
        if(draft.name.length < 3){ fieldError($("#b-name"), "Please enter your full name."); ok = false; }
        if(!validPhone(draft.phone)){ fieldError($("#b-phone"), "Enter a valid Bangladeshi mobile number, e.g. 01712345678."); ok = false; }
        if(!validEmail(draft.email)){ fieldError($("#b-email"), "Enter a valid email address."); ok = false; }
        if(!ok){ toast("A few details need fixing before checkout.", true); return; }
        const t = totals();
        draft.total = t.total; draft.base = t.base; draft.areaFee = t.areaFee; draft.addonsTotal = t.addonsTotal;
        store.set("booking_draft", draft);
        location.href = "checkout.html";
        return;
      }
      step++; draw(); window.scrollTo({top:0,behavior:"smooth"});
    });
  }
  draw();
}

/* ---------- checkout ---------- */
function pageCheckout(){
  const draft = bookingDraft();
  if(!draft || !draft.serviceId || !draft.name){
    render("booking.html", pageHero('<a href="index.html">Home</a> › Checkout', "Checkout", "") +
      '<section class="block"><div class="wrap"><div class="empty"><div class="big">🚚</div><h3>No move in progress</h3>' +
      '<p class="muted">Start a booking and your summary will appear here for payment.</p>' +
      '<p style="margin-top:18px"><a class="btn" href="booking.html">Book a move →</a></p></div></div></section>');
    return;
  }
  const s = svcById(draft.serviceId) || SERVICES[1];
  let discount = 0, promoApplied = "";
  render("booking.html",
    pageHero('<a href="index.html">Home</a> › <a href="booking.html">Book a Move</a> › Checkout', "Confirm & pay",
      "Review your move, apply a promo code if you have one, and choose how to pay. Inside Dhaka, paying after the service is always an option.") +
    '<section class="block" style="padding-top:22px"><div class="wrap"><div class="layout-2col">' +
    '<div class="form-card"><h3 style="margin-bottom:16px">Payment method</h3>' +
      '<div class="radio-cards" id="pay-methods">' +
      [["bkash","📱 bKash","Pay now from your bKash account"],
       ["nagad","📲 Nagad","Pay now from your Nagad account"],
       ["card","💳 Debit / credit card","Visa, Mastercard, Amex"],
       ["cash","💵 Cash after service","Pay the crew when the move is done"]]
      .map((p,i) => '<label><input type="radio" name="pay" value="' + p[0] + '"' + (i===3?" checked":"") + "><span><b>" + p[1] + '</b><br><span class="small muted">' + p[2] + "</span></span></label>").join("") +
      '</div><div id="pay-extra" style="margin-top:16px"></div>' +
      '<h3 style="margin:28px 0 14px">Promo code</h3>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><input id="promo" style="flex:1;min-width:180px;text-transform:uppercase" aria-label="Promo code">' +
      '<button type="button" class="btn teal" id="promo-btn">Apply</button></div>' +
      '<p class="small muted" style="margin-top:8px">First booking? <b>MOVE10</b> takes 10% off. Students with ID save 15% with <b>STUDENT15</b>.</p>' +
      '<button type="button" class="btn" id="confirm-btn" style="width:100%;margin-top:28px;font-size:1.05rem">Confirm booking</button>' +
      '<p class="small muted" style="text-align:center;margin-top:12px">By confirming you agree to free reschedule up to 24h before your slot and our damage-protection terms.</p></div>' +
    '<aside class="sticky"><div class="form-card"><h3>Booking summary</h3><div class="route-line"></div><div id="co-lines"></div></div>' +
    '<div class="card" style="margin-top:18px"><div class="body"><b>Need help?</b><span class="small muted">Call us and a coordinator will finish this booking with you.</span>' +
    '<a class="btn small ghost" href="' + PHONE_LINK + '">📞 ' + PHONE + "</a></div></div></aside>" +
    "</div></div></section>");

  function lines(){
    const subtotal = draft.total;
    const total = subtotal - discount;
    $("#co-lines").innerHTML =
      '<div class="summary-row"><span>' + esc(s.name) + "</span><b>" + taka(draft.base) + "</b></div>" +
      '<div class="summary-row"><span>Route</span><b>' + esc(draft.from) + " → " + esc(draft.to) + "</b></div>" +
      '<div class="summary-row"><span>Date &amp; slot</span><b>' + esc(draft.date || "To confirm") + ", " + esc(draft.slot) + "</b></div>" +
      (draft.moverId && moverById(draft.moverId) ? '<div class="summary-row"><span>Requested crew</span><b>' + esc(moverById(draft.moverId).name) + "</b></div>" : "") +
      (draft.areaFee ? '<div class="summary-row"><span>Area fee</span><b>' + taka(draft.areaFee) + "</b></div>" : "") +
      (draft.addons && draft.addons.length ? '<div class="summary-row"><span>Add-ons</span><b>' + taka(draft.addonsTotal) + "</b></div>" : "") +
      (discount ? '<div class="summary-row" style="color:var(--green)"><span>Promo ' + esc(promoApplied) + "</span><b>−" + taka(discount) + "</b></div>" : "") +
      '<div class="summary-row total"><span>Total to pay</span><span>' + taka(total) + "</span></div>" +
      '<p class="small muted" style="margin-top:8px">Booked for ' + esc(draft.name) + " · " + esc(draft.phone) + "</p>";
    return total;
  }
  lines();
  function payExtra(){
    const method = $('input[name="pay"]:checked').value;
    const box = $("#pay-extra");
    if(method === "bkash" || method === "nagad"){
      box.innerHTML = '<div class="field" style="margin:0"><label class="f" for="pay-number">Your ' + (method === "bkash" ? "bKash" : "Nagad") + ' number</label>' +
        '<input id="pay-number" inputmode="tel" value="' + esc(draft.phone) + '"><p class="small muted" style="margin-top:6px">A payment request will be sent to this number after confirmation.</p></div>';
    } else if(method === "card"){
      box.innerHTML = '<div class="grid c2" style="gap:12px"><div class="field" style="margin:0"><label class="f" for="card-num">Card number</label><input id="card-num" inputmode="numeric" autocomplete="cc-number"></div>' +
        '<div class="field" style="margin:0"><label class="f" for="card-exp">Expiry (MM/YY)</label><input id="card-exp" autocomplete="cc-exp"></div></div>' +
        '<p class="small muted" style="margin-top:8px">Card details are processed by our payment partner and never stored by MoveEasy.</p>';
    } else {
      box.innerHTML = '<p class="small muted">No advance needed. Pay the crew leader in cash once everything is placed in your new home.</p>';
    }
  }
  $$('input[name="pay"]').forEach(r => r.addEventListener("change", payExtra));
  payExtra();
  $("#promo-btn").addEventListener("click", () => {
    const code = $("#promo").value.trim().toUpperCase();
    const codes = { MOVE10: 0.10, STUDENT15: 0.15, FAMILY5: 0.05 };
    if(codes[code]){
      discount = Math.round(draft.total * codes[code]);
      promoApplied = code;
      toast("Promo applied — you saved " + taka(discount) + "!");
    } else {
      discount = 0; promoApplied = "";
      toast("That promo code is not valid. Try MOVE10 for 10% off.", true);
    }
    lines();
  });
  $("#confirm-btn").addEventListener("click", () => {
    const method = $('input[name="pay"]:checked').value;
    if((method === "bkash" || method === "nagad") && !validPhone($("#pay-number").value)){
      fieldError($("#pay-number"), "Enter the mobile number linked to your account.");
      toast("Please check your payment number.", true); return;
    }
    if(method === "card"){
      const num = $("#card-num").value.replace(/\s/g, "");
      if(!/^\d{15,16}$/.test(num)){ fieldError($("#card-num"), "Enter the 15–16 digit card number."); toast("Please check your card number.", true); return; }
      if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test($("#card-exp").value.trim())){ fieldError($("#card-exp"), "Use MM/YY format."); toast("Please check the card expiry.", true); return; }
    }
    const total = lines();
    const booking = Object.assign({}, draft, {
      id: "ME-" + Date.now().toString(36).toUpperCase().slice(-6),
      serviceName: s.name, total, discount, promo: promoApplied,
      payment: { bkash:"bKash", nagad:"Nagad", card:"Card", cash:"Cash after service" }[method],
      status: "Confirmed", createdAt: new Date().toISOString(), rating: 0, review: ""
    });
    const all = store.get("bookings", []);
    all.unshift(booking);
    store.set("bookings", all);
    store.set("booking_draft", null);
    store.set("calc_estimate", null);
    modal('<div style="text-align:center"><div style="font-size:3rem">🎉</div><h3>Booking confirmed!</h3>' +
      '<p class="muted">Your booking reference is <b>' + booking.id + "</b>. A coordinator will call " + esc(booking.phone) +
      " within 30 minutes (7am–11pm) to confirm lift timing and your crew.</p>" +
      '<div class="route-line"></div><p><b>' + esc(booking.serviceName) + "</b><br>" + esc(booking.from) + " → " + esc(booking.to) +
      "<br>" + esc(booking.date || "") + ", " + esc(booking.slot) + "<br>Total: <b>" + taka(booking.total) + "</b> (" + esc(booking.payment) + ")</p>" +
      '<div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap">' +
      '<a class="btn" href="dashboard.html">View my bookings</a><a class="btn ghost" href="index.html">Back to home</a></div></div>');
    toast("Booking " + booking.id + " confirmed.");
  });
}

/* ---------- auth pages ---------- */
function authShell(title, sub, formHtml, footHtml){
  render("login.html",
    '<section class="block"><div class="wrap" style="max-width:520px">' +
    '<div style="text-align:center;margin-bottom:22px"><h1 style="font-size:2rem">' + title + '</h1><p class="muted" style="margin-top:8px">' + sub + '</p><div class="route-line" style="max-width:220px;margin:16px auto 0"></div></div>' +
    '<div class="form-card">' + formHtml + "</div>" +
    '<p class="small muted" style="text-align:center;margin-top:18px">' + footHtml + "</p></div></section>");
}
function pageSignup(){
  if(currentUser()){ location.href = "dashboard.html"; return; }
  authShell("Create your account", "Track bookings, reschedule in one tap and save your favourite crew.",
    '<form id="su-form" novalidate>' +
    '<div class="field"><label class="f" for="su-name">Full name</label><input id="su-name" autocomplete="name"></div>' +
    '<div class="field"><label class="f" for="su-phone">Mobile number</label><input id="su-phone" autocomplete="tel" inputmode="tel"></div>' +
    '<div class="field"><label class="f" for="su-email">Email address</label><input type="email" id="su-email" autocomplete="email"></div>' +
    '<div class="field"><label class="f" for="su-pass">Password</label><input type="password" id="su-pass" autocomplete="new-password">' +
    '<p class="small muted" style="margin-top:6px">At least 8 characters. Stored only as a salted hash in your browser — never sent anywhere.</p></div>' +
    '<div class="field"><label class="f" for="su-pass2">Confirm password</label><input type="password" id="su-pass2" autocomplete="new-password"></div>' +
    '<button class="btn" type="submit" style="width:100%">Create account →</button></form>',
    'Already have an account? <a href="login.html" style="font-weight:700">Log in</a>');
  $("#su-form").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#su-name").value.trim(), phone = $("#su-phone").value.trim(),
          email = $("#su-email").value.trim().toLowerCase(),
          pass = $("#su-pass").value, pass2 = $("#su-pass2").value;
    let ok = true;
    if(name.length < 3){ fieldError($("#su-name"), "Please enter your full name."); ok = false; }
    if(!validPhone(phone)){ fieldError($("#su-phone"), "Enter a valid Bangladeshi mobile number."); ok = false; }
    if(!validEmail(email)){ fieldError($("#su-email"), "Enter a valid email address."); ok = false; }
    if(pass.length < 8){ fieldError($("#su-pass"), "Password must be at least 8 characters."); ok = false; }
    if(pass !== pass2){ fieldError($("#su-pass2"), "Passwords do not match."); ok = false; }
    if(!ok) return;
    const all = users();
    if(all.some(u => u.email === email)){
      toast("An account with this email already exists — try logging in.", true); return;
    }
    const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
    all.push({ name, phone, email, salt, hash: await hashPassword(pass, salt), createdAt: new Date().toISOString() });
    store.set("users", all);
    store.set("session", { email });
    toast("Welcome to MoveEasy, " + name.split(" ")[0] + "! Your account is ready.");
    setTimeout(() => location.href = "dashboard.html", 700);
  });
}
function pageLogin(){
  if(currentUser()){ location.href = "dashboard.html"; return; }
  authShell("Welcome back", "Log in to see your bookings and favourite crew.",
    '<form id="li-form" novalidate>' +
    '<div class="field"><label class="f" for="li-email">Email address</label><input type="email" id="li-email" autocomplete="email"></div>' +
    '<div class="field"><label class="f" for="li-pass">Password</label><input type="password" id="li-pass" autocomplete="current-password"></div>' +
    '<p class="small" style="text-align:right;margin-bottom:16px"><a href="forgot.html" style="font-weight:700">Forgot your password?</a></p>' +
    '<button class="btn" type="submit" style="width:100%">Log in →</button></form>',
    'New to MoveEasy? <a href="signup.html" style="font-weight:700">Create a free account</a>');
  $("#li-form").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("#li-email").value.trim().toLowerCase(), pass = $("#li-pass").value;
    if(!validEmail(email)){ fieldError($("#li-email"), "Enter a valid email address."); return; }
    const u = users().find(x => x.email === email);
    if(!u || (await hashPassword(pass, u.salt)) !== u.hash){
      toast("Email or password is incorrect. Please try again.", true); return;
    }
    store.set("session", { email });
    toast("Welcome back, " + u.name.split(" ")[0] + "!");
    setTimeout(() => location.href = "dashboard.html", 600);
  });
}
function pageForgot(){
  authShell("Reset your password", "Enter your account email and mobile number, then choose a new password.",
    '<form id="fp-form" novalidate>' +
    '<div class="field"><label class="f" for="fp-email">Email address</label><input type="email" id="fp-email" autocomplete="email"></div>' +
    '<div class="field"><label class="f" for="fp-phone">Mobile number on the account</label><input id="fp-phone" inputmode="tel"></div>' +
    '<div class="field"><label class="f" for="fp-pass">New password</label><input type="password" id="fp-pass" autocomplete="new-password"></div>' +
    '<div class="field"><label class="f" for="fp-pass2">Confirm new password</label><input type="password" id="fp-pass2" autocomplete="new-password"></div>' +
    '<button class="btn" type="submit" style="width:100%">Set new password →</button></form>',
    'Remembered it after all? <a href="login.html" style="font-weight:700">Back to log in</a>');
  $("#fp-form").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("#fp-email").value.trim().toLowerCase(),
          phone = $("#fp-phone").value.replace(/[\s-]/g, ""),
          pass = $("#fp-pass").value, pass2 = $("#fp-pass2").value;
    let ok = true;
    if(!validEmail(email)){ fieldError($("#fp-email"), "Enter a valid email address."); ok = false; }
    if(pass.length < 8){ fieldError($("#fp-pass"), "Password must be at least 8 characters."); ok = false; }
    if(pass !== pass2){ fieldError($("#fp-pass2"), "Passwords do not match."); ok = false; }
    if(!ok) return;
    const all = users();
    const u = all.find(x => x.email === email);
    if(!u || u.phone.replace(/[\s-]/g, "") !== phone){
      toast("We could not match that email and mobile number to an account.", true); return;
    }
    u.salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
    u.hash = await hashPassword(pass, u.salt);
    store.set("users", all);
    toast("Password updated. Please log in with your new password.");
    setTimeout(() => location.href = "login.html", 800);
  });
}

/* ---------- dashboard ---------- */
function myBookings(){
  const u = currentUser();
  if(!u) return [];
  return store.get("bookings", []).filter(b => (b.email || "").toLowerCase() === u.email);
}
function saveBooking(updated){
  const all = store.get("bookings", []).map(b => b.id === updated.id ? updated : b);
  store.set("bookings", all);
}
function pageDashboard(){
  const u = currentUser();
  if(!u){
    render("dashboard.html", pageHero('<a href="index.html">Home</a> › Dashboard', "My dashboard", "") +
      '<section class="block"><div class="wrap" style="max-width:640px"><div class="empty"><div class="big">🔐</div>' +
      "<h3>Log in to see your bookings</h3><p class=\"muted\">Your moves, favourite crew and saved services live here once you log in.</p>" +
      '<p style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="login.html">Log in</a>' +
      '<a class="btn ghost" href="signup.html">Create account</a></p></div></div></section>');
    return;
  }
  let tab = "bookings";
  render("dashboard.html",
    pageHero('<a href="index.html">Home</a> › Dashboard', "Hello, " + esc(u.name.split(" ")[0]) + " 👋",
      "Manage your moves, favourite crew and saved services in one place.") +
    '<section class="block" style="padding-top:22px"><div class="wrap">' +
    '<div class="tabs" id="dash-tabs">' +
      [["bookings","📦 My bookings"],["favourites","♥ Favourites"],["profile","👤 Profile"]].map(t =>
        '<button type="button" class="pill' + (t[0] === tab ? " on" : "") + '" data-tab="' + t[0] + '">' + t[1] + "</button>").join("") +
      '<button type="button" class="pill" id="dash-logout" style="margin-left:auto">Log out</button></div>' +
    '<div id="dash-body"></div></div></section>');

  $("#dash-logout").addEventListener("click", logout);
  $$("#dash-tabs .pill[data-tab]").forEach(p => p.addEventListener("click", () => {
    tab = p.dataset.tab;
    $$("#dash-tabs .pill").forEach(x => x.classList.toggle("on", x === p));
    draw();
  }));

  function draw(){
    const box = $("#dash-body");
    if(tab === "bookings"){
      const list = myBookings();
      if(!list.length){
        box.innerHTML = '<div class="empty"><div class="big">🚚</div><h3>No bookings yet</h3>' +
          '<p class="muted">Your first move is two minutes away — and code <b>MOVE10</b> saves 10%.</p>' +
          '<p style="margin-top:18px"><a class="btn" href="booking.html">Book a move →</a></p></div>';
        return;
      }
      box.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px">' +
        "<b>" + list.length + ' booking' + (list.length > 1 ? "s" : "") + '</b>' +
        '<span style="display:flex;gap:10px"><button type="button" class="btn small ghost" id="csv-btn">⬇ Export CSV</button>' +
        '<a class="btn small" href="booking.html">+ New booking</a></span></div>' +
        '<div style="overflow-x:auto"><table><thead><tr><th>Reference</th><th>Service &amp; route</th><th>Date</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
        list.map(b => "<tr><td><b>" + esc(b.id) + "</b><div class=\"small muted\">" + esc(b.payment) + "</div></td>" +
          "<td><b>" + esc(b.serviceName) + "</b><div class=\"small muted\">" + esc(b.from) + " → " + esc(b.to) +
          (b.moverId && moverById(b.moverId) ? " · Crew: " + esc(moverById(b.moverId).name) : "") + "</div>" +
          (b.rating ? '<div class="small"><span class="stars">' + stars(b.rating) + "</span> " + esc(b.review || "") + "</div>" : "") + "</td>" +
          "<td>" + esc(b.date || "—") + '<div class="small muted">' + esc(b.slot) + "</div></td>" +
          "<td><b>" + taka(b.total) + "</b></td>" +
          '<td><span class="status' + (b.status === "Cancelled" ? " cancelled" : b.status === "Completed" ? " completed" : "") + '">' + esc(b.status) + "</span></td>" +
          '<td><div style="display:flex;gap:6px;flex-wrap:wrap">' +
          (b.status === "Confirmed"
            ? '<button type="button" class="btn small teal" data-act="reschedule" data-id="' + b.id + '">Reschedule</button>' +
              '<button type="button" class="btn small ghost" data-act="complete" data-id="' + b.id + '">Mark done</button>' +
              '<button type="button" class="btn small ghost" data-act="cancel" data-id="' + b.id + '">Cancel</button>'
            : "") +
          (b.status !== "Cancelled" ? '<button type="button" class="btn small" data-act="rate" data-id="' + b.id + '">' + (b.rating ? "Edit review" : "Rate move") + "</button>" : "") +
          "</div></td></tr>").join("") +
        "</tbody></table></div>";
      $("#csv-btn").addEventListener("click", exportCsv);
      $$("#dash-body [data-act]").forEach(btn => btn.addEventListener("click", () => bookingAction(btn.dataset.act, btn.dataset.id)));
    } else if(tab === "favourites"){
      const f = favs();
      const svcs = f.services.map(svcById).filter(Boolean);
      const mvrs = f.movers.map(moverById).filter(Boolean);
      box.innerHTML = (!svcs.length && !mvrs.length)
        ? '<div class="empty"><div class="big">♥</div><h3>No favourites saved yet</h3><p class="muted">Tap the heart on any service or crew member and they will wait for you here.</p>' +
          '<p style="margin-top:18px"><a class="btn" href="services.html">Browse services</a></p></div>'
        : (svcs.length ? '<h3 style="margin-bottom:16px">Saved services</h3><div class="grid c3" style="margin-bottom:34px">' + svcs.map(serviceCard).join("") + "</div>" : "") +
          (mvrs.length ? '<h3 style="margin-bottom:16px">Favourite crew</h3><div class="grid c3">' + mvrs.map(moverCard).join("") + "</div>" : "");
    } else {
      box.innerHTML = '<div class="form-card" style="max-width:560px"><h3 style="margin-bottom:18px">Your profile</h3>' +
        '<div class="summary-row"><span>Name</span><b>' + esc(u.name) + "</b></div>" +
        '<div class="summary-row"><span>Email</span><b>' + esc(u.email) + "</b></div>" +
        '<div class="summary-row"><span>Mobile</span><b>' + esc(u.phone || "—") + "</b></div>" +
        '<div class="summary-row"><span>Member since</span><b>' + esc((u.createdAt || "").slice(0,10)) + "</b></div>" +
        '<div class="field" style="margin-top:22px"><label class="f" for="pf-phone">Update mobile number</label>' +
        '<div style="display:flex;gap:10px"><input id="pf-phone" value="' + esc(u.phone || "") + '" inputmode="tel">' +
        '<button type="button" class="btn teal" id="pf-save">Save</button></div></div>' +
        '<button type="button" class="btn ghost" id="pf-logout">Log out</button></div>';
      $("#pf-save").addEventListener("click", () => {
        const phone = $("#pf-phone").value.trim();
        if(!validPhone(phone)){ fieldError($("#pf-phone"), "Enter a valid Bangladeshi mobile number."); return; }
        const all = users().map(x => x.email === u.email ? Object.assign(x, { phone }) : x);
        store.set("users", all);
        toast("Mobile number updated.");
      });
      $("#pf-logout").addEventListener("click", logout);
    }
  }
  function exportCsv(){
    const rows = [["Reference","Service","From","To","Date","Slot","Total (BDT)","Payment","Status"]];
    myBookings().forEach(b => rows.push([b.id, b.serviceName, b.from, b.to, b.date || "", b.slot, b.total, b.payment, b.status]));
    const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type:"text/csv" }));
    a.download = "moveeasy-bookings.csv";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Bookings exported as CSV.");
  }
  function bookingAction(act, id){
    const b = myBookings().find(x => x.id === id);
    if(!b) return;
    if(act === "cancel"){
      modal("<h3>Cancel this booking?</h3><p class=\"muted\">Booking <b>" + esc(b.id) + "</b> (" + esc(b.serviceName) + ", " + esc(b.date || "") +
        ") will be cancelled. There is no charge, and you can book again any time.</p>" +
        '<div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap"><button type="button" class="btn" id="m-yes">Yes, cancel it</button>' +
        '<button type="button" class="btn ghost" onclick="closeModal()">Keep my booking</button></div>');
      $("#m-yes").addEventListener("click", () => {
        b.status = "Cancelled"; saveBooking(b); closeModal(); draw();
        toast("Booking " + b.id + " cancelled. We hope to move you another day.");
      });
    } else if(act === "complete"){
      b.status = "Completed"; saveBooking(b); draw();
      toast("Marked as completed. Thank you for moving with MoveEasy!");
    } else if(act === "reschedule"){
      modal("<h3>Reschedule booking " + esc(b.id) + "</h3>" +
        '<div class="field"><label class="f" for="rs-date">New date</label><input type="date" id="rs-date" min="' +
        new Date().toISOString().slice(0,10) + '" value="' + esc(b.date || "") + '"></div>' +
        '<div class="field"><label class="f" for="rs-slot">Arrival slot</label><select id="rs-slot">' +
        ["7:00 AM – 9:00 AM","9:00 AM – 11:00 AM","11:00 AM – 1:00 PM","2:00 PM – 4:00 PM","4:00 PM – 6:00 PM"]
          .map(sl => '<option' + (sl === b.slot ? " selected" : "") + ">" + sl + "</option>").join("") + "</select></div>" +
        '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn" id="rs-save">Save new slot</button>' +
        '<button type="button" class="btn ghost" onclick="closeModal()">Back</button></div>');
      $("#rs-save").addEventListener("click", () => {
        const d = $("#rs-date").value;
        if(!d){ fieldError($("#rs-date"), "Please choose a date."); return; }
        b.date = d; b.slot = $("#rs-slot").value; saveBooking(b); closeModal(); draw();
        toast("Booking " + b.id + " moved to " + d + ", " + b.slot + ".");
      });
    } else if(act === "rate"){
      let rating = b.rating || 5;
      modal("<h3>Rate your move</h3><p class=\"muted\">" + esc(b.serviceName) + " · " + esc(b.from) + " → " + esc(b.to) + "</p>" +
        '<div class="rate-stars" id="rate-stars" style="margin:16px 0">' +
        [1,2,3,4,5].map(n => '<button type="button" data-n="' + n + '" aria-label="' + n + ' stars">★</button>').join("") + "</div>" +
        '<div class="field"><label class="f" for="rate-text">Your review</label><textarea id="rate-text" rows="3">' + esc(b.review || "") + "</textarea></div>" +
        '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn" id="rate-save">Save review</button>' +
        '<button type="button" class="btn ghost" onclick="closeModal()">Back</button></div>');
      const paint = () => $$("#rate-stars button").forEach(btn => btn.classList.toggle("on", +btn.dataset.n <= rating));
      paint();
      $$("#rate-stars button").forEach(btn => btn.addEventListener("click", () => { rating = +btn.dataset.n; paint(); }));
      $("#rate-save").addEventListener("click", () => {
        b.rating = rating; b.review = $("#rate-text").value.trim();
        if(b.status === "Confirmed") b.status = "Completed";
        saveBooking(b); closeModal(); draw();
        toast("Thank you for the " + rating + "-star review!");
      });
    }
  }
  draw();
}

/* ---------- about / contact / faq / blog / article / 404 ---------- */
function pageAbout(){
  render("about.html",
    pageHero('<a href="index.html">Home</a> › About', "About MoveEasy",
      "We started MoveEasy in 2019 with one pickup and a simple promise: the price we quote is the price you pay, and your belongings are treated like our own.") +
    '<section class="block" style="padding-top:26px"><div class="wrap"><div class="layout-2col">' +
    '<div><h2 style="margin-bottom:14px">Dhaka moves, done properly</h2>' +
    '<p class="muted" style="margin-bottom:14px">Anyone who has shifted home in Dhaka knows the old way: haggling with day labourers, a truck that arrives three hours late, and a final bill that looks nothing like the first quote. MoveEasy replaces all of that with flat rates shown upfront, uniformed and background-checked crews, covered GPS-tracked trucks and damage protection on every single move.</p>' +
    '<p class="muted" style="margin-bottom:14px">Today our 60+ movers, packers and coordinators complete more than 300 moves a month across 20 Dhaka neighbourhoods, plus intercity runs to every district in Bangladesh. Families, students, senior citizens, offices and hospitals all move with the same promise: careful hands, honest prices, on-time arrival.</p>' +
    '<ul class="ticks"><li>Background-checked, uniformed crew with ID cards</li><li>Flat rates confirmed before we start</li><li>Damage protection on every move</li><li>Pay after the service — bKash, Nagad, card or cash</li><li>Free reschedule up to 24 hours before your slot</li></ul></div>' +
    '<div class="img-wrap"><img src="images/about-team.jpg" alt="MoveEasy team members packing with care" style="border-radius:24px;box-shadow:var(--shadow-lg);width:100%;aspect-ratio:4/3;object-fit:cover"></div>' +
    "</div>" +
    '<div class="stat-row" style="margin-top:48px">' +
    [["9,400+","Moves completed"],["60+","Crew members"],["20","Dhaka areas"],["4.9 ★","Customer rating"]].map(s =>
      '<div class="stat"><b>' + s[0] + '</b><span class="muted">' + s[1] + "</span></div>").join("") + "</div>" +
    '<h2 style="margin:52px 0 22px">What customers say</h2><div class="grid c3">' + REVIEWS.slice(3).map(reviewCard).join("") + "</div>" +
    "</div></section>" + ctaBand());
}
function pageContact(){
  render("contact.html",
    pageHero('<a href="index.html">Home</a> › Contact', "Contact us",
      "Questions about a move, a quote or an existing booking? Call, email or send the form — a coordinator replies within a few working hours.") +
    '<section class="block" style="padding-top:26px"><div class="wrap"><div class="layout-2col">' +
    '<form class="form-card" id="contact-form" novalidate><h3 style="margin-bottom:18px">Send a message</h3>' +
    '<div class="grid c2" style="gap:14px"><div class="field"><label class="f" for="ct-name">Your name</label><input id="ct-name" autocomplete="name"></div>' +
    '<div class="field"><label class="f" for="ct-phone">Mobile number</label><input id="ct-phone" inputmode="tel" autocomplete="tel"></div></div>' +
    '<div class="field"><label class="f" for="ct-email">Email address</label><input type="email" id="ct-email" autocomplete="email"></div>' +
    '<div class="field"><label class="f" for="ct-topic">Topic</label><select id="ct-topic"><option>Quote for a move</option><option>Existing booking</option><option>Office / corporate move</option><option>Storage</option><option>Feedback or complaint</option><option>Something else</option></select></div>' +
    '<div class="field"><label class="f" for="ct-msg">Message</label><textarea id="ct-msg" rows="5"></textarea></div>' +
    '<button class="btn" type="submit" style="width:100%">Send message →</button></form>' +
    '<aside><div class="form-card"><h3 style="margin-bottom:16px">Reach us directly</h3>' +
    '<p style="margin-bottom:12px">📞 <a href="' + PHONE_LINK + '" style="font-weight:800">' + PHONE + '</a><br><span class="small muted">7am–11pm, every day of the week</span></p>' +
    '<p style="margin-bottom:12px">✉️ <a href="mailto:' + EMAIL + '" style="font-weight:700">' + EMAIL + '</a><br><span class="small muted">Replies within a few working hours</span></p>' +
    '<p>📍 House 12, Road 5, Tejgaon Industrial Area,<br>Dhaka 1208, Bangladesh</p>' +
    '<div class="route-line"></div><p class="small muted">Moving today and in a hurry? Our same-day express crew can be at your door within 2 hours when you book before 2pm.</p>' +
    '<a class="btn small" href="booking.html?service=same-day-express" style="margin-top:12px">Book express move</a></div></aside>' +
    "</div></div></section>");
  $("#contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#ct-name").value.trim(), phone = $("#ct-phone").value.trim(),
          email = $("#ct-email").value.trim(), msg = $("#ct-msg").value.trim();
    let ok = true;
    if(name.length < 3){ fieldError($("#ct-name"), "Please enter your name."); ok = false; }
    if(!validPhone(phone)){ fieldError($("#ct-phone"), "Enter a valid Bangladeshi mobile number."); ok = false; }
    if(!validEmail(email)){ fieldError($("#ct-email"), "Enter a valid email address."); ok = false; }
    if(msg.length < 10){ fieldError($("#ct-msg"), "Please write a little more so we can help properly."); ok = false; }
    if(!ok){ toast("A few fields need attention.", true); return; }
    const msgs = store.get("messages", []);
    msgs.unshift({ name, phone, email, topic: $("#ct-topic").value, msg, at: new Date().toISOString() });
    store.set("messages", msgs);
    e.target.reset();
    toast("Message sent, " + name.split(" ")[0] + "! A coordinator will reply within a few working hours.");
  });
}
function pageFaq(){
  render("faq.html",
    pageHero('<a href="index.html">Home</a> › FAQs', "Frequently asked questions",
      "Everything Dhaka families ask us before booking. Still unsure? Call " + PHONE + " and a coordinator will walk you through it.") +
    '<section class="block" style="padding-top:26px"><div class="wrap" style="max-width:820px">' +
    FAQS.map((f, i) => '<div class="faq-item' + (i === 0 ? " open" : "") + '"><button type="button" class="faq-q">' + esc(f[0]) +
      '<span class="chev">▾</span></button><div class="faq-a">' + esc(f[1]) + "</div></div>").join("") +
    '<div class="empty" style="margin-top:30px"><div class="big">💬</div><h3>Still have a question?</h3>' +
    '<p class="muted">Our coordinators answer 7am–11pm, every day.</p>' +
    '<p style="margin-top:16px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="' + PHONE_LINK + '">📞 ' + PHONE + '</a>' +
    '<a class="btn ghost" href="contact.html">Send a message</a></p></div>' +
    "</div></section>");
  $$(".faq-q").forEach(btn => btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains("open");
    $$(".faq-item").forEach(x => x.classList.remove("open"));
    if(!wasOpen) item.classList.add("open");
  }));
}
function pageBlog(){
  render("blog.html",
    pageHero('<a href="index.html">Home</a> › Guides', "Moving guides & tips",
      "Practical advice from our coordinators and packing specialists — checklists, packing methods and settling-in plans that actually work in Dhaka.") +
    '<section class="block" style="padding-top:26px"><div class="wrap"><div class="grid c2">' +
    ARTICLES.map(a => '<article class="card"><div class="img-wrap"><a href="article.html?id=' + a.id + '"><img class="cover" src="' + a.img + '" alt="' + esc(a.title) + '" loading="lazy"></a></div>' +
      '<div class="body"><div><span class="chip">' + esc(a.cat) + '</span> <span class="small muted">' + a.date + " · " + a.read + "</span></div>" +
      '<h3><a href="article.html?id=' + a.id + '" style="color:inherit">' + esc(a.title) + '</a></h3><p class="muted small">' + esc(a.intro) + "</p>" +
      '<div class="foot"><a class="btn small teal" href="article.html?id=' + a.id + '">Read guide →</a></div></div></article>').join("") +
    "</div></div></section>" + ctaBand());
}
function pageArticle(){
  const id = new URLSearchParams(location.search).get("id");
  const a = ARTICLES.find(x => x.id === id) || ARTICLES[0];
  const others = ARTICLES.filter(x => x.id !== a.id).slice(0,2);
  render("blog.html",
    pageHero('<a href="index.html">Home</a> › <a href="blog.html">Guides</a> › ' + esc(a.cat), esc(a.title),
      a.date + " · " + a.read + " · By the MoveEasy coordination team") +
    '<section class="block" style="padding-top:22px"><div class="wrap" style="max-width:820px">' +
    '<img src="' + a.img + '" alt="' + esc(a.title) + '" style="border-radius:24px;box-shadow:var(--shadow-lg);width:100%;aspect-ratio:16/8;object-fit:cover">' +
    '<div class="article-body" style="margin-top:30px"><p style="font-size:1.12rem"><b>' + esc(a.intro) + "</b></p>" +
    a.body.map(sec => "<h3>" + esc(sec[0]) + "</h3><p>" + esc(sec[1]) + "</p>").join("") + "</div>" +
    '<div class="cta-band" style="margin-top:40px"><div><h2>Planning a move?</h2><p>Get your flat rate in two minutes — no advance needed inside Dhaka.</p></div>' +
    '<a class="btn" href="booking.html">Get My Quote</a></div>' +
    '<h2 style="margin:48px 0 20px">More guides</h2><div class="grid c2">' +
    others.map(o => '<article class="card"><div class="img-wrap"><a href="article.html?id=' + o.id + '"><img class="cover" src="' + o.img + '" alt="' + esc(o.title) + '" loading="lazy"></a></div>' +
      '<div class="body"><span class="chip">' + esc(o.cat) + '</span><h3><a href="article.html?id=' + o.id + '" style="color:inherit">' + esc(o.title) + "</a></h3>" +
      '<div class="foot"><a class="btn small teal" href="article.html?id=' + o.id + '">Read →</a></div></div></article>').join("") +
    "</div></div></section>");
}
function page404(){
  render("",
    '<section class="block"><div class="wrap" style="max-width:640px;text-align:center;padding:40px 20px">' +
    '<div style="font-size:4rem">📦</div><h1 style="font-size:2.4rem;margin:14px 0">This box is empty</h1>' +
    '<p class="muted">The page you are looking for has already been moved. Let us take you somewhere useful instead.</p>' +
    '<div class="route-line" style="max-width:280px;margin:26px auto"></div>' +
    '<p style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn" href="index.html">Back to home</a>' +
    '<a class="btn ghost" href="services.html">Browse services</a><a class="btn ghost" href="booking.html">Book a move</a></p>' +
    "</div></section>");
}

/* ---------- router ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  const routes = {
    index: pageHome, services: pageServices, service: pageService, movers: pageMovers,
    booking: pageBooking, checkout: pageCheckout, plans: pagePlans, areas: pageAreas,
    about: pageAbout, contact: pageContact, faq: pageFaq, blog: pageBlog,
    article: pageArticle, login: pageLogin, signup: pageSignup, forgot: pageForgot,
    dashboard: pageDashboard, "404": page404
  };
  (routes[page] || page404)();
});
