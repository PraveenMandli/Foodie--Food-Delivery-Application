let cart = [];

const cartList = document.querySelector('.cart-list');
const cartValue = document.querySelector('.cart-value');
const cartTotal = document.querySelector('.cart-total');

// Add to cart
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const card = btn.closest('.order-card');
    const name = card.querySelector('h4').innerText;
    const price = parseFloat(card.querySelector('.price').innerText.replace('$', ''));

    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    updateCart();
  });
});

// Update cart UI
function updateCart() {
  cartList.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const row = document.createElement('div');
    row.classList.add('cart-row');
    row.innerHTML = `
      <div class="cart-item">
        <div class="item-header">
          <span class="item-name">${item.name}</span>
          <div class="qty-controls">
            <button class="decrease" data-index="${index}">-</button>
            <span class="qty">${item.qty}</span>
            <button class="increase" data-index="${index}">+</button>
          </div>
        </div>
        <div class="item-total">$${(item.price * item.qty).toFixed(2)}</div>
      </div>
    `;
    cartList.appendChild(row);
  });

  // Update totals
  cartValue.innerText = cart.reduce((acc, item) => acc + item.qty, 0);
  cartTotal.innerText = `$${total.toFixed(2)}`;

  // Event listeners
  document.querySelectorAll('.increase').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      cart[index].qty++;
      updateCart();
    });
  });

  document.querySelectorAll('.decrease').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      cart[index].qty--;
      if (cart[index].qty <= 0) cart.splice(index, 1);
      updateCart();
    });
  });
}

// Cart toggle
const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
cartIcon.addEventListener('click', () => {
  cartTab.classList.toggle('active');
});

// Close button
const closeBtn = document.querySelector('.close-btn');
closeBtn.addEventListener('click', () => {
  cartTab.classList.remove('active');
});
// Checkout button
const checkoutBtn = document.querySelector('.checkout-btn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', (e) => {
    e.preventDefault(); // stop the default # link jump

    // Clear cart after checkout
    cart = [];
    updateCart();

    // Redirect to home page
    window.location.href = "index.html";
  });
}


const reviews = [
  {
    name: "Guy Hawkins",
    img: "delivery-boy-with-phone.png",
    photo: "profile1.png",
    text: "Foodie is the best. Besides the many delicious meals, the service is also very good, especially very fast delivery. I highly recommend Foodie to you.Amazing service! The pizza arrived hot and fresh. I will definitely order again.",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    name: "John Doe",
    img: "delivery-boy-with-phone.png",
    photo: "profile3.png",
    text: "Quick delivery and tasty food! Loved the experience.I love the variety of dishes here.Everything tastes homemade,and prices are very reasonable",
    stars: "⭐⭐⭐⭐⭐"
  },
  {
    name: "David Miller",
    img: "delivery-boy-with-phone.png",
    photo: "profile4.png",
    text: "I love the variety on the menu. It feels like I can try something new every day without leaving home.Never disappointed with Foodie!Fast delivery, great offers,and delicious meals always",
    stars: "⭐⭐⭐⭐"
  },
  {
    name: "Sophia Lee",
    img: "delivery-boy-with-phone.png",
    photo: "profile5.png",
    text: "Affordable prices, generous portions, and great taste! Foodie makes ordering so easy!Delivery was super quick,and the food came fresh & hot",
    stars: "⭐⭐⭐⭐⭐"
  }
];

let current = 0;

// Function to show review
function showReview(index) {
  document.getElementById("reviewer-name").innerText = reviews[index].name;
  document.getElementById("review-text").innerText = reviews[index].text;
  document.getElementById("review-stars").innerText = reviews[index].stars;
  document.getElementById("review-image").src = reviews[index].img;
  document.getElementById("reviewer-photo").src = reviews[index].photo;
}

// Next review
function nextReview() {
  current = (current + 1) % reviews.length;
  showReview(current);
}

// Previous review
function prevReview() {
  current = (current - 1 + reviews.length) % reviews.length;
  showReview(current);
}

// Show the first review on load
showReview(current);

// Highlight mockup image (if exists)
const mockupImg = document.querySelector('.mockup-img');
if (mockupImg) {
  mockupImg.addEventListener('click', () => {
    mockupImg.classList.add('highlight');
    setTimeout(() => mockupImg.classList.remove('highlight'), 600);
  });
}

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAHtl5c-7bLpYPc19yu8WRE_AMn3zvwVRw",
  authDomain: "swiggy-login-page.firebaseapp.com",
  projectId: "swiggy-login-page",
  storageBucket: "swiggy-login-page.firebasestorage.app",
  messagingSenderId: "1096202687413",
  appId: "1:1096202687413:web:b57a2e31244f125560fffc",
  measurementId: "G-D4P90Z3CTK"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();

// Signup
function signUp() {
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(userCredential => {
      document.getElementById("message").innerText = "✅ Signup Successful! Redirecting...";
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
    })
    .catch(error => {
      document.getElementById("message").innerText = error.message;
    });
}

// Login
function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(userCredential => {
      document.getElementById("message").innerText = "✅ Login Successful! Redirecting...";
      setTimeout(() => {
        window.location.href = "index.html#Services";
      }, 1500);
    })
    .catch(error => {
      document.getElementById("message").innerText = error.message;
    });
}

// Google Login
function googleLogin() {
  const provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider)
    .then(result => {
      document.getElementById("message").innerText = "✅ Google Login Successful! Redirecting...";
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    })
    .catch(error => {
      document.getElementById("message").innerText = error.message;
    });
}

// Swap button with profile icon when logged in
auth.onAuthStateChanged((user) => {
  const authBtn = document.getElementById("auth-btn");
  if (!authBtn) return;

  if (user) {
    authBtn.outerHTML = `
      <div class="profile-icon" id="profile-icon">
        <i class="fa-solid fa-user"></i>
      </div>
    `;

    document.getElementById("profile-icon").addEventListener("click", () => {
      auth.signOut();
    });
  } else {
    authBtn.outerHTML = `
      <a href="signup.html" id="auth-btn" class="btn">
        Sign-up &nbsp;<i class="fa-solid fa-right-to-bracket"></i>
      </a>
    `;
  }
});