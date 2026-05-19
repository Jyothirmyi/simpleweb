const PRODUCTS = [
 {id:1,name:"Scalpel",price: 29,cat:"Surgical",img:"https://rukminim2.flixcart.com/image/480/640/ks4yz680/surgical-scalpel/h/v/q/1-set-of-10pcs-23-no-carbon-steel-scalpel-surgical-blades-4-no-b-original-imag5rkqcu2azh2b.jpeg?q=90"},
 {id:2,name:"Surgical Mask",price: 150,cat:"Protective",img:"https://rukminim2.flixcart.com/image/480/640/xif0q/hospital-scrub/h/s/9/l-hospital-cotton-mask-pack-of-10-cloth-mask-for-doctors-zygoma-original-imah8mstmrhmp86v.jpeg?q=90"},
 {id:3,name:"Gloves",price: 180,cat:"Protective",img:"https://m.media-amazon.com/images/I/61jA6sqIF-L.jpg"},
 {id:4,name:"Stethoscope",price:500,cat:"Equipment",img:"https://mediworld.co.uk/cdn/shop/articles/46bd8c831481e7edfc442f8397692eb9.jpg?v=1688484030&width=1000"},
 {id:5,name:"Wheelchair",price:2500,cat:"Equipment",img:"https://easycareglobal.com/cdn/shop/files/foldable-wheelchair-for-elderly-and-patients-with-safety-belt-and-footrests_910x910.jpg?v=1745830058"},
 {id:6,name:"Thermometer",price:150,cat:"Equipment",img:"https://microsidd.com/cdn/shop/files/thermometerpeerless.jpg?v=1686760182&width=823"},
 {id:7,name:"First Aid Kit",price:300,cat:"Kit",img:"https://insights.ibx.com/wp-content/uploads/2019/06/first-aid-kit-screenshot.png"},
 {id:8,name:"Sanitizer",price:50,cat:"Protective",img:"https://mathruhospitals.in/wp-content/uploads/2019/01/medical_shop_12.jpg"},
 {id:9,name:"Bandage Roll",price:30,cat:"Supplies",img:"https://m.media-amazon.com/images/I/61LM6X02VvL._AC_UF1000,1000_QL80_.jpg"},
 {id:10,name:"BP Monitor",price:200,cat:"Equipment",img:"https://m.media-amazon.com/images/I/71JWZrqZ-0L.jpg"},
 {id:11,name:"Syringe Pack",price:200,cat:"Supplies",img:"https://rukminim2.flixcart.com/image/480/640/xif0q/medical-needle/k/c/j/25-dispovan-5-ml-syringe-with-medical-needle-pack-of-50-25-pcs-original-imaghh5cgk4ybpdj.jpeg?q=90"},
 {id:12,name:"IV Drip Set",price:150,cat:"Surgical",img:"https://5.imimg.com/data5/SELLER/Default/2023/2/PY/UG/EW/27883430/iv-infusion-set.JPG"},
 {id:13,name:"Digital Weighing Scale",price:400,cat:"Equipment",img:"https://vlebazaar.in/image/cache/catalog/Boldfit-Weight-Machine-for-Body-Weight-Machine-Digital-Bathroom-Scale-fo/Boldfit-Weight-Machine-for-Body-Weight-Machine-Digital-Bathroom-Scale-for-Human--48-1500x1500.jpg"},
 {id:14,name:"Nebulizer",price:200,cat:"Equipment",img:"https://www.news-medical.net/image-handler/picture/2020/7/shutterstock_621845186.jpg"},
 {id:15,name:"Medical Cotton",price:40,cat:"Supplies",img:"https://m.media-amazon.com/images/I/51chVDY0edL._AC_UF1000,1000_QL80_.jpg"},
 {id:16,name:"Face Shield",price:250,cat:"Protective",img:"https://ph-live-01.slatic.net/p/8328cfc621abf15d33168786e1922717.jpg"},
 {id:17,name:"Hot Water Bag",price:200,cat:"Kit",img:"https://5.imimg.com/data5/ECOM/Default/2024/2/387461198/MM/JJ/GG/94639386/hot-water-bag-with-cute-animal-design-soft-fleece-cover-for-pain-relief-1000ml-330.jpg"},
 {id:18,name:"Oxygen Mask",price:500,cat:"Equipment",img:"https://5.imimg.com/data5/SELLER/Default/2024/12/476301437/HG/AQ/UO/236195276/adults-oxygen-mask.jpg"},
 {id:19,name:"Antiseptic Liquid",price:60,cat:"Medication",img:"https://m.media-amazon.com/images/I/51fFgtFBshL.jpg"},
 {id:20,name:"Pulse Oximeter",price:250,cat:"Equipment",img:"https://premmedical.in/wp-content/uploads/2020/09/Microtek-Fingertip-Pulse-Oximeter-Black.jpg"}
];

let cart = {};

const productEl = document.getElementById("products");
const search = document.getElementById("search");
const category = document.getElementById("category");
const sort = document.getElementById("sort");

function renderProducts(){
 let list = [...PRODUCTS];

 let q = search.value.toLowerCase();
 list = list.filter(p => p.name.toLowerCase().includes(q));

 if(category.value !== "all"){
   list = list.filter(p => p.cat === category.value);
 }

 if(sort.value === "price-asc"){
   list.sort((a,b)=>a.price-b.price);
 }
 if(sort.value === "price-desc"){
   list.sort((a,b)=>b.price-a.price);
 }
 if(sort.value === "name"){
   list.sort((a,b)=>a.name.localeCompare(b.name));
 }

 productEl.innerHTML = list.map(p=>`
  <div class="card">

    <div class="clickable" onclick="showDetails(${p.id})">
      <img src="${p.img}">
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
    </div>

    <div class="btn-group">
      <button class="btn" onclick="addToCart(${p.id})">
        Add to Cart
      </button>

      <button class="buy-btn" onclick="buyNow(${p.id})">
        Buy Now
      </button>
    </div>

  </div>
`).join("");
}

function addToCart(id){
 cart[id] = (cart[id] || 0) + 1;
 updateCart();
 showToast("✅ Item added to cart"); 
}

function updateCart(){
 document.getElementById("count").innerText =
  Object.values(cart).reduce((a,b)=>a+b,0);

 let items = Object.keys(cart).map(id=>{
   let p = PRODUCTS.find(x=>x.id==id);

   return `
<div class="cart-card">
  <img src="${p.img}" class="cart-img">

  <div class="cart-info">
    <h4>${p.name}</h4>
    <p>₹${p.price}</p>

    <div class="cart-controls">
      <button onclick="decreaseQty(${id})">−</button>
      <span>${cart[id]}</span>
      <button onclick="increaseQty(${id})">+</button>
    </div>
  </div>

  <div class="cart-right">
    <p class="cart-total">₹${p.price * cart[id]}</p>
    <button class="remove-btn" onclick="removeItem(${id})">❌</button>
  </div>
</div>
`;
 });

 document.getElementById("cartItems").innerHTML = items.join("");

 let total = Object.keys(cart).reduce((sum,id)=>{
   let p = PRODUCTS.find(x=>x.id==id);
   return sum + p.price * cart[id];
 },0);

 document.getElementById("total").innerText = total;
}
function toggleCart(){
 const cartBox = document.getElementById("cart");
 const overlay = document.getElementById("overlay");

 cartBox.classList.toggle("active");
 overlay.classList.toggle("active");
}
document.getElementById("overlay").addEventListener("click", () => {
 document.getElementById("cart").classList.remove("active");
 document.getElementById("overlay").classList.remove("active");
});

function checkout(){
 alert("Order placed successfully 🎉");
 cart = {};
 updateCart();
}

function init(){
 let cats = ["all",...new Set(PRODUCTS.map(p=>p.cat))];
 category.innerHTML = cats.map(c=>`<option>${c}</option>`).join("");

 renderProducts();

 search.addEventListener("input",renderProducts);
 category.addEventListener("change",renderProducts);
 sort.addEventListener("change",renderProducts);
}

function increaseQty(id){
 cart[id]++;
 updateCart();
}

function decreaseQty(id){
 if(cart[id] > 1){
   cart[id]--;
 } else {
   delete cart[id];
 }
 updateCart();
}

function removeItem(id){
 delete cart[id];
 updateCart();
}

function buyNow(id){
 const product = PRODUCTS.find(p => p.id === id);

 alert(`🛍️ Buying Now: ${product.name}\nPrice: ₹${product.price}`);
}
function showDetails(id){
  const product = PRODUCTS.find(p => p.id === id);

  if(!product){
    console.error("Product not found");
    return;
  }

  document.getElementById("modalContent").innerHTML = `
    <span class="close" onclick="closeModal()">✖</span>

    <div class="modal-box">
      <img src="${product.img}" alt="${product.name}" class="modal-img">

      <div class="modal-info">
        <h2>${product.name}</h2>
        <p class="category">${product.cat}</p>
        <h3 class="price">₹${product.price}</h3>

        <div class="btn-group">
          <button onclick="addToCart(${product.id})" class="btn">
            🛒 Add to Cart
          </button>

          <button onclick="buyNow(${product.id})" class="buy-btn">
            ⚡ Buy Now
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("productModal").classList.add("active");
}

function closeModal(){
 document.getElementById("productModal").classList.remove("active");
}
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.classList.add("show");

  setTimeout(()=>{
    toast.classList.remove("show");
  },2000);
}
init();
