const items = [
  {name:"Tender Coconut Juice (Chilled)",price:70,category:"coconut",note:"Coconut special"},
  {name:"Tender Coconut Juice (With Ice)",price:90,category:"coconut",note:"Coconut special"},
  {name:"Tender Coco Dryfruit Milkshake",price:130,category:"coconut",note:"Coconut special"},
  {name:"Tender Coco Banana Milkshake",price:150,category:"coconut",note:"Coconut special"},
  {name:"Kaju Dryfruit Milkshake",price:120,category:"coconut",note:"Coconut special"},
  {name:"Coconut Water",price:60,category:"coconut",note:"Coconut special"},
  {name:"Rose Milk",price:70,category:"juice",note:"Fresh fruit juices"},
  {name:"Badam Milk",price:70,category:"juice",note:"Fresh fruit juices"},
  {name:"Avocado Juice",price:90,category:"juice",note:"Fresh fruit juices"},
  {name:"Grape Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Muskmelon Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Pineapple Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Banana Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Watermelon Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Sapota Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Mosambi Juice",price:60,category:"juice",note:"Fresh fruit juices"},
  {name:"Fruit Bowl",price:70,category:"juice",note:"Fresh fruit juices"},
  {name:"Plain Salted Corn",price:50,category:"corn",note:"Sweet corn special"},
  {name:"Classic Butter Corn",price:60,category:"corn",note:"Sweet corn special"},
  {name:"Peri Peri Corn",price:60,category:"corn",note:"Sweet corn special"},
  {name:"Pepper Corn",price:60,category:"corn",note:"Sweet corn special"},
  {name:"Coconut Juice + Any Corn Combo",price:120,category:"combo",note:"Special combo"}
];
let activeFilter = "all";
const grid = document.getElementById("menu-grid");
const search = document.getElementById("menu-search");
function renderMenu(){
  const term = search.value.trim().toLowerCase();
  const filtered = items.filter(item => (activeFilter === "all" || item.category === activeFilter) && item.name.toLowerCase().includes(term));
  grid.innerHTML = filtered.length ? filtered.map(item => `
    <article class="menu-card">
      <div><h3>${item.name}</h3><p>${item.note}</p></div>
      <strong class="menu-price">₹${item.price}</strong>
    </article>`).join("") : '<div class="empty-state">No menu items match your search.</div>';
}
document.querySelectorAll(".tab").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  renderMenu();
}));
search.addEventListener("input", renderMenu);
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded","false");
  toggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();