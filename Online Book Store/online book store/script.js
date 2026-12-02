const loginPage = document.getElementById("loginPage");
const appContent = document.getElementById("appContent");
const loginForm = document.getElementById("loginForm");
const loginName = document.getElementById("loginName");
const loginMobile = document.getElementById("loginMobile");
const loginOtp = document.getElementById("loginOtp");
const sendOtpBtn = document.getElementById("sendOtpBtn");
const otpArea = document.getElementById("otpArea");
const otpMessage = document.getElementById("otpMessage");

let generatedOTP = "";

sendOtpBtn.addEventListener("click", function () {
  const name = loginName.value.trim();
  const mobile = loginMobile.value.trim();

  if (name.length < 2) {
    alert("Please enter your name.");
    loginName.focus();
    return;
  }

  if (!/^[6-9][0-9]{9}$/.test(mobile)) {
    alert("Please enter a valid 10-digit mobile number.");
    loginMobile.focus();
    return;
  }

  generatedOTP = String(Math.floor(100000 + Math.random() * 900000));

  otpArea.classList.remove("hidden");

  // Demo OTP is displayed on screen.
  otpMessage.textContent = "Your demo OTP is: " + generatedOTP;

  alert("Demo OTP generated: " + generatedOTP);

  loginOtp.value = "";
  loginOtp.focus();
});

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (generatedOTP === "") {
    alert("Please generate OTP first.");
    return;
  }

  if (loginOtp.value.trim() !== generatedOTP) {
    alert("Incorrect OTP. Please try again.");
    loginOtp.focus();
    return;
  }

  const userName = loginName.value.trim();

  alert("Welcome to BookNest, " + userName + "!");

  loginPage.classList.add("hidden");
  appContent.classList.remove("hidden");

  generatedOTP = "";
  loginOtp.value = "";

  displayBooks();
  updateCart();
});


