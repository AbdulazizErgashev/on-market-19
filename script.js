const defaultProducts = [
  {
    id: 1,
    title: "Classic White T-Shirt",
    description: "Comfortable cotton T-shirt for everyday wear.",
    category: "clothing",
    img: "./img/img1.webp",
    price: 25,
    stock: 150,
    discount: 10, // %
  },
  {
    id: 2,
    title: "Wireless Headphones",
    description: "Noise-cancelling headphones with high-quality sound.",
    category: "electronics",
    img: "./img/img2.png",
    price: 120,
    stock: 80,
    discount: 15,
  },
  {
    id: 3,
    title: "Running Shoes",
    description: "Lightweight running shoes for all terrains.",
    category: "shoes",
    img: "./img/img3.webp",
    price: 85,
    stock: 60,
    discount: 5,
  },
  {
    id: 4,
    title: "Smartwatch Pro",
    description: "Stay connected with this sleek and modern smartwatch.",
    category: "electronics",
    img: "./img/img4.png",
    price: 199,
    stock: 45,
    discount: 20,
  },
  {
    id: 5,
    title: "Leather Wallet",
    description: "Premium leather wallet with multiple compartments.",
    category: "accessories",
    img: "./img/img5.jpg",
    price: 45,
    stock: 120,
    discount: 8,
  },
  {
    id: 6,
    title: "Backpack Explorer",
    description: "Durable backpack perfect for travel and daily use.",
    category: "bags",
    img: "./img/img6.jpg",
    price: 65,
    stock: 90,
    discount: 12,
  },
  {
    id: 7,
    title: "Sunglasses UV Protect",
    description: "Stylish sunglasses with 100% UV protection.",
    category: "accessories",
    img: "./img/img7.webp",
    price: 55,
    stock: 70,
    discount: 7,
  },
  {
    id: 8,
    title: "Gaming Mouse",
    description: "High precision gaming mouse with customizable buttons.",
    category: "electronics",
    img: "./img/img8.webp",
    price: 49,
    stock: 110,
    discount: 10,
  },
  {
    id: 9,
    title: "Portable Charger",
    description: "Charge your devices anywhere with this compact power bank.",
    category: "electronics",
    img: "./img/img9.webp",
    price: 35,
    stock: 130,
    discount: 6,
  },
  {
    id: 10,
    title: "Stainless Steel Water Bottle",
    description: "Keep your drinks hot or cold for hours.",
    category: "accessories",
    img: "./img/img10.webp",
    price: 29,
    stock: 140,
    discount: 5,
  },
  {
    id: 11,
    title: "Spiral Notebook",
    description:
      "Durable spiral-bound notebook with lined pages for everyday notes.",
    category: "stationery",
    img: "./img/img11.jpg",
    price: 12,
    stock: 200,
    discount: 3,
  },
];

const productsList =
  JSON.parse(localStorage.getItem("productsList")) || defaultProducts;

// Elementlarni tanlab olish
const adminBtn = document.querySelector(".admin-btn");
const clientBtn = document.querySelector(".client-btn");
const adminSection = document.querySelector(".admin-container").parentElement;
const clientSectionNavbar = document.querySelector(".navbar");
const clientSectionOverlay = document.querySelector(".overlay");
const clientSectionProducts = document.querySelector(".products-section");

const toggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
const overlay = document.querySelector("#overlay");
const products = document.querySelector("#products");
const form = document.querySelector(".form");

// Boshlang'ich holatda faqat Admin panelini ko'rsatamiz
clientSectionNavbar.style.display = "none";
clientSectionOverlay.style.display = "none";
clientSectionProducts.style.display = "none";

// Admin tugmasi bosilganda
adminBtn.addEventListener("click", () => {
  adminSection.style.display = "block";
  clientSectionNavbar.style.display = "none";
  clientSectionOverlay.style.display = "none";
  clientSectionProducts.style.display = "none";
});

// Client tugmasi bosilganda
clientBtn.addEventListener("click", () => {
  adminSection.style.display = "none";
  clientSectionNavbar.style.display = "block";
  clientSectionOverlay.style.display = "block";
  clientSectionProducts.style.display = "block";
  renderProducts();
});

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  navLinks.classList.remove("active");
  overlay.classList.remove("active");
});

function renderProducts() {
  products.innerHTML = "";
  productsList.forEach((mahsulot) => {
    products.innerHTML += `
    <div class="product-card">
      <div class="product-top">
        <div>
          <span class="category-badge">${mahsulot.category}</span>
          <span class="category-badge">${mahsulot.stock}</span>
        </div>
        <button class="like-btn">
          <i class="fa-regular fa-heart"></i>
        </button>
      </div>
        <img
          src="${mahsulot.img}"
          alt="${mahsulot.title}"
        />
      <div class="product-info">
        <h2>${mahsulot.title}</h2>
        <p>${mahsulot.description}</p>
        <div class="product-bottom">
          <div>
            <span class="price">$${mahsulot.price}</span>
            <span class="price">%${mahsulot.discount}</span>
          </div>
          <button class="cart-btn">
            <i class="fa-solid fa-bag-shopping"></i>
          </button>
        </div>
      </div>
    </div>
`;
  });
}

// Formdan yangi mahsulot qo‘shish
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const file = form.image.files[0];
  const base64Image = await toBase64(file); // Rasmni Base64 formatga aylantirish

  const newProduct = {
    id: productsList.length ? productsList[productsList.length - 1].id + 1 : 1,
    title: form.title.value,
    description: form.description.value,
    category: form.category.value,
    stock: +form.stock.value,
    price: +form.price.value,
    discount: +form.discount.value,
    img: base64Image, // Blob emas, Base64 saqlanadi
  };

  productsList.push(newProduct);
  localStorage.setItem("productsList", JSON.stringify(productsList));
  form.reset();
  alert("Added a new product");
  renderProducts();
});

// Faylni Base64 formatga aylantirish funksiyasi
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

renderProducts();
