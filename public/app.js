let token = localStorage.getItem('token');
let currentUser = null;

const API_BASE = window.location.origin + '/api';

async function apiCall(endpoint, method = 'GET', body = null) {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE}${endpoint}`, options);
  
  if (response.status === 204) {
    return null;
  }
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }
  
  return data;
}

function showLogin() {
  document.getElementById('login-form').style.display = 'block';
  document.getElementById('register-form').style.display = 'none';
}

function showRegister() {
  document.getElementById('login-form').style.display = 'none';
  document.getElementById('register-form').style.display = 'block';
}

async function register() {
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const password = document.getElementById('register-password').value;
  const messageEl = document.getElementById('auth-message');

  try {
    const data = await apiCall('/auth/register', 'POST', { name, email, password });
    token = data.token;
    localStorage.setItem('token', token);
    currentUser = data.user;
    messageEl.innerHTML = '<p class="success">Registration successful!</p>';
    showApp();
  } catch (error) {
    messageEl.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

async function login() {
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const messageEl = document.getElementById('auth-message');

  try {
    const data = await apiCall('/auth/login', 'POST', { email, password });
    token = data.token;
    localStorage.setItem('token', token);
    currentUser = data.user;
    messageEl.innerHTML = '<p class="success">Login successful!</p>';
    showApp();
  } catch (error) {
    messageEl.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

function logout() {
  token = null;
  localStorage.removeItem('token');
  currentUser = null;
  document.getElementById('auth-container').classList.add('active');
  document.getElementById('app-container').classList.remove('active');
  showLogin();
}

function showApp() {
  document.getElementById('auth-container').classList.remove('active');
  document.getElementById('app-container').classList.add('active');
  document.getElementById('user-info').textContent = `Logged in as: ${currentUser.name}`;
  loadPlans();
  loadBookings();
}

function showCreatePlan() {
  document.getElementById('create-plan-form').style.display = 'block';
}

function cancelCreatePlan() {
  document.getElementById('create-plan-form').style.display = 'none';
}

async function createPlan() {
  const title = document.getElementById('plan-title').value;
  const description = document.getElementById('plan-description').value;
  const startDate = new Date(document.getElementById('plan-start-date').value).toISOString();
  const endDate = new Date(document.getElementById('plan-end-date').value).toISOString();

  try {
    await apiCall('/plans', 'POST', { title, description, startDate, endDate });
    cancelCreatePlan();
    loadPlans();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function loadPlans() {
  try {
    const data = await apiCall('/plans');
    const plansList = document.getElementById('plans-list');
    
    if (data.plans.length === 0) {
      plansList.innerHTML = '<p>No plans yet. Create one to get started!</p>';
      return;
    }
    
    plansList.innerHTML = data.plans.map(plan => `
      <div class="item" data-testid="plan-${plan.id}">
        <h3>${plan.title}</h3>
        <p>${plan.description}</p>
        <p>Status: <span data-testid="plan-status-${plan.id}">${plan.status}</span></p>
        <p>Period: ${new Date(plan.startDate).toLocaleDateString()} - ${new Date(plan.endDate).toLocaleDateString()}</p>
        <button onclick="showProgressForm('${plan.id}')" data-testid="add-progress-${plan.id}">Add Progress</button>
        <button onclick="updatePlanStatus('${plan.id}', 'completed')">Mark Completed</button>
        <button onclick="deletePlan('${plan.id}')">Delete</button>
        <div id="progress-form-${plan.id}" style="display: none; margin-top: 10px;">
          <input type="number" id="progress-percentage-${plan.id}" placeholder="Percentage (0-100)" min="0" max="100" data-testid="progress-percentage-${plan.id}" />
          <input type="text" id="progress-notes-${plan.id}" placeholder="Notes" data-testid="progress-notes-${plan.id}" />
          <button onclick="addProgress('${plan.id}')" data-testid="submit-progress-${plan.id}">Submit Progress</button>
        </div>
        <div id="progress-list-${plan.id}"></div>
      </div>
    `).join('');
    
    data.plans.forEach(plan => loadProgressForPlan(plan.id));
    updateBookingPlanOptions(data.plans);
  } catch (error) {
    alert(`Error loading plans: ${error.message}`);
  }
}

async function updatePlanStatus(planId, status) {
  try {
    await apiCall(`/plans/${planId}`, 'PATCH', { status });
    loadPlans();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function deletePlan(planId) {
  if (!confirm('Are you sure you want to delete this plan?')) {
    return;
  }
  
  try {
    await apiCall(`/plans/${planId}`, 'DELETE');
    loadPlans();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

function showProgressForm(planId) {
  document.getElementById(`progress-form-${planId}`).style.display = 'block';
}

async function addProgress(planId) {
  const percentage = parseInt(document.getElementById(`progress-percentage-${planId}`).value);
  const notes = document.getElementById(`progress-notes-${planId}`).value;

  try {
    await apiCall('/progress', 'POST', { planId, percentage, notes });
    document.getElementById(`progress-form-${planId}`).style.display = 'none';
    document.getElementById(`progress-percentage-${planId}`).value = '';
    document.getElementById(`progress-notes-${planId}`).value = '';
    loadProgressForPlan(planId);
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function loadProgressForPlan(planId) {
  try {
    const data = await apiCall(`/progress/plan/${planId}`);
    const progressList = document.getElementById(`progress-list-${planId}`);
    
    if (data.progress.length === 0) {
      progressList.innerHTML = '<p style="margin-top: 10px;">No progress recorded yet.</p>';
      return;
    }
    
    progressList.innerHTML = '<h4>Progress History:</h4>' + data.progress.map(prog => `
      <div style="margin-left: 20px; padding: 5px; border-left: 3px solid #007bff;" data-testid="progress-entry-${prog.id}">
        <strong>${prog.percentage}%</strong> - ${prog.notes} 
        <small>(${new Date(prog.createdAt).toLocaleString()})</small>
      </div>
    `).join('');
  } catch (error) {
    console.error(`Error loading progress: ${error.message}`);
  }
}

function showCreateBooking() {
  document.getElementById('create-booking-form').style.display = 'block';
}

function cancelCreateBooking() {
  document.getElementById('create-booking-form').style.display = 'none';
}

function updateBookingPlanOptions(plans) {
  const select = document.getElementById('booking-plan');
  select.innerHTML = '<option value="">Select a plan</option>' + 
    plans.map(plan => `<option value="${plan.id}">${plan.title}</option>`).join('');
}

async function createBooking() {
  const planId = document.getElementById('booking-plan').value;
  const date = new Date(document.getElementById('booking-date').value).toISOString();
  const duration = parseInt(document.getElementById('booking-duration').value);

  if (!planId) {
    alert('Please select a plan');
    return;
  }

  try {
    await apiCall('/bookings', 'POST', { planId, date, duration });
    cancelCreateBooking();
    loadBookings();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function loadBookings() {
  try {
    const data = await apiCall('/bookings');
    const bookingsList = document.getElementById('bookings-list');
    
    if (data.bookings.length === 0) {
      bookingsList.innerHTML = '<p>No bookings yet.</p>';
      return;
    }
    
    bookingsList.innerHTML = data.bookings.map(booking => `
      <div class="item" data-testid="booking-${booking.id}">
        <h3>Booking for Plan: ${booking.planId}</h3>
        <p>Date: ${new Date(booking.date).toLocaleString()}</p>
        <p>Duration: ${booking.duration} minutes</p>
        <p>Status: <span data-testid="booking-status-${booking.id}">${booking.status}</span></p>
        <button onclick="updateBookingStatus('${booking.id}', 'confirmed')" data-testid="confirm-booking-${booking.id}">Confirm</button>
        <button onclick="updateBookingStatus('${booking.id}', 'cancelled')">Cancel</button>
        <button onclick="deleteBooking('${booking.id}')">Delete</button>
      </div>
    `).join('');
  } catch (error) {
    alert(`Error loading bookings: ${error.message}`);
  }
}

async function updateBookingStatus(bookingId, status) {
  try {
    await apiCall(`/bookings/${bookingId}`, 'PATCH', { status });
    loadBookings();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function deleteBooking(bookingId) {
  if (!confirm('Are you sure you want to delete this booking?')) {
    return;
  }
  
  try {
    await apiCall(`/bookings/${bookingId}`, 'DELETE');
    loadBookings();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

if (token) {
  apiCall('/auth/me').then(data => {
    currentUser = data.user;
    showApp();
  }).catch(() => {
    token = null;
    localStorage.removeItem('token');
  });
}
