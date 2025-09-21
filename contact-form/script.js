document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const successMessage = document.getElementById('successMessage');
  const messageList = document.getElementById('messageList');
  const emptyState = document.getElementById('emptyState');


  // Utility debounce function
function debounce(func, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
}

// Validation functions for each field
function validateName() {
  const value = nameInput.value.trim();
  if (value.length < 2) {
    nameError.textContent = "Name must be at least 2 characters";
    return false;
  } else {
    nameError.textContent = "";
    return true;
  }
}

function validateEmail() {
  const value = emailInput.value.trim();
  // Simple regex for email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    emailError.textContent = "Enter a valid email";
    return false;
  } else {
    emailError.textContent = "";
    return true;
  }
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value.length < 10) {
    messageError.textContent = "Message must be at least 10 characters";
    return false;
  } else {
    messageError.textContent = "";
    return true;
  }
}

// Debounced versions of validators
const debouncedValidateName = debounce(validateName, 300);
const debouncedValidateEmail = debounce(validateEmail, 300);
const debouncedValidateMessage = debounce(validateMessage, 300);

// Get error spans for easy reference
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// Attach input event listeners for real-time debounced validation
nameInput.addEventListener('input', debouncedValidateName);
emailInput.addEventListener('input', debouncedValidateEmail);
messageInput.addEventListener('input', debouncedValidateMessage);


// Load messages from localStorage or initialize empty array
function loadMessages() {
  try {
    const messages = JSON.parse(localStorage.getItem('messages'));
    return Array.isArray(messages) ? messages : [];
  } catch {
    return [];
  }
}

// Save messages array to localStorage
function saveMessages(messages) {
  try {
    localStorage.setItem('messages', JSON.stringify(messages));
  } catch {
    alert('Error storing messages. Storage is full or not available.');
  }
}

// Format date to readable string
function formatDate(date) {
  return new Date(date).toLocaleString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

// Render messages in the UI
function renderMessages() {
  const messages = loadMessages();
  messageList.innerHTML = '';

  if (messages.length === 0) {
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';

  messages.forEach((msg, index) => {
    const li = document.createElement('li');
    li.dataset.index = index;

    li.innerHTML = `
      <strong>From:</strong> ${msg.name} (${msg.email})<br />
      <strong>Message:</strong> ${msg.message}<br />
      <strong>Sent:</strong> ${formatDate(msg.sentAt)}
      <button class="delete-btn" aria-label="Delete message">Delete</button>
    `;
    messageList.appendChild(li);
  });
}

// On form submit, validate again, save message, reset fields, show success
form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Run all validations
  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    successMessage.textContent = '';
    return; // Prevent submission if invalid
  }

  // Create message object
  const newMessage = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
    sentAt: new Date().toISOString()
  };

  // Save to localStorage
  const messages = loadMessages();
  messages.push(newMessage);
  saveMessages(messages);

  // Update UI
  renderMessages();

  // Show success and clear form
  successMessage.textContent = 'Message sent successfully!';
  form.reset();

  // Clear error messages
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';

  // Remove success message after 3 seconds
  setTimeout(() => (successMessage.textContent = ''), 3000);
});

// Initially render messages on page load
renderMessages();

// Event delegation for delete buttons on message list
messageList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const li = e.target.closest('li');
    const index = Number(li.dataset.index);

    // Remove message from localStorage
    const messages = loadMessages();
    messages.splice(index, 1);
    saveMessages(messages);

    // Re-render message list
    renderMessages();
  }
});


  // TODO: Implement validation with debouncing
  // TODO: Implement form submission handler
  // TODO: Display message history from localStorage
  // TODO: Implement delete functionality with event delegation
});
