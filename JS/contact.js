function validateForm() {

  let studentName = document.getElementById('studentName').value.trim();
  let fatherName  = document.getElementById('fatherName').value.trim();
  let email       = document.getElementById('email').value.trim();
  let phone       = document.getElementById('phone').value.trim();
  let message     = document.getElementById('message').value.trim();

  let isValid = true;

  // ── Name Regex (letters and single spaces only) ──
  const nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/;

  // ── Student Name ──
  if (studentName === '') {
    showError('studentName', 'Student name is required.');
    isValid = false;
  } else if (studentName.length < 3) {
    showError('studentName', 'Name must be at least 3 characters.');
    isValid = false;
  } else if (!nameRegex.test(studentName)) {
    showError('studentName', 'Name must contain letters only.');
    isValid = false;
  } else {
    showSuccess('studentName');
  }

  // ── Father Name ──
  if (fatherName === '') {
    showError('fatherName', 'Father name is required.');
    isValid = false;
  } else if (fatherName.length < 3) {
    showError('fatherName', 'Name must be at least 3 characters.');
    isValid = false;
  } else if (!nameRegex.test(fatherName)) {
    showError('fatherName', 'Name must contain letters only.');
    isValid = false;
  } else {
    showSuccess('fatherName');
  }

  // ── Email ──
  const emailRegex = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.(com|in|co)$/;
  if (email === '') {
    showError('email', 'Email is required.');
    isValid = false;
  } else if (!emailRegex.test(email)) {
    showError('email', 'Enter a valid email address.');
    isValid = false;
  } else {
    showSuccess('email');
  }

  // ── Phone ──
  const phoneRegex = /^[6-9][0-9]{9}$/;
  const phoneClean = phone.replace(/\s+/g, '').replace(/^\+91/, ''); // ✅ Fixed regex replace
  if (phone === '') {
    showError('phone', 'Phone number is required.');
    isValid = false;
  } else if (!phoneRegex.test(phoneClean)) {
    showError('phone', 'Enter a valid 10-digit mobile number (starts with 6–9).');
    isValid = false;
  } else {
    showSuccess('phone');
  }

  // ── Message ──
  if (message === '') {
    showError('message', 'Message is required.');
    isValid = false;
  } else if (message.length < 10) {
    showError('message', 'Message must be at least 10 characters.');
    isValid = false;
  } else {
    showSuccess('message');
  }

  // ── Success Alert ──
  if (isValid) {
    alert('✅ Message sent successfully! We will respond within 24 hours.');
    document.getElementById('studentName').value = '';
    document.getElementById('fatherName').value  = '';
    document.getElementById('email').value       = '';
    document.getElementById('phone').value       = '';
    document.getElementById('message').value     = '';
  }
}

function showError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + 'Error');
  input.classList.add('invalid');
  input.classList.remove('valid');
  error.textContent = message;
}

function showSuccess(fieldId) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + 'Error');
  input.classList.add('valid');
  input.classList.remove('invalid');
  error.textContent = '';
}