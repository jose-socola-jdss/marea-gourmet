import { gsap } from "gsap";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle
  const menuToggle = document.getElementById("menu-button");
  const navMenu = document.getElementById("nav-menu");
  const header = document.querySelector(".site-header");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      header.classList.toggle("menu-open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        header.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Footer Year
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // GSAP Entrance Motion
  gsap.from(".hero-content .badge, .hero-content .hero-title, .hero-content .hero-lead, .hero-content .hero-actions", {
    y: 35,
    opacity: 0,
    duration: 1.3,
    stagger: 0.16,
    ease: "power3.out"
  });

  gsap.from(".hero-visual", {
    scale: 0.9,
    opacity: 0,
    duration: 1.4,
    ease: "power3.out",
    delay: 0.2
  });

  // Circular Gourmet Plates Mouse-Parallax Loop
  const platesCanvas = document.querySelector(".circular-gourmet-plates");
  if (platesCanvas) {
    platesCanvas.addEventListener("mousemove", (e) => {
      const rect = platesCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Move nested rings at slightly offset speeds for elegant depth
      gsap.to(".ring-1", { x: x * 0.12, y: y * 0.12, duration: 0.5, ease: "power2.out" });
      gsap.to(".ring-2", { x: -x * 0.06, y: -y * 0.06, duration: 0.5, ease: "power2.out" });
      gsap.to(".ring-3", { x: x * 0.16, y: y * 0.16, duration: 0.5, ease: "power2.out" });
    });

    platesCanvas.addEventListener("mouseleave", () => {
      // Re-center smoothly
      gsap.to(".plate-ring", { x: 0, y: 0, duration: 0.8, ease: "power2.out" });
    });
  }

  // Hover Menu Details disclosure logic
  const menuItems = document.querySelectorAll(".menu-list-item");
  const detailCard = document.getElementById("hover-detail-card");
  const detailKicker = document.getElementById("detail-kicker");
  const detailTitle = document.getElementById("detail-title");
  const detailDesc = document.getElementById("detail-desc");
  const detailParams = document.getElementById("detail-params");
  const detailTemp = document.getElementById("detail-temp");
  const detailWine = document.getElementById("detail-wine");

  const courseData = {
    vieira: {
      kicker: "Entrante Frío / I",
      title: "Vieira confitada en mantequilla avellana",
      desc: "Vieira gigante de profundidad marcada a fuego vivo, crema fina de chirivía caramelizada, láminas capilares de trufa negra de invierno y crujiente de sésamo.",
      temp: "18°C Témpera ideal",
      wine: "Chardonnay Barrica"
    },
    mero: {
      kicker: "Plato Fuerte / II",
      title: "Mero negro ahumado al sarmiento",
      desc: "Mero salvaje del Atlántico asado lentamente sobre brasas de sarmiento de vid, emulsión cítrica de azafrán real, espárragos de mar y chalota glaseada.",
      temp: "58°C Servido caliente",
      wine: "Albariño Rías Baixas"
    },
    choco: {
      kicker: "Postre de Autor / III",
      title: "Esfera de cacao amargo y cardamomo",
      desc: "Capa quebradiza de chocolate oscuro al 72%, mousse aireada de cardamomo, ganache fundida de cassis silvestre y crumble de sal gruesa de mar.",
      temp: "10°C Servido fresco",
      wine: "Porto Tawny 10 Años"
    }
  };

  menuItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      const courseKey = item.dataset.course;
      const data = courseData[courseKey];
      if (!data) return;

      // Animate card swap with GSAP fade-in-up
      gsap.to([detailKicker, detailTitle, detailDesc, detailParams], {
        opacity: 0,
        y: -4,
        duration: 0.15,
        stagger: 0.02,
        onComplete: () => {
          detailKicker.textContent = data.kicker;
          detailTitle.textContent = data.title;
          detailDesc.textContent = data.desc;
          detailTemp.textContent = data.temp;
          detailWine.textContent = data.wine;
          
          detailParams.style.display = "flex";

          gsap.to([detailKicker, detailTitle, detailDesc, detailParams], {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.02,
            ease: "power2.out"
          });
        }
      });
    });
  });
});

// Custom Tasting Menu Planner Web Component
class TastingMenuPlanner extends HTMLElement {
  constructor() {
    super();
    this.activeCategory = "entradas";
    
    this.dishes = {
      entradas: [
        { id: "e1", name: "Tartar de Atún y Alga Nori", desc: "Atún rojo de aleta azul picado a mano, infusión ligera de jengibre fresco, emulsión cremosa de alga nori y crujiente sésamo negro.", wine: "Chardonnay Barrica", cost: 35 },
        { id: "e2", name: "Vieiras Selladas y Trufa Negra", desc: "Vieiras gigantes del Atlántico selladas en mantequilla noisette, crema fina de alcachofas de Jerusalén y láminas de trufa negra de invierno.", wine: "Sauvignon Blanc", cost: 42 },
        { id: "e3", name: "Carpaccio de Remolacha y Cabra", desc: "Láminas finas de remolacha ahumada al sarmiento, espuma de queso de cabra artesanal, miel silvestre de lavanda y brotes de rábano.", wine: "Pinot Noir Rosé", cost: 28 }
      ],
      fondos: [
        { id: "f1", name: "Corvina a la Parrilla y Mariscos", desc: "Filete alto de corvina de profundidad grillada, acompañado de un arroz meloso de mariscos y azafrán con emulsión cítrica de ají amarillo.", wine: "Albariño Rías Baixas", cost: 58 },
        { id: "f2", name: "Solomillo de Res al Oporto", desc: "Solomillo de ternera en cocción lenta de 24h, reducción densa de Oporto, higos caramelizados al tomero y puré aterciopelado de chirivías.", wine: "Cabernet Sauvignon", cost: 65 },
        { id: "f3", name: "Risotto de Hongos y Castañas", desc: "Arroz Carnaroli mantecado con boletus edulis y castañas confitadas, terminado con finas lascas de queso Parmigiano Reggiano de 24 meses.", wine: "Pinot Noir Tinto", cost: 48 }
      ],
      postres: [
        { id: "p1", name: "Texturas de Chocolate Oscuro", desc: "Crumble de cacao amargo, mousse ligera al 72%, ganache sedosa con sal de Cahuil y aire de frambuesas silvestres.", wine: "Porto Tawny", cost: 22 },
        { id: "p2", name: "Peras al Azafrán y Vainilla", desc: "Peras cocidas a baja temperatura en almíbar de azafrán real y vainas de vainilla Bourbon, helado artesanal de flor de leche.", wine: "Sauternes Tardío", cost: 20 },
        { id: "p3", name: "Pavlova de Azahar y Cassis", desc: "Nido de merengue crujiente, frutos del bosque macerados en licor de cassis y crema batida de mascarpone perfumada al azahar.", wine: "Moscato d'Asti", cost: 24 }
      ]
    };

    this.selections = {
      entradas: this.dishes.entradas[0],
      fondos: this.dishes.fondos[0],
      postres: this.dishes.postres[0]
    };
  }

  connectedCallback() {
    this.render();
    this.setupListeners();
    this.updatePreview(true);
  }

  render() {
    this.innerHTML = `
      <div class="planner-selection">
        <div class="category-tabs">
          <button type="button" class="tab-btn active" data-cat="entradas">Entradas</button>
          <button type="button" class="tab-btn" data-cat="fondos">Principales</button>
          <button type="button" class="tab-btn" data-cat="postres">Postres</button>
        </div>

        <div class="dishes-list" id="dishes-container">
          <!-- Render list of dishes -->
        </div>
      </div>

      <div class="planner-preview-card">
        <h4 class="preview-title">Tu Minuta Diseñada</h4>
        <div class="preview-courses">
          <div class="course-item">
            <div class="course-label">Primer Tiempo</div>
            <div class="course-value" id="preview-entradaname">Selecciona un plato</div>
          </div>
          <div class="course-item">
            <div class="course-label">Segundo Tiempo</div>
            <div class="course-value" id="preview-fondoname">Selecciona un plato</div>
          </div>
          <div class="course-item">
            <div class="course-label">Tercer Tiempo</div>
            <div class="course-value" id="preview-postrename">Selecciona un plato</div>
          </div>
        </div>

        <div class="preview-summary">
          <div class="course-label" style="margin-bottom:0.15rem;">Coste Cubierto Estimado</div>
          <div class="summary-cost" id="preview-cost">$0 USD</div>
          <div class="wine-pairing" id="preview-pairing">Maridaje sugerido</div>
        </div>
      </div>
    `;

    this.renderDishesList();
  }

  renderDishesList() {
    const container = this.querySelector("#dishes-container");
    container.innerHTML = "";

    const activeList = this.dishes[this.activeCategory];
    const selectedDish = this.selections[this.activeCategory];

    activeList.forEach((dish) => {
      const isSelected = selectedDish.id === dish.id;
      const card = document.createElement("div");
      card.className = `dish-option ${isSelected ? "selected" : ""}`;
      card.dataset.id = dish.id;
      card.innerHTML = `
        <strong class="dish-name">${dish.name}</strong>
        <p class="dish-desc">${dish.desc}</p>
      `;

      card.addEventListener("click", () => {
        this.selections[this.activeCategory] = dish;
        this.querySelectorAll(".dish-option").forEach((opt) => opt.classList.remove("selected"));
        card.classList.add("selected");
        this.updatePreview(false);
      });

      container.appendChild(card);
    });

    gsap.fromTo(container.children, 
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }
    );
  }

  setupListeners() {
    const tabs = this.querySelectorAll(".tab-btn");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        this.activeCategory = tab.dataset.cat;
        this.renderDishesList();
      });
    });
  }

  updatePreview(isInitial = false) {
    const entryName = this.querySelector("#preview-entradaname");
    const fondName = this.querySelector("#preview-fondoname");
    const postName = this.querySelector("#preview-postrename");
    const costText = this.querySelector("#preview-cost");
    const pairingText = this.querySelector("#preview-pairing");

    const newEntry = this.selections.entradas.name;
    const newFond = this.selections.fondos.name;
    const newPost = this.selections.postres.name;
    
    // Sum of raw dish costs + $45 flat premium overhead (sommelier selection, service, linens)
    const basePerPerson = 45;
    const totalCost = this.selections.entradas.cost + this.selections.fondos.cost + this.selections.postres.cost + basePerPerson;

    // Wine pairing summary
    const wineFlight = `Vuelo Maridaje: ${this.selections.entradas.wine} &bull; ${this.selections.fondos.wine} &bull; ${this.selections.postres.wine}`;

    if (isInitial) {
      entryName.textContent = newEntry;
      fondName.textContent = newFond;
      postName.textContent = newPost;
      costText.textContent = `$${totalCost} USD`;
      pairingText.innerHTML = wineFlight;
    } else {
      const elements = [entryName, fondName, postName, costText, pairingText];
      
      gsap.to(elements, {
        opacity: 0,
        y: -4,
        duration: 0.2,
        stagger: 0.02,
        onComplete: () => {
          entryName.textContent = newEntry;
          fondName.textContent = newFond;
          postName.textContent = newPost;
          costText.textContent = `$${totalCost} USD`;
          pairingText.innerHTML = wineFlight;

          gsap.to(elements, {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.02,
            ease: "power2.out"
          });
        }
      });
    }
  }
}

customElements.define("tasting-menu-planner", TastingMenuPlanner);
