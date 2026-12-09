"use strict";

// รายการรถ VENOM AUTO ทั้ง 16 รุ่น
const cars = [
  {brand:"Nissan",name:"GT-R R34",note:"สีน้ำเงิน",description:"รถสปอร์ตญี่ปุ่นระดับตำนาน",image:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"},
  {brand:"Toyota",name:"Supra MK4",note:"A80",description:"ตำนานรถสปอร์ตจากญี่ปุ่น",image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"},
  {brand:"Lamborghini",name:"Aventador SVJ",note:"",description:"ซูเปอร์คาร์เครื่องยนต์ V12",image:"https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=80"},
  {brand:"Ferrari",name:"F8 Tributo",note:"",description:"ซูเปอร์คาร์เครื่องยนต์ V8",image:"https://images.unsplash.com/photo-1592198084033-aede902d1e96?auto=format&fit=crop&w=900&q=80"},
  {brand:"Porsche",name:"911 Turbo S",note:"",description:"รถสปอร์ตสมรรถนะสูง",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"},
  {brand:"Mazda",name:"RX-7",note:"",description:"รถสปอร์ตเครื่องยนต์โรตารี่",image:"https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=80"},
  {brand:"Toyota",name:"Supra MK5",note:"A90",description:"Supra เจเนอเรชันใหม่",image:"https://images.unsplash.com/photo-1614200187524-dc4b89223b1d?auto=format&fit=crop&w=900&q=80"},
  {brand:"Nissan",name:"GT-R R35",note:"",description:"Godzilla แห่งวงการรถสปอร์ต",image:"https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80"},
  {brand:"McLaren",name:"720S",note:"",description:"ซูเปอร์คาร์ดีไซน์ล้ำสมัย",image:"https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=900&q=80"},
  {brand:"Porsche",name:"911 GT3 RS",note:"",description:"รถสปอร์ตสายสนาม",image:"https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=900&q=80"},
  {brand:"Ferrari",name:"SF90 Stradale",note:"",description:"ซูเปอร์คาร์ระบบไฮบริด",image:"https://images.unsplash.com/photo-1597687210367-a4916e9d6f6b?auto=format&fit=crop&w=900&q=80"},
  {brand:"Bugatti",name:"Chiron",note:"",description:"ไฮเปอร์คาร์ระดับโลก",image:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80"},
  {brand:"BMW",name:"i8",note:"",description:"รถสปอร์ตปลั๊กอินไฮบริด",image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80"},
  {brand:"Audi",name:"R8",note:"",description:"ซูเปอร์คาร์เครื่องยนต์วางกลาง",image:"https://images.unsplash.com/photo-1603584173870-7f23f8e4b4c7?auto=format&fit=crop&w=900&q=80"},
  {brand:"McLaren",name:"Artura",note:"",description:"ซูเปอร์คาร์ไฮบริดรุ่นใหม่",image:"https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&q=80"},
  {brand:"Chevrolet",name:"Corvette Z06",note:"",description:"รถสปอร์ตอเมริกันสมรรถนะสูง",image:"https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?auto=format&fit=crop&w=900&q=80"}
];

const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const sortFilter = document.getElementById("sortFilter");
const carGrid = document.getElementById("carGrid");
const emptyState = document.getElementById("emptyState");
const customerCar = document.getElementById("customerCar");

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

// สร้างตัวกรองแบรนด์
function setupFilters() {
  const brands = [...new Set(cars.map(car => car.brand))].sort();

  brands.forEach(brand => {
    brandFilter.add(new Option(brand, brand));
  });

  cars.forEach(car => {
    customerCar.add(new Option(
      `${car.brand} ${car.name}`,
      `${car.brand} ${car.name}`
    ));
  });
}

// สร้างการ์ดรถ
function renderCar(car) {
  const title = `${car.brand} ${car.name}`;

  return `
    <article class="car-card">
      <img
        src="${escapeHTML(car.image)}"
        alt="${escapeHTML(title)}"
        loading="lazy"
        onerror="this.style.display='none'">

      <div class="car-info">
        <span class="car-brand">${escapeHTML(car.brand.toUpperCase())}</span>

        <h3>${escapeHTML(car.name)}
          ${car.note ? `(${escapeHTML(car.note)})` : ""}
        </h3>

        <p>${escapeHTML(car.description)}</p>

        <div class="card-actions">
          <button class="small-button" data-inquire="${escapeHTML(title)}">
            สอบถามรถ
          </button>
        </div>
      </div>
    </article>
  `;
}

// ค้นหา กรอง และเรียงรถ
function updateCars() {
  const keyword = searchInput.value.trim().toLowerCase();
  const brand = brandFilter.value;

  let result = cars.filter(car => {
    const fullName = `${car.brand} ${car.name} ${car.note}`.toLowerCase();

    return fullName.includes(keyword) &&
      (!brand || car.brand === brand);
  });

  if (sortFilter.value === "az") {
    result.sort((a,b) => a.name.localeCompare(b.name));
  }

  if (sortFilter.value === "za") {
    result.sort((a,b) => b.name.localeCompare(a.name));
  }

  carGrid.innerHTML = result.map(renderCar).join("");

  emptyState.hidden = result.length !== 0;
}

searchInput.addEventListener("input", updateCars);
brandFilter.addEventListener("change", updateCars);
sortFilter.addEventListener("change", updateCars);

// เลือกรถเพื่อสอบถาม
carGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-inquire]");

  if (!button) return;

  customerCar.value = button.dataset.inquire;
  document.getElementById("contact")
    .scrollIntoView({behavior:"smooth"});

  document.getElementById("customerName")
    .focus({preventScroll:true});
});

// เมนูมือถือ
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
  });
});

// ปีปัจจุบัน
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// สร้างข้อความสอบถาม
document.getElementById("contactForm")
  .addEventListener("submit", async event => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const car = customerCar.value || "ยังไม่ได้เลือกรุ่น";
    const message = document.getElementById("customerMessage").value.trim();

    const text = [
      "สอบถามข้อมูล VENOM AUTO",
      `ชื่อ: ${name}`,
      `โทรศัพท์: ${phone}`,
      `รถที่สนใจ: ${car}`,
      `ข้อความ: ${message || "-"}`
    ].join("\n");

    document.getElementById("generatedMessage").value = text;
    document.getElementById("formOutput").hidden = false;
    document.getElementById("formMessage").textContent =
      "สร้างข้อความเรียบร้อยแล้ว สามารถคัดลอกไปส่งต่อได้";

    try {
      await navigator.clipboard.writeText(text);
      showToast("คัดลอกข้อความเรียบร้อยแล้ว");
    } catch {
      showToast("กดปุ่มคัดลอกข้อความได้เลย");
    }
  });

// ปุ่มคัดลอกข้อความ
document.getElementById("copyMessage").addEventListener("click", async () => {
  const text = document.getElementById("generatedMessage").value;

  try {
    await navigator.clipboard.writeText(text);
    showToast("คัดลอกเรียบร้อย");
  } catch {
    document.getElementById("generatedMessage").select();
    showToast("กด Ctrl+C เพื่อคัดลอก");
  }
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

setupFilters();
updateCars();
