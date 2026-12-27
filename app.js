"use strict";
const page = document.documentElement;
const theme = document.querySelector(".theme-toggle");
const themeSymbol = theme.querySelector(".theme-symbol");
function applyTheme(value) {
  page.dataset.theme = value;
  const next = value === "dark" ? "light" : "dark";
  theme.setAttribute("aria-label", "Switch to " + next + " mode");
  theme.title = "Switch to " + next + " mode";
  themeSymbol.textContent = value === "dark" ? "☀" : "☾";
}
try { const saved=localStorage.getItem("uc-theme"); if(saved==="light"||saved==="dark") applyTheme(saved); } catch {}
theme.addEventListener("click", () => {
  const value = page.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(value);
  try { localStorage.setItem("uc-theme",value); } catch {}
});
const mobileButton=document.querySelector(".mobile-toggle");
const navLinks=document.querySelector(".nav-links");
function closeNav(){navLinks.classList.remove("open");mobileButton.setAttribute("aria-expanded","false");mobileButton.setAttribute("aria-label","Open navigation")}
mobileButton.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");mobileButton.setAttribute("aria-expanded",String(open));mobileButton.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav()});
const links=[...document.querySelectorAll(".nav-link")];
const sections=[...document.querySelectorAll(".section-anchor")];
const progress=document.querySelector(".reading-progress");
function updateScroll(){
  const y=window.scrollY;
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?Math.min(100,y/max*100):0)+"%";
  const target=sections.filter(s=>s.getBoundingClientRect().top<=150).at(-1)||sections[0];
  const active=max>0&&y>=max-5?sections.at(-1):target;
  links.forEach(l=>{const current=l.getAttribute("href")==="#"+active.id;l.classList.toggle("active",current);if(current)l.setAttribute("aria-current","location");else l.removeAttribute("aria-current")});
}
window.addEventListener("scroll",updateScroll,{passive:true});
window.addEventListener("resize",updateScroll);
updateScroll();
const cards=[...document.querySelectorAll(".project-card")];
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>{const selected=b===button;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected))});
  cards.forEach(card=>{card.hidden=button.dataset.filter!=="all"&&card.dataset.category!==button.dataset.filter});
}));
const projects={
restaurant:{type:"FULL-STACK WEB APPLICATION",title:"Restaurant Management System",desc:"A full-stack application that connects a restaurant and food-item management backend with an interactive React frontend. The project demonstrates API design, relational data modeling and frontend integration.",stack:["Java","Spring Boot","Spring Data JPA","React","Axios","MySQL"],highlights:["Created REST endpoints to create, retrieve, update and delete restaurant records.","Associated food items with restaurants using JPA entity relationships.","Integrated Axios requests in React to load restaurant and menu data from the backend.","Built a navigation and menu experience with search and loading/error states."],links:[["Frontend repository","https://github.com/UdayaChandra-36/Spring_boot_Crud_operation_Restaurant_fronend"],["Backend repository","https://github.com/UdayaChandra-36/Spring_boot_restaurant_backend"]]},
electro:{type:"E-COMMERCE APPLICATION · IN DEVELOPMENT",title:"ElectroMart",desc:"An electronics e-commerce project focused on a clean backend architecture for products and categories. Backend implementation is underway; the React shopping interface is a planned next step.",stack:["Java","Spring Boot","Spring Data JPA","MySQL","REST APIs","React (planned)"],highlights:["Implemented product and category entities with relational mapping.","Developed REST operations for adding, retrieving, updating, searching and deleting products.","Designed product image support using URLs or uploaded files.","Working toward a complete React frontend and end-to-end integration."],links:[["GitHub repository","https://github.com/UdayaChandra-36/Electromart/tree/main"]]},
air:{type:"IOT & DATA APPLICATION",title:"Smart Air Quality Monitoring & Health Advisory System",desc:"An indoor monitoring project that combines ESP32 hardware, sensor data capture and Python software to make environmental readings easier to understand.",stack:["ESP32","BME680","Arduino IDE","Python","Flask","Pandas"],highlights:["Captured temperature, humidity, air pressure and gas-resistance readings using the ESP32 and BME680 sensor.","Streamed data to a Python application through serial communication and logged readings for analysis.","Developed a dashboard to show measured conditions and prototype advisory logic.","Explored classification of air conditions using sensor data. The prototype is not a calibrated air-quality or medical device."],links:[]},
stay:{type:"JAVA SERVLET APPLICATION · IN DEVELOPMENT",title:"StayEase",desc:"A hospitality management application designed to practice Java Servlet, JSP and JDBC development through realistic hotel operations.",stack:["Java","Jakarta Servlets","JSP","JDBC","MySQL","Tomcat"],highlights:["Created database schemas for guests, rooms, bookings, employees, administrators and users.","Implemented initial Java model classes and established a successful JDBC connection.","Planning CRUD operations and an admin dashboard for managing core hotel records.","Currently developing and testing the servlet-based workflow."],links:[]}
};
const dialog=document.getElementById("project-dialog");
let lastTrigger=null;
function openProject(key,trigger){
 const p=projects[key]; if(!p)return;
 lastTrigger=trigger;
 document.getElementById("dialog-type").textContent=p.type;
 document.getElementById("dialog-title").textContent=p.title;
 document.getElementById("dialog-desc").textContent=p.desc;
 const stack=document.getElementById("dialog-stack");stack.replaceChildren(...p.stack.map(t=>{const el=document.createElement("span");el.textContent=t;return el}));
 const highlights=document.getElementById("dialog-highlights");highlights.replaceChildren(...p.highlights.map(t=>{const el=document.createElement("li");el.textContent=t;return el}));
 const linkbox=document.getElementById("dialog-link");linkbox.replaceChildren(...p.links.map(([label,url],i)=>{const a=document.createElement("a");a.textContent=label;a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.className="button "+(i===0?"primary":"secondary");return a}));
 dialog.showModal();dialog.querySelector(".dialog-close").focus();
}
document.querySelectorAll(".detail-button").forEach(button=>button.addEventListener("click",()=>openProject(button.dataset.project,button)));
dialog.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener("close",()=>{if(lastTrigger)lastTrigger.focus()});
const copy=document.querySelector(".copy-email");
const status=document.querySelector(".copy-status");
copy.addEventListener("click",async()=>{
 const email="2200100036iot@gmail.com";
 try{await navigator.clipboard.writeText(email);status.textContent="Email copied to clipboard.";copy.textContent="Copied!";setTimeout(()=>{copy.textContent="Copy email";status.textContent=""},3000)}
 catch{status.textContent="Email address: "+email}
});
