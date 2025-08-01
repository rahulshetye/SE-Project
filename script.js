const authForm = document.getElementById('authForm');
const nameGroup = document.getElementById('nameGroup');
const nameInput = document.getElementById('name');
const email = document.getElementById('email');
const password = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

const formTitle = document.getElementById('formTitle');
const submitButton = document.getElementById('submitButton');
const toggleMode = document.getElementById('toggleMode');
const toggleText = document.getElementById('toggleText');

let isLoginMode = true;

// Toggle between Login and Sign-Up modes
toggleMode.addEventListener('click', (e) => {
  e.preventDefault();
  isLoginMode = !isLoginMode;
  formTitle.textContent = isLoginMode ? 'Login' : 'Sign Up';
  submitButton.textContent = isLoginMode ? 'Login' : 'Sign Up';
  nameGroup.style.display = isLoginMode ? 'none' : 'block';

  toggleText.innerHTML = isLoginMode
    ? `Don't have an account? <a href="#" id="toggleMode">Sign Up</a>`
    : `Already have an account? <a href="#" id="toggleMode">Login</a>`;

  document.getElementById('toggleMode').addEventListener('click', toggleModeClick);
});

function toggleModeClick(e) {
  e.preventDefault();
  toggleMode.click();
}

// Form submission logic
authForm.addEventListener('submit', function (e) {
  e.preventDefault();

  nameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';

  const nameVal = nameInput.value.trim();
  const emailVal = email.value.trim();
  const passwordVal = password.value.trim();

  let valid = true;

  // Name validation (only for Sign Up)
  if (!isLoginMode && nameVal.length < 2) {
    nameError.textContent = 'Name must be at least 2 characters.';
    valid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailVal) {
    emailError.textContent = 'Email is required.';
    valid = false;
  } else if (!emailRegex.test(emailVal)) {
    emailError.textContent = 'Enter a valid email.';
    valid = false;
  }

  // Password validation
  if (!passwordVal) {
    passwordError.textContent = 'Password is required.';
    valid = false;
  } else if (passwordVal.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    valid = false;
  }

  if (!valid) return;

  let users = JSON.parse(localStorage.getItem('users') || '[]');

  if (isLoginMode) {
    // Login logic
    const user = users.find(u => u.email === emailVal && u.password === passwordVal);
    if (user) {
      alert(`Welcome back, ${user.name}!`);
      window.location.href = 'main.html';
    } else {
      emailError.textContent = 'Invalid email or password.';
    }
  } else {
    // Sign Up logic
    const userExists = users.some(u => u.email === emailVal);
    if (userExists) {
      emailError.textContent = 'Email already registered.';
    } else {
      users.push({ name: nameVal, email: emailVal, password: passwordVal });
      localStorage.setItem('users', JSON.stringify(users));
      alert('Registration successful! Please log in.');
      toggleMode.click(); // Switch to login mode
    }
  }
});
