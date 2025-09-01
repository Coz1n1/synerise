let price = document.getElementsByClassName("price")[0].innerHTML;
let img = document.getElementsByClassName("gallery__image")[0].src;
let url = window.location.href;
let base = document.getElementsByClassName("base")[0].innerHTML;
let convertedPrice = Number(price.slice(1));
let amountIcon;
let opened = false;

let product = {
  name: base.trim(),
  price: convertedPrice,
  image: img,
  url: url,
};

const loadTotalQty = () => {
  const cart = loadCart();
  return cart.items.reduce((sum, it) => sum + (it.quantity || 0), 0);
};

const handleAmountRefresh = () => {
  if (amountIcon) amountIcon.textContent = loadTotalQty();
};

const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || { items: [] };
  } catch {
    return { items: [] };
  }
};

const saveCart = (myCart) => {
  localStorage.setItem("cart", JSON.stringify(myCart));
};

const addToCart = (url) => {
  const cart = loadCart();
  const productKey = url;

  const exist = cart.items.find((item) => item.url === productKey);

  if (!exist) {
    cart.items.push({ ...product, quantity: 1 });
  } else {
    exist.quantity++;
  }
  saveCart(cart);
  handleAmountRefresh();
};

const removeFromCart = (url) => {
  const cart = loadCart();
  const productKey = url;

  const item = cart.items.find((item) => item.url === productKey);
  item.quantity--;

  if (item.quantity === 0) {
    cart.items = cart.items.filter((item) => item.url !== productKey);
  }

  saveCart(cart);
  handleAmountRefresh();
};

const deleteFromCart = (url) => {
  const cart = loadCart();

  const productKey = url;

  cart.items = cart.items.filter((item) => item.url !== productKey);
  saveCart(cart);
  handleAmountRefresh();
};

addToCart(product.url);

document.getElementById("cart_btn")?.remove();
document.getElementById("cart_badge")?.remove();
document.getElementById("cart_panel")?.remove();

let cartContainer = document.createElement("div");
cartContainer.className = "cart-container";
cartContainer.id = "cart_btn";

cartContainer.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <circle cx="7" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
      <path d="M3 3h2l3.6 7.59-1.35 2.45C7.16 13.37 7 13.75 7 14a2 2 0 0 0 2 2h12v-2H9.42a.01.01 0 0 1-.01-.01l.03-.12L10 13h7a2 2 0 0 0 1.92-1.43l1.58-6.32A1 1 0 0 0 18.58 4H6.21l-.94-2H3z"/>
    </svg>
`;

Object.assign(cartContainer.style, {
  position: "fixed",
  bottom: "100px",
  right: "25px",
  backgroundColor: "rgb(246, 246, 246)",
  border: "1px solid black",
  width: "50px",
  height: "50px",
  zIndex: "9999",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "5px",
  boxShadow: "0 6px 16px rgba(0,0,0,.15)",
  transition: "all 0.15s ease",
});

cartContainer.addEventListener("mouseenter", () => {
  cartContainer.style.backgroundColor = "#333";
  cartContainer.style.color = "white";
});

cartContainer.addEventListener("mouseleave", () => {
  cartContainer.style.backgroundColor = "rgb(246, 246, 246)";
  cartContainer.style.color = "#333";
});

amountIcon = document.createElement("span");
amountIcon.id = "cart_badge";

cartContainer.addEventListener("click", () => {
  opened = !opened;
  cartWrapper.style.display = opened ? "block" : "none";
  if (opened) renderCart();
});

Object.assign(amountIcon.style, {
  position: "fixed",
  height: "20px",
  width: "20px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  color: "white",
  backgroundColor: "#e02424",
  bottom: "140px",
  right: "15px",
  zIndex: "10000",
  border: "none",
  borderRadius: "50%",
});

amountIcon.textContent = loadTotalQty();

let cartWrapper = document.createElement("div");
cartWrapper.className = "cart-wrapper";
cartWrapper.id = "cart_panel";

cartWrapper.style.display = "none";

Object.assign(cartWrapper.style, {
  position: "fixed",
  right: "25px",
  bottom: "185px",
  maxWidth: "500px",
  padding: "25px 15px",
  backgroundColor: "white",
  border: "1px solid black",
  zIndex: "9999",
  boxShadow: "0 6px 16px rgba(0,0,0,.15)",
  borderRadius: "5px",
});

document.body.appendChild(cartContainer);
document.body.appendChild(amountIcon);
document.body.appendChild(cartWrapper);

const renderCart = () => {
  const cart = loadCart();

  if (cart.items.length === 0) {
    cartWrapper.innerHTML = `
      <div style="width:100%;display:flex;justify-content:center;font-weight:bold;font-size:18px;">Your cart</div>
      <div style="width:100%;display:flex;justify-content:center;font-weight:semibold;font-size:14px;">Your cart is empty</div>
    `;
    return;
  }

  const items = cart.items.map((item) => {
    const totalForItem = item.price * item.quantity;

    return `
      <div style="width:100%;display:flex;">
        <img src="${
          item.image
        }" style="width: 120px;height: 120px;object-fit: cover;" />
        <div style="display: flex;flex-direction: column;width: 100%;justify-content: center;gap: 8px;">
          <div>
            <span style="font-weight: bold; font-size: 14px;">${
              item.name
            }</span>
          </div>
          <div>
            <button data-act="dec" data-url="${item.url}">-</button>
            <span style="width:40px;height:38px;display:inline-flex;justify-content:center;align-items:center;border:1px solid #000;background:#f4f4f4;">${
              item.quantity
            }</span>
            <button data-act="inc" data-url="${item.url}">+</button>
            <button data-act="del" data-url="${item.url}">Remove</button>
          </div>
          <div style="width: 100%;display: flex;justify-content: space-between;">
            <div style="font-weight: bold; font-size: 14px;">Unit: $${Number(
              item.price
            ).toFixed(2)}</div>
            <div style="font-weight: bold; font-size: 14px;">Total: $${totalForItem.toFixed(
              2
            )}</div>
          </div>
        </div>
      </div>
    `;
  });

  const totalValue = cart.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  cartWrapper.innerHTML = `
    <div style="width: 100%;display: flex;justify-content: center;font-weight: bold;font-size: 18px;position: relative">Your cart</div>
    <button data-act="close" aria-label="Close cart" style="position: absolute;top: 10px;right: 10px;cursor: pointer;border: none;padding: 0;display: flex;align-items: center;">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
    </button>
    <div>${items.join("")}</div>
    <div style="font-weight: bold; font-size: 14px;width: 100%;text-align: center;border-top: 1px dashed #ddd;padding-top: 10px;">Total: $${totalValue.toFixed(
      2
    )}</div>
  `;
};

cartWrapper.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const action = btn.dataset.act;
  const url = btn.dataset.url;

  if (action === "inc") {
    addToCart(url);
  } else if (action === "dec") {
    removeFromCart(url);
  } else if (action === "del") {
    deleteFromCart(url);
  } else if (action === "close") {
    opened = false;
    cartWrapper.style.display = "none";
    return;
  }
  renderCart();
  handleAmountRefresh();
});
