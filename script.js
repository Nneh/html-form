console.log("JS Connected");

//Global variables
const form = document.querySelector("form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmpassword");
const pincodeInput = document.getElementById("pincode");
const countryInput = document.getElementById("country");
const cityInput = document.getElementById("city");
const stateInput = document.getElementById("state");
const termsInput = document.getElementById("terms");
const passwordStrength = document.getElementById("passwordStrength");
const couponInput = document.getElementById("coupon");
const applyCoupon = document.getElementById("applyCoupon");
const couponMessage = document.getElementById("couponMessage");
const discountPrice = document.getElementById("discountPrice");
const totalPrice = document.getElementById("totalPrice");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^\d{10}$/;
const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const pincodePattern = /^\d{6}$/;

let users = JSON.parse(localStorage.getItem("users")) || [];
console.log(users);

// function showError(input, message) {
//   const error = input.parentElement.querySelector(".error");
//   error.innerText = message;
// }

function showError(input, message) {
  const group = input.closest(".inputgroup");
  const error = group.querySelector(".error");
  error.innerText = message;
}

// function clearError(input) {
//   console.log("Clearing:", input.id);

//   const group = input.closest(".inputgroup");

//   const error = group.querySelector(".error");

//   error.innerText = "";
// }

function clearError(input) {
  const group = input.closest(".inputgroup");
  console.log(group);
  const error = group.querySelector(".error");
  console.log(error);
  error.innerText = "";
}

// Get all registered users from Local Storage

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let isValid = true;
  console.log("Final isValid =", isValid);

  // get value
  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const password = document.getElementById("password").value.trim();

  const confirmPassword = document
    .getElementById("confirmpassword")
    .value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  const country = countryInput.value;
  const city = cityInput.value;

  const state = stateInput.value;

  const delivery = document.querySelector('input[name="delivery"]:checked');
  const deliveryError = document.getElementById("deliveryError");
  const payment = document.querySelector('input[name="payment"]:checked');
  const paymentError = document.getElementById("paymentError");
  const termsError = document.getElementById("termsError");

  //fullname
  if (fullname === "") {
    showError(fullnameInput, "Full Name is required.");
    isValid = false;
  } else {
    clearError(fullnameInput);
  }

  //email
  if (email === "") {
    showError(emailInput, "Email is required.");
    isValid = false;
  } else if (!emailPattern.test(email)) {
    showError(emailInput, "Enter a valid email.");

    isValid = false;
  } else {
    clearError(emailInput);
  }

  //mobile
  if (mobile === "") {
    showError(mobileInput, "Mobile number is required.");
    isValid = false;
  } else if (!mobilePattern.test(mobile)) {
    showError(mobileInput, "Enter a valid 10-digit mobile number.");
    isValid = false;
  } else {
    clearError(mobileInput);
  }

  //password
  console.log("Password validation started");
  console.log("Password:", password);
  console.log("Contains space:", password.includes(" "));
  if (password === "") {
    showError(passwordInput, "Password is required.");
    isValid = false;
  } else if (password.includes(" ")) {
    showError(passwordInput, "Password cannot contain spaces.");
    isValid = false;
  } else if (!passwordPattern.test(password)) {
    showError(
      passwordInput,
      "Password must be at least 8 characters long and include one uppercase letter, one lowercase letter, one number, and one special character.",
    );
    isValid = false;
  } else {
    clearError(passwordInput);
  }
  // if (password === " ") {
  //   showError(passwordInput, "Password cannot contain spaces");
  // } else if (!passwordPattern.test(password)) {
  //   showError(
  //     passwordInput,
  //     "Password must be at least 8 characters and include uppercase, lowercase, number and special character.",
  //   );
  //   isValid = false;
  // } else {
  //   clearError(passwordInput);
  // }
  //confirmpassword
  if (confirmPassword === "") {
    showError(confirmPasswordInput, "Confirm Password is required");
    isValid = false;
  } else if (password !== confirmPassword) {
    showError(confirmPasswordInput, "Passwords do not match");
    isValid = false;
  } else {
    clearError(confirmPasswordInput);
  }

  //pincode
  if (pincode === "") {
    showError(pincodeInput, "Pincode is required");
    isValid = false;
  } else if (!pincodePattern.test(pincode)) {
    showError(pincodeInput, "Enter a valid 6-digit pincode");
    isValid = false;
  } else {
    clearError(pincodeInput);
  }

  if (city === "") {
    showError(cityInput, "City is required");
    isValid = false;
  } else {
    clearError(cityInput);
  }

  if (state === "") {
    showError(stateInput, "State is required");
    isValid = false;
  } else {
    clearError(stateInput);
  }

  //country

  if (country === "") {
    showError(countryInput, "Please select your country.");

    isValid = false;
  } else {
    clearError(countryInput);
  }

  if (!delivery) {
    deliveryError.textContent = "Please select a delivery method.";

    isValid = false;
  } else {
    deliveryError.textContent = "";
  }

  if (!payment) {
    paymentError.textContent = "Please select a payment method.";

    isValid = false;
  } else {
    paymentError.textContent = "";
  }

  if (!termsInput.checked) {
    termsError.textContent = "Please accept Terms & Conditions.";

    isValid = false;
  } else {
    termsError.textContent = "";
  }

  fullnameInput.addEventListener("input", function () {
    const fullname = fullnameInput.value.trim();

    if (fullname === "") {
      showError(fullnameInput, "Full Name is required.");
    } else if (fullname.length < 3) {
      showError(fullnameInput, "Name must be at least 3 characters.");
    } else {
      clearError(fullnameInput);
    }
  });
  emailInput.addEventListener("input", function () {
    const email = emailInput.value.trim();

    if (email === "") {
      showError(emailInput, "Email is required.");
    } else if (!emailPattern.test(email)) {
      showError(emailInput, "Enter a valid email.");
    } else {
      clearError(emailInput);
    }
  });
  mobileInput.addEventListener("input", function () {
    const mobile = mobileInput.value.trim();

    if (mobile === "") {
      showError(mobileInput, "Mobile number is required.");
    } else if (!mobilePattern.test(mobile)) {
      showError(mobileInput, "Enter a valid 10-digit mobile number.");
    } else {
      clearError(mobileInput);
    }
  });
  pincodeInput.addEventListener("input", function () {
    const pincode = pincodeInput.value.trim();

    if (pincode === "") {
      showError(pincodeInput, "Pincode is required");
      isValid = false;
    } else if (!pincodePattern.test(pincode)) {
      showError(pincodeInput, "Enter a valid 6-digit pincode");
      isValid = false;
    } else {
      clearError(pincodeInput);
    }
  });

  countryInput.addEventListener("input", function () {
    const country = countryInput.value.trim();

    if (country === "") {
      showError(countryInput, "Please select your country.");

      isValid = false;
    } else {
      clearError(countryInput);
    }
  });

  cityInput.addEventListener("input", function () {
    const city = cityInput.value.trim();

    if (city === "") {
      showError(cityInput, "Please select your country.");

      isValid = false;
    } else {
      clearError(cityInput);
    }
  });

  stateInput.addEventListener("input", function () {
    const state = stateInput.value.trim();

    if (state === "") {
      showError(stateInput, "Please select your country.");

      isValid = false;
    } else {
      clearError(stateInput);
    }
  });

  passwordInput.addEventListener("input", function () {
    const password = passwordInput.value.trim();

    if (password === "") {
      showError(passwordInput, "Password is required.");
    } else if (!passwordPattern.test(password)) {
      showError(
        passwordInput,
        "Minimum 8 characters, one uppercase, one lowercase, one number and one special character.",
      );
    } else {
      console.log("Password Valid");

      clearError(passwordInput);
    }
    if (password.length < 4) {
      passwordStrength.textContent = "🔴 Weak Password";
    } else if (password.length < 8) {
      passwordStrength.textContent = "🟠 Medium Password";
    } else {
      passwordStrength.textContent = "🟢 Strong Password";
    }
  });
  confirmPasswordInput.addEventListener("input", function () {
    const confirmPassword = confirmPasswordInput.value.trim();
    const password = passwordInput.value.trim();

    if (confirmPassword === "") {
      showError(confirmPasswordInput, "Confirm Password is required.");
    } else if (password !== confirmPassword) {
      showError(confirmPasswordInput, "Passwords do not match.");
    } else {
      clearError(confirmPasswordInput);
    }
  });

  const togglePassword = document.getElementById("togglePassword");

  togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";

      togglePassword.textContent = "🙈";
    } else {
      passwordInput.type = "password";

      togglePassword.textContent = "👁";
    }
  });

  confirmPasswordInput.addEventListener("input", function () {
    const confirmPassword = confirmPasswordInput.value.trim();
    const password = passwordInput.value.trim();

    if (confirmPassword === "") {
      showError(confirmPasswordInput, "Confirm Password is required.");
    } else if (password !== confirmPassword) {
      showError(confirmPasswordInput, "Passwords do not match.");
    } else {
      clearError(confirmPasswordInput);
    }
  });

  document.querySelectorAll('input[name="delivery"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      document.getElementById("deliveryError").textContent = "";
    });
  });

  document.querySelectorAll('input[name="payment"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      document.getElementById("paymentError").textContent = "";
    });
  });

  termsInput.addEventListener("change", function () {
    document.getElementById("termsError").textContent = "";
  });

  applyCoupon.addEventListener("click", function () {
    const coupon = couponInput.value.trim().toUpperCase();
    let subtotal = 799;
    let shipping = 50;
    let discount = 0;
    if (coupon === "BABY20") {
      discount = 160;
      let total = subtotal + shipping - discount;
      couponMessage.textContent = "Coupon Applied Successfully ✅";
      discountPrice.textContent = "-₹" + discount;

      totalPrice.textContent = "₹" + total;
    } else {
      discount = 0;
      let total = subtotal + shipping;

      couponMessage.textContent = "Invalid Coupon ❌";
      discountPrice.textContent = "-₹0";

      totalPrice.textContent = "₹" + total;
    }
  });
  if (isValid) {
    const existingUser = users.find(function (user) {
      return user.email === email;
      alert(
        "👋 Welcome back! You are logged in successfully. Proceeding to your order.",
      );
    });

    if (!existingUser) {
      const newUser = {
        fullname: fullname,
        email: email,
        password: password,
        mobile: mobile,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      alert(
        "✨ Welcome to BabyChirp! You are registered successfully. Your order has been placed successfully. We will notify you once your order is shipped.",
      );
      window.location.href = "success.html";
    } else {
      if (existingUser.password === password) {
        alert(
          "👋 Welcome back! We found your account detail Login successful. Your order has been placed successfully. We will notify you once your order is shipped. ",
        );
        // window.location.href = "success.html";
      } else {
        alert(
          "🔒 Incorrect password. An account with this email already exists.  Please enter the correct password.",
        );
      }
      console.log("Existing User:", existingUser);
      console.log("Saving New User...");
      console.log(existingUser);

      console.log(users);
    }
  }
});