const books = [
  { id: 1, title: "Java Programming", author: "James Gosling", category: "Coding", price: 450, icon: "💻" },
  { id: 2, title: "Python Basics", author: "John Smith", category: "Coding", price: 350, icon: "🐍" },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", category: "Coding", price: 550, icon: "⌨️" },
  { id: 4, title: "Learning HTML and CSS", author: "Jon Duckett", category: "Coding", price: 400, icon: "🌐" },
  { id: 5, title: "Data Structures", author: "Seymour Lipschutz", category: "Coding", price: 500, icon: "📘" },

  { id: 6, title: "The Lean Startup", author: "Eric Ries", category: "Management", price: 399, icon: "📊" },
  { id: 7, title: "Good to Great", author: "Jim Collins", category: "Management", price: 450, icon: "📈" },
  { id: 8, title: "The One Minute Manager", author: "Ken Blanchard", category: "Management", price: 299, icon: "👔" },
  { id: 9, title: "Start With Why", author: "Simon Sinek", category: "Management", price: 425, icon: "💡" },
  { id: 10, title: "Business Strategy", author: "Brian Tracy", category: "Management", price: 375, icon: "🏢" },

  { id: 11, title: "The Alchemist", author: "Paulo Coelho", category: "Story", price: 299, icon: "🌟" },
  { id: 12, title: "The Blue Umbrella", author: "Ruskin Bond", category: "Story", price: 199, icon: "☂️" },
  { id: 13, title: "The Jungle Book", author: "Rudyard Kipling", category: "Story", price: 250, icon: "🐯" },
  { id: 14, title: "The Secret Garden", author: "Frances Hodgson Burnett", category: "Story", price: 275, icon: "🌷" },
  { id: 15, title: "Treasure Island", author: "Robert Louis Stevenson", category: "Story", price: 320, icon: "🏝️" },

  { id: 16, title: "Basic Mathematics", author: "R. S. Aggarwal", category: "Education", price: 350, icon: "➗" },
  { id: 17, title: "Computer Fundamentals", author: "P. K. Sinha", category: "Education", price: 425, icon: "🖥️" },
  { id: 18, title: "English Grammar", author: "Wren and Martin", category: "Education", price: 300, icon: "📝" },
  { id: 19, title: "Physics Essentials", author: "David Halliday", category: "Education", price: 475, icon: "⚛️" },
  { id: 20, title: "Introduction to Statistics", author: "S. C. Gupta", category: "Education", price: 400, icon: "📐" },

  { id: 21, title: "Atomic Habits", author: "James Clear", category: "Self Help", price: 499, icon: "🎯" },
  { id: 22, title: "Think and Grow Rich", author: "Napoleon Hill", category: "Self Help", price: 299, icon: "💰" },
  { id: 23, title: "The Power of Now", author: "Eckhart Tolle", category: "Self Help", price: 375, icon: "🧘" },
  { id: 24, title: "Deep Work", author: "Cal Newport", category: "Self Help", price: 425, icon: "🧠" },
  { id: 25, title: "The 7 Habits", author: "Stephen Covey", category: "Self Help", price: 450, icon: "🌱" },

  { id: 26, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", category: "Biography", price: 350, icon: "🚀" },
  { id: 27, title: "Steve Jobs", author: "Walter Isaacson", category: "Biography", price: 550, icon: "🍎" },
  { id: 28, title: "My Experiments with Truth", author: "M. K. Gandhi", category: "Biography", price: 325, icon: "📖" },
  { id: 29, title: "Long Walk to Freedom", author: "Nelson Mandela", category: "Biography", price: 475, icon: "🕊️" },
  { id: 30, title: "Becoming", author: "Michelle Obama", category: "Biography", price: 499, icon: "🌼" }
];

let selectedCategory = "All";
let cart = [];
let wishlist = new Set();

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.getElementById("categoryButtons");
const resultCount = document.getElementById("resultCount");

const cartBtn = document.getElementById("cartBtn");
const cartSection = document.getElementById("cartSection");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotal = document.getElementById("checkoutTotal");

const successModal = document.getElementById("successModal");
const successMessage = document.getElementById("successMessage");


function displayBooks() {
  const searchText = searchInput.value.toLowerCase().trim();

  const filteredBooks = books.filter(function (book) {
    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    const matchesSearch =
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText) ||
      book.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  resultCount.textContent =
    "Showing " + filteredBooks.length + " of " + books.length + " books";

  if (filteredBooks.length === 0) {
    bookGrid.innerHTML =
      '<div class="no-books">No books found. Try another search.</div>';
    return;
  }

  bookGrid.innerHTML = filteredBooks.map(function (book) {
    const isWished = wishlist.has(book.id);

    return `
      <article class="book-card">
        <div class="book-cover">
          <span class="book-category">${book.category}</span>
          <span>${book.icon}</span>
        </div>

        <div class="book-info">
          <h3>${book.title}</h3>
          <p class="book-author">By ${book.author}</p>

          <div class="book-bottom">
            <p class="book-price">₹${book.price}</p>

            <div class="book-actions">
              <button class="add-btn" data-add="${book.id}">
                Add to Cart
              </button>

              <button class="wish-btn ${isWished ? "selected" : ""}"
                data-wish="${book.id}" title="Add to wishlist">
                ${isWished ? "♥" : "♡"}
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}


categoryButtons.addEventListener("click", function (event) {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;

  document.querySelectorAll(".category").forEach(function (item) {
    item.classList.remove("active");
  });

  button.classList.add("active");
  displayBooks();
});


searchInput.addEventListener("input", displayBooks);


bookGrid.addEventListener("click", function (event) {
  const addButton = event.target.closest("[data-add]");
  const wishButton = event.target.closest("[data-wish]");

  if (addButton) {
    addToCart(Number(addButton.dataset.add));

    const oldText = addButton.textContent;
    addButton.textContent = "✓ Added!";
    addButton.classList.add("added");

    setTimeout(function () {
      addButton.textContent = oldText;
      addButton.classList.remove("added");
    }, 1200);
  }

  if (wishButton) {
    toggleWishlist(Number(wishButton.dataset.wish));
  }
});


function addToCart(bookId) {
  const existingItem = cart.find(function (item) {
    return item.id === bookId;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ id: bookId, quantity: 1 });
  }

  updateCart();
}


function changeQuantity(bookId, change) {
  const item = cart.find(function (cartItem) {
    return cartItem.id === bookId;
  });

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(function (cartItem) {
      return cartItem.id !== bookId;
    });
  }

  updateCart();
}


function removeFromCart(bookId) {
  cart = cart.filter(function (item) {
    return item.id !== bookId;
  });

  updateCart();
}

function getCartTotal() {
  return cart.reduce(function (total, item) {
    const book = books.find(function (b) {
      return b.id === item.id;
    });

    return total + book.price * item.quantity;
  }, 0);
}

function updateCart() {
  const totalQuantity = cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = getCartTotal();
  checkoutTotal.textContent = getCartTotal();

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="no-books">Your cart is empty. Add some books first!</p>';

    document.getElementById("checkoutBtn").disabled = true;
    return;
  }

  document.getElementById("checkoutBtn").disabled = false;

  cartItems.innerHTML = cart.map(function (item) {
    const book = books.find(function (b) {
      return b.id === item.id;
    });

    return `
      <div class="cart-row">
        <div>
          <div class="cart-book-name">${book.icon} ${book.title}</div>
          <div class="cart-book-detail">
            ₹${book.price} × ${item.quantity} = ₹${book.price * item.quantity}
          </div>
        </div>

        <div class="cart-controls">
          <button class="small-btn" data-minus="${book.id}">−</button>
          <span>${item.quantity}</span>
          <button class="small-btn" data-plus="${book.id}">+</button>
          <button class="small-btn remove-btn" data-remove="${book.id}">
            Remove
          </button>
        </div>
      </div>
    `;
  }).join("");
}


cartItems.addEventListener("click", function (event) {
  const minusButton = event.target.closest("[data-minus]");
  const plusButton = event.target.closest("[data-plus]");
  const removeButton = event.target.closest("[data-remove]");

  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.minus), -1);
  }

  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.plus), 1);
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }
});


cartBtn.addEventListener("click", function () {
  cartSection.classList.add("visible");
  cartSection.scrollIntoView({ behavior: "smooth", block: "start" });
});


document.getElementById("closeCartBtn").addEventListener("click", function () {
  cartSection.classList.remove("visible");
});


function toggleWishlist(bookId) {
  if (wishlist.has(bookId)) {
    wishlist.delete(bookId);
  } else {
    wishlist.add(bookId);
  }

  displayBooks();
}


const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  themeBtn.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  checkoutTotal.textContent = getCartTotal();
  checkoutModal.classList.remove("hidden");
});


document.getElementById("closeCheckout").addEventListener("click", function () {
  checkoutModal.classList.add("hidden");
});

checkoutForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Your cart is empty!");
    checkoutModal.classList.add("hidden");
    return;
  }

  const customerName =
    document.getElementById("customerName").value.trim();

  const mobile =
    document.getElementById("customerMobile").value.trim();

  const email =
    document.getElementById("customerEmail").value.trim();

  const address =
    document.getElementById("customerAddress").value.trim();

  const pincode =
    document.getElementById("customerPincode").value.trim();

  const transport =
    document.getElementById("transportMode").value;

  const payment =
    document.getElementById("paymentMode").value;

  const orderTotal = getCartTotal();

  successMessage.textContent =
    "Thank you, " + customerName +
    "! Mobile: " + mobile +
    ". Email: " + email +
    ". Address: " + address +
    ", PIN: " + pincode +
    ". Delivery: " + transport +
    ". Payment: " + payment +
    ". Total: ₹" + orderTotal +
    ". Your demo order has been placed successfully.";

  checkoutModal.classList.add("hidden");
  successModal.classList.remove("hidden");

  cart = [];
  updateCart();
  checkoutForm.reset();
});

document.getElementById("finishBtn").addEventListener("click", function () {
  successModal.classList.add("hidden");
  cartSection.classList.remove("visible");
  window.scrollTo({ top: 0, behavior: "smooth" });
});