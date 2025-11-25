// DOM Elements
const loginPage = document.getElementById('loginPage');
const mainApp = document.getElementById('mainApp');
const dashboard = document.getElementById('dashboard');
const aiPath = document.getElementById('aiPath');
const doctorPath = document.getElementById('doctorPath');
const emergencyModal = document.getElementById('emergencyModal');
const voiceStatus = document.getElementById('voiceStatus');
const notification = document.getElementById('notification');

// Login Elements
const loginSubmit = document.getElementById('loginSubmit');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const showSignup = document.getElementById('showSignup');
const loginEmergencyBtn = document.getElementById('loginEmergencyBtn');

// Dashboard Elements
const dashboardEmergencyBtn = document.getElementById('dashboardEmergencyBtn');
const aiPathBtn = document.getElementById('aiPathBtn');
const doctorPathBtn = document.getElementById('doctorPathBtn');
const logoutBtn = document.getElementById('logoutBtn');
const dashboardUserName = document.getElementById('dashboardUserName');
const userInfo = document.getElementById('userInfo');
const userName = document.getElementById('userName');

// AI Path Elements
const backToDashboardFromAI = document.getElementById('backToDashboardFromAI');
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendMessage = document.getElementById('sendMessage');
const clearChat = document.getElementById('clearChat');
const exportChat = document.getElementById('exportChat');
const voiceInput = document.getElementById('voiceInput');
const moodSelector = document.getElementById('moodSelector');
const quickSuggestions = document.getElementById('quickSuggestions');

// Doctor Path Elements
const backToDashboardFromDoctor = document.getElementById('backToDashboardFromDoctor');
const bookButtons = document.querySelectorAll('.book-btn');
const patientInfoForm = document.getElementById('patientInfoForm');
const appointmentForm = document.getElementById('appointmentForm');
const backToDoctorSelection = document.getElementById('backToDoctorSelection');
const backToPatientInfo = document.getElementById('backToPatientInfo');
const submitPatientInfo = document.getElementById('submitPatientInfo');
const requestAppointment = document.getElementById('requestAppointment');
const selectedDoctorName = document.getElementById('selectedDoctorName');

// Booking Records Elements
const viewDoctorsBtn = document.getElementById('viewDoctorsBtn');
const viewRecordsBtn = document.getElementById('viewRecordsBtn');
const doctorsView = document.getElementById('doctorsView');
const bookingRecords = document.getElementById('bookingRecords');
const recordsTableBody = document.getElementById('recordsTableBody');
const noRecords = document.getElementById('noRecords');

// Emergency Modal Elements
const closeEmergencyModal = document.getElementById('closeEmergencyModal');
const closeEmergencyModalBtn = document.getElementById('closeEmergencyModalBtn');

// Language Selector
const langButtons = document.querySelectorAll('.lang-btn');

// State Variables
let currentUser = null;
let currentDoctor = null;
let recognition = null;
let bookingRecordsData = JSON.parse(localStorage.getItem('bookingRecords')) || [];
let currentPatientInfo = null;
const bookingLimitPerDay = 10;

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showMainApp();
    }

    // Initialize event listeners
    initEventListeners();

    // Initialize voice recognition if available
    initVoiceRecognition();

    // Load booking records
    loadBookingRecords();

    // Add sample data if no records exist (for demo purposes)
    if (bookingRecordsData.length === 0) {
        addSampleBookingData();
    }
});

// Add sample booking data for demonstration
function addSampleBookingData() {
    const sampleBookings = [
        {
            id: 'BK001',
            doctor: 'Dr. Sarah Johnson',
            patientName: 'John Doe',
            patientEmail: 'john@example.com',
            patientPhone: '+1-555-0101',
            patientDOB: '1985-05-15',
            patientGender: 'Male',
            patientAddress: '123 Main St, New York, NY',
            emergencyContact: '+1-555-0102',
            medicalHistory: 'None',
            concernDescription: 'Regular checkup and consultation',
            consultationType: 'in-person',
            preferredDate: '2024-01-15',
            preferredTime: '10:00 AM',
            appointmentNotes: 'Annual physical examination',
            status: 'confirmed',
            bookingDate: '2024-01-10',
            bookingTime: '14:30',
            timestamp: new Date('2024-01-10').getTime()
        },
        {
            id: 'BK002',
            doctor: 'Dr. Michael Chen',
            patientName: 'Jane Smith',
            patientEmail: 'jane@example.com',
            patientPhone: '+1-555-0103',
            patientDOB: '1990-08-22',
            patientGender: 'Female',
            patientAddress: '456 Oak Ave, Los Angeles, CA',
            emergencyContact: '+1-555-0104',
            medicalHistory: 'Asthma',
            concernDescription: 'Cough and breathing issues',
            consultationType: 'online',
            preferredDate: '2024-01-20',
            preferredTime: '2:30 PM',
            appointmentNotes: 'Follow-up for asthma treatment',
            status: 'pending',
            bookingDate: '2024-01-12',
            bookingTime: '09:15',
            timestamp: new Date('2024-01-12').getTime()
        },
        {
            id: 'BK003',
            doctor: 'Dr. Emily Rodriguez',
            patientName: 'Robert Brown',
            patientEmail: 'robert@example.com',
            patientPhone: '+1-555-0105',
            patientDOB: '1978-12-03',
            patientGender: 'Male',
            patientAddress: '789 Pine Rd, Chicago, IL',
            emergencyContact: '+1-555-0106',
            medicalHistory: 'Hypertension',
            concernDescription: 'Blood pressure monitoring',
            consultationType: 'phone',
            preferredDate: '2024-01-25',
            preferredTime: '11:00 AM',
            appointmentNotes: 'Monthly blood pressure check',
            status: 'cancelled',
            bookingDate: '2024-01-08',
            bookingTime: '16:45',
            timestamp: new Date('2024-01-08').getTime()
        }
    ];

    bookingRecordsData = sampleBookings;
    localStorage.setItem('bookingRecords', JSON.stringify(bookingRecordsData));
}

// Event Listeners
function initEventListeners() {
    // Login
    loginSubmit.addEventListener('click', handleLogin);
    showSignup.addEventListener('click', handleSignup);
    loginEmergencyBtn.addEventListener('click', showEmergencyModal);

    // Dashboard
    dashboardEmergencyBtn.addEventListener('click', showEmergencyModal);
    aiPathBtn.addEventListener('click', () => showSection(aiPath));
    doctorPathBtn.addEventListener('click', () => showSection(doctorPath));
    logoutBtn.addEventListener('click', handleLogout);

    // AI Path
    backToDashboardFromAI.addEventListener('click', () => showSection(dashboard));
    sendMessage.addEventListener('click', sendUserMessage);
    userInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            sendUserMessage();
        }
    });
    clearChat.addEventListener('click', clearChatMessages);
    exportChat.addEventListener('click', exportChatHistory);
    voiceInput.addEventListener('click', toggleVoiceRecognition);
    moodSelector.addEventListener('click', showMoodSelector);

    // Quick suggestions
    quickSuggestions.addEventListener('click', function (e) {
        if (e.target.classList.contains('suggestion-chip')) {
            const question = e.target.getAttribute('data-question');
            userInput.value = question;
            sendUserMessage();
        }
    });

    // Doctor Path
    backToDashboardFromDoctor.addEventListener('click', () => showSection(dashboard));
    backToDoctorSelection.addEventListener('click', () => {
        patientInfoForm.classList.add('hidden');
        resetForms();
    });
    backToPatientInfo.addEventListener('click', () => {
        appointmentForm.classList.add('hidden');
        patientInfoForm.classList.remove('hidden');
    });

    // View Toggle
    viewDoctorsBtn.addEventListener('click', () => toggleView('doctors'));
    viewRecordsBtn.addEventListener('click', () => toggleView('records'));

    // Book buttons
    bookButtons.forEach(button => {
        button.addEventListener('click', function () {
            currentDoctor = this.getAttribute('data-doctor');
            selectedDoctorName.textContent = currentDoctor;
            patientInfoForm.classList.remove('hidden');
            resetForms();
        });
    });

    // Patient info form
    submitPatientInfo.addEventListener('click', handlePatientInfoSubmit);

    // Appointment form
    requestAppointment.addEventListener('click', handleAppointmentRequest);

    // Emergency Modal
    closeEmergencyModal.addEventListener('click', hideEmergencyModal);
    closeEmergencyModalBtn.addEventListener('click', hideEmergencyModal);

    // Language Selector
    langButtons.forEach(button => {
        button.addEventListener('click', function () {
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            showNotification(`Language changed to ${this.textContent}`);
        });
    });

    // Close modal when clicking outside
    emergencyModal.addEventListener('click', function (e) {
        if (e.target === emergencyModal) {
            hideEmergencyModal();
        }
    });
}

// Reset all forms
function resetForms() {
    document.getElementById('patientName').value = '';
    document.getElementById('patientEmail').value = '';
    document.getElementById('patientPhone').value = '';
    document.getElementById('patientDOB').value = '';
    document.getElementById('patientGender').value = '';
    document.getElementById('patientAddress').value = '';
    document.getElementById('emergencyContact').value = '';
    document.getElementById('medicalHistory').value = '';
    document.getElementById('concernDescription').value = '';
    
    document.getElementById('consultationType').value = 'online';
    document.getElementById('preferredDate').value = '';
    document.getElementById('preferredTime').value = '';
    document.getElementById('appointmentNotes').value = '';
    
    currentPatientInfo = null;
}

// Toggle between Doctors and Records view
function toggleView(view) {
    if (view === 'doctors') {
        viewDoctorsBtn.classList.add('active');
        viewRecordsBtn.classList.remove('active');
        doctorsView.classList.remove('hidden');
        bookingRecords.classList.add('hidden');
    } else {
        viewDoctorsBtn.classList.remove('active');
        viewRecordsBtn.classList.add('active');
        doctorsView.classList.add('hidden');
        bookingRecords.classList.remove('hidden');
        loadBookingRecords();
    }
}

// Load Booking Records with 10-person limit
function loadBookingRecords() {
    if (!currentUser) {
        recordsTableBody.innerHTML = '';
        noRecords.classList.remove('hidden');
        if (recordsTableBody.parentElement) {
            recordsTableBody.parentElement.classList.add('hidden');
        }
        return;
    }

    const userBookings = bookingRecordsData.filter(record =>
        record.patientEmail === currentUser.email
    ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    if (userBookings.length === 0) {
        recordsTableBody.innerHTML = '';
        noRecords.classList.remove('hidden');
        if (recordsTableBody.parentElement) {
            recordsTableBody.parentElement.classList.add('hidden');
        }
    } else {
        noRecords.classList.add('hidden');
        if (recordsTableBody.parentElement) {
            recordsTableBody.parentElement.classList.remove('hidden');
        }

        recordsTableBody.innerHTML = userBookings.map(record => {
            const bookingPosition = getBookingPositionForRecord(record);
            return `
            <tr data-booking-id="${record.id}">
                <td>${record.doctor}</td>
                <td>${record.patientName}</td>
                <td>${record.patientEmail}</td>
                <td>${record.patientPhone}</td>
                <td>${formatDate(record.preferredDate)}</td>
                <td>${record.preferredTime}</td>
                <td>${formatConsultationType(record.consultationType)}</td>
                <td><span class="status-badge status-${record.status}">${record.status}</span></td>
                <td>${bookingPosition}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn-small view" onclick="viewBookingDetails('${record.id}')">
                            <i class="fas fa-eye"></i> View
                        </button>
                        ${record.status !== 'cancelled' ? `
                            <button class="action-btn-small reschedule" onclick="rescheduleBooking('${record.id}')">
                                <i class="fas fa-calendar-alt"></i> Reschedule
                            </button>
                            <button class="action-btn-small cancel" onclick="cancelBooking('${record.id}')">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        ` : `
                            <button class="action-btn-small restore" onclick="restoreBooking('${record.id}')">
                                <i class="fas fa-undo"></i> Restore
                            </button>
                        `}
                        <button class="action-btn-small delete" onclick="deleteBooking('${record.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `}).join('');
    }
}

// Format date for display
function formatDate(dateString) {
    if (!dateString) return 'Not set';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Format consultation type
function formatConsultationType(type) {
    const types = {
        'online': 'Online Video',
        'phone': 'Phone Call',
        'in-person': 'In-Person'
    };
    return types[type] || type;
}

// View Booking Details
function viewBookingDetails(bookingId) {
    const booking = bookingRecordsData.find(record => record.id === bookingId);
    if (booking) {
        showBookingDetailsModal(booking);
    }
}

// Show Booking Details Modal
function showBookingDetailsModal(booking) {
    const bookingPosition = getBookingPositionForRecord(booking);
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content record-details-modal">
            <div class="modal-header">
                <div class="emergency-icon">
                    <i class="fas fa-file-medical"></i>
                </div>
                <h2>Appointment Details - ${booking.doctor}</h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="record-details-content">
                <div class="detail-section">
                    <h4>Patient Information</h4>
                    <div class="detail-row">
                        <div class="detail-label">Full Name:</div>
                        <div class="detail-value">${booking.patientName}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Email:</div>
                        <div class="detail-value">${booking.patientEmail}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Phone:</div>
                        <div class="detail-value">${booking.patientPhone}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Date of Birth:</div>
                        <div class="detail-value">${booking.patientDOB || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Gender:</div>
                        <div class="detail-value">${booking.patientGender || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Address:</div>
                        <div class="detail-value">${booking.patientAddress || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Emergency Contact:</div>
                        <div class="detail-value">${booking.emergencyContact || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Medical History:</div>
                        <div class="detail-value">${booking.medicalHistory || 'Not provided'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Concern Description:</div>
                        <div class="detail-value">${booking.concernDescription || 'Not provided'}</div>
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4>Appointment Details</h4>
                    <div class="detail-row">
                        <div class="detail-label">Doctor:</div>
                        <div class="detail-value">${booking.doctor}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Consultation Type:</div>
                        <div class="detail-value">${formatConsultationType(booking.consultationType)}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Preferred Date:</div>
                        <div class="detail-value">${formatDate(booking.preferredDate)}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Preferred Time:</div>
                        <div class="detail-value">${booking.preferredTime}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Booking Position:</div>
                        <div class="detail-value">${bookingPosition}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Appointment Notes:</div>
                        <div class="detail-value">${booking.appointmentNotes || 'No additional notes'}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Status:</div>
                        <div class="detail-value"><span class="status-badge status-${booking.status}">${booking.status}</span></div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Booking Date:</div>
                        <div class="detail-value">${formatDate(booking.bookingDate)}</div>
                    </div>
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-danger" onclick="deleteBooking('${booking.id}'); this.closest('.modal').remove();">
                    <i class="fas fa-trash"></i> Delete Permanently
                </button>
                <button class="btn" onclick="this.closest('.modal').remove()">Close</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Reschedule Booking
function rescheduleBooking(bookingId) {
    const booking = bookingRecordsData.find(record => record.id === bookingId);
    if (booking) {
        currentDoctor = booking.doctor;
        selectedDoctorName.textContent = currentDoctor;

        // Store current patient info for pre-filling
        currentPatientInfo = {
            name: booking.patientName,
            email: booking.patientEmail,
            phone: booking.patientPhone,
            dob: booking.patientDOB,
            gender: booking.patientGender,
            address: booking.patientAddress,
            emergencyContact: booking.emergencyContact,
            medicalHistory: booking.medicalHistory,
            concernDescription: booking.concernDescription
        };

        // Pre-fill patient info
        document.getElementById('patientName').value = booking.patientName;
        document.getElementById('patientEmail').value = booking.patientEmail;
        document.getElementById('patientPhone').value = booking.patientPhone;
        document.getElementById('patientDOB').value = booking.patientDOB;
        document.getElementById('patientGender').value = booking.patientGender;
        document.getElementById('patientAddress').value = booking.patientAddress;
        document.getElementById('emergencyContact').value = booking.emergencyContact;
        document.getElementById('medicalHistory').value = booking.medicalHistory;
        document.getElementById('concernDescription').value = booking.concernDescription;

        // Pre-fill appointment details
        document.getElementById('consultationType').value = booking.consultationType;
        document.getElementById('preferredDate').value = booking.preferredDate;
        document.getElementById('preferredTime').value = booking.preferredTime;
        document.getElementById('appointmentNotes').value = booking.appointmentNotes;

        // Show appointment form directly
        patientInfoForm.classList.add('hidden');
        appointmentForm.classList.remove('hidden');

        showNotification('Please update your appointment details for rescheduling');
    }
}

// Cancel Booking (Mark as cancelled but keep in records)
function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this appointment? You can restore it later.')) {
        // Update the booking status to cancelled
        bookingRecordsData = bookingRecordsData.map(record => {
            if (record.id === bookingId) {
                return { ...record, status: 'cancelled' };
            }
            return record;
        });

        // Save to localStorage
        localStorage.setItem('bookingRecords', JSON.stringify(bookingRecordsData));

        // Update the table immediately
        updateBookingTable();

        showNotification('Appointment cancelled successfully');
    }
}

// Delete Booking (Permanently remove from records)
function deleteBooking(bookingId) {
    if (confirm('Are you sure you want to permanently delete this booking? This action cannot be undone.')) {
        // Remove the booking from the array
        bookingRecordsData = bookingRecordsData.filter(record => record.id !== bookingId);

        // Save to localStorage
        localStorage.setItem('bookingRecords', JSON.stringify(bookingRecordsData));

        // Update the table immediately
        updateBookingTable();

        showNotification('Booking deleted permanently');
    }
}

// Restore Booking (Change status from cancelled to pending)
function restoreBooking(bookingId) {
    if (confirm('Are you sure you want to restore this appointment?')) {
        // Update the booking status to pending
        bookingRecordsData = bookingRecordsData.map(record => {
            if (record.id === bookingId) {
                return { ...record, status: 'pending' };
            }
            return record;
        });

        // Save to localStorage
        localStorage.setItem('bookingRecords', JSON.stringify(bookingRecordsData));

        // Update the table immediately
        updateBookingTable();

        showNotification('Appointment restored successfully');
    }
}

// Update booking table in real-time
function updateBookingTable() {
    if (!currentUser) {
        recordsTableBody.innerHTML = '';
        noRecords.classList.remove('hidden');
        if (recordsTableBody.parentElement) {
            recordsTableBody.parentElement.classList.add('hidden');
        }
        return;
    }

    const userBookings = bookingRecordsData.filter(record =>
        record.patientEmail === currentUser.email
    );

    if (userBookings.length === 0) {
        recordsTableBody.innerHTML = '';
        noRecords.classList.remove('hidden');
        if (recordsTableBody.parentElement) {
            recordsTableBody.parentElement.classList.add('hidden');
        }
    } else {
        noRecords.classList.add('hidden');
        if (recordsTableBody.parentElement) {
            recordsTableBody.parentElement.classList.remove('hidden');
        }

        recordsTableBody.innerHTML = userBookings.map(record => {
            const bookingPosition = getBookingPositionForRecord(record);
            return `
            <tr data-booking-id="${record.id}">
                <td>${record.doctor}</td>
                <td>${record.patientName}</td>
                <td>${record.patientEmail}</td>
                <td>${record.patientPhone}</td>
                <td>${formatDate(record.preferredDate)}</td>
                <td>${record.preferredTime}</td>
                <td>${formatConsultationType(record.consultationType)}</td>
                <td><span class="status-badge status-${record.status}">${record.status}</span></td>
                <td>${bookingPosition}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn-small view" onclick="viewBookingDetails('${record.id}')">
                            <i class="fas fa-eye"></i> View
                        </button>
                        ${record.status !== 'cancelled' ? `
                            <button class="action-btn-small reschedule" onclick="rescheduleBooking('${record.id}')">
                                <i class="fas fa-calendar-alt"></i> Reschedule
                            </button>
                            <button class="action-btn-small cancel" onclick="cancelBooking('${record.id}')">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        ` : `
                            <button class="action-btn-small restore" onclick="restoreBooking('${record.id}')">
                                <i class="fas fa-undo"></i> Restore
                            </button>
                        `}
                        <button class="action-btn-small delete" onclick="deleteBooking('${record.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </td>
            </tr>
        `}).join('');
    }
}

// Check booking limit for a specific date and doctor
function checkBookingLimit(date) {
    const bookingsForDate = bookingRecordsData.filter(record => 
        record.doctor === currentDoctor && 
        record.preferredDate === date && 
        record.status !== 'cancelled'
    );
    return bookingsForDate.length < bookingLimitPerDay;
}

// Check for duplicate booking
function checkDuplicateBooking(email, doctor, date) {
    return bookingRecordsData.some(record => 
        record.patientEmail === email && 
        record.doctor === doctor && 
        record.preferredDate === date && 
        record.status !== 'cancelled'
    );
}

// Get booking position for the day
function getBookingPosition(date, doctor) {
    const bookingsForDate = bookingRecordsData.filter(record => 
        record.doctor === doctor && 
        record.preferredDate === date && 
        record.status !== 'cancelled'
    );
    return bookingsForDate.length + 1;
}

// Get booking position for a specific record
function getBookingPositionForRecord(record) {
    if (record.status === 'cancelled') return '-';
    
    const bookingsForDate = bookingRecordsData.filter(r => 
        r.doctor === record.doctor && 
        r.preferredDate === record.preferredDate && 
        r.status !== 'cancelled'
    ).sort((a, b) => a.timestamp - b.timestamp);
    
    const position = bookingsForDate.findIndex(r => r.id === record.id) + 1;
    return position > 0 ? `${position}/10` : '-';
}

// Update doctor availability display
function updateDoctorAvailability() {
    const doctors = ['Dr. Sarah Johnson', 'Dr. Michael Chen', 'Dr. Emily Rodriguez'];
    const today = new Date().toISOString().split('T')[0];
    
    doctors.forEach(doctor => {
        const bookingsToday = bookingRecordsData.filter(record => 
            record.doctor === doctor && 
            record.preferredDate === today && 
            record.status !== 'cancelled'
        ).length;
        
        const availabilityElement = document.querySelector(`[data-doctor="${doctor}"]`).closest('.doctor-card').querySelector('.availability');
        if (availabilityElement) {
            const remainingSlots = bookingLimitPerDay - bookingsToday;
            
            if (remainingSlots <= 0) {
                availabilityElement.textContent = 'Fully Booked Today';
                availabilityElement.className = 'availability full';
            } else if (remainingSlots <= 2) {
                availabilityElement.textContent = `Only ${remainingSlots} slots left`;
                availabilityElement.className = 'availability limited';
            } else {
                availabilityElement.textContent = 'Available Today';
                availabilityElement.className = 'availability available';
            }
        }
    });
}

// Login Handler
function handleLogin() {
    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();

    if (!email || !password) {
        showNotification('Please enter both email and password');
        return;
    }

    currentUser = {
        name: email.split('@')[0],
        email: email
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    showMainApp();
    showNotification('Login successful!');

    // Update booking records to match current user's email
    updateRecordsForCurrentUser();
}

// Update booking records to match current user
function updateRecordsForCurrentUser() {
    if (!currentUser) return;

    // Update sample data to match current user's email
    bookingRecordsData.forEach(record => {
        if (record.patientEmail.includes('@example.com')) {
            record.patientEmail = currentUser.email;
        }
    });

    localStorage.setItem('bookingRecords', JSON.stringify(bookingRecordsData));
    loadBookingRecords();
}

// Signup Handler
function handleSignup(e) {
    e.preventDefault();
    showNotification('Signup functionality would be implemented here');
}

// Logout Handler
function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    loginEmail.value = '';
    loginPassword.value = '';
    showSection(loginPage);
    showNotification('You have been logged out');
}

// Show Main Application
function showMainApp() {
    loginPage.classList.add('hidden');
    mainApp.classList.remove('hidden');
    userInfo.classList.remove('hidden');

    if (currentUser) {
        userName.textContent = currentUser.name;
        dashboardUserName.textContent = currentUser.name;
    }

    showSection(dashboard);
}

// Show Section
function showSection(section) {
    dashboard.classList.add('hidden');
    aiPath.classList.add('hidden');
    doctorPath.classList.add('hidden');

    section.classList.remove('hidden');

    if (section === doctorPath) {
        toggleView('doctors');
        patientInfoForm.classList.add('hidden');
        appointmentForm.classList.add('hidden');
        resetForms();
        updateDoctorAvailability();
    }
}

// Handle Patient Info Submit
function handlePatientInfoSubmit() {
    const patientName = document.getElementById('patientName').value;
    const patientEmail = document.getElementById('patientEmail').value;
    const patientPhone = document.getElementById('patientPhone').value;

    if (!patientName || !patientEmail || !patientPhone) {
        showNotification('Please fill in all required fields (Name, Email, Phone)');
        return;
    }

    // Store patient info
    currentPatientInfo = {
        name: patientName,
        email: patientEmail,
        phone: patientPhone,
        dob: document.getElementById('patientDOB').value,
        gender: document.getElementById('patientGender').value,
        address: document.getElementById('patientAddress').value,
        emergencyContact: document.getElementById('emergencyContact').value,
        medicalHistory: document.getElementById('medicalHistory').value,
        concernDescription: document.getElementById('concernDescription').value
    };

    patientInfoForm.classList.add('hidden');
    appointmentForm.classList.remove('hidden');
    showNotification('Patient information saved');
}

// Handle Appointment Request with 10-person limit
function handleAppointmentRequest() {
    const preferredDate = document.getElementById('preferredDate').value;
    const preferredTime = document.getElementById('preferredTime').value;
    const consultationType = document.getElementById('consultationType').value;

    if (!preferredDate || !preferredTime) {
        showNotification('Please select both date and time for your appointment');
        return;
    }

    if (!currentPatientInfo) {
        showNotification('Please complete patient information first');
        return;
    }

    // Check booking limit for the selected date
    if (!checkBookingLimit(preferredDate)) {
        showNotification(`Sorry, ${currentDoctor} is fully booked for ${formatDate(preferredDate)}. Maximum 10 bookings per day.`);
        return;
    }

    // Check if patient already has a booking with this doctor on the same date
    if (checkDuplicateBooking(currentPatientInfo.email, currentDoctor, preferredDate)) {
        showNotification('You already have a booking with this doctor on the selected date.');
        return;
    }

    // Create booking record with ALL data from both forms
    const bookingRecord = {
        id: generateBookingId(),
        doctor: currentDoctor,

        // Patient Information Data
        patientName: currentPatientInfo.name,
        patientEmail: currentPatientInfo.email,
        patientPhone: currentPatientInfo.phone,
        patientDOB: currentPatientInfo.dob,
        patientGender: currentPatientInfo.gender,
        patientAddress: currentPatientInfo.address,
        emergencyContact: currentPatientInfo.emergencyContact,
        medicalHistory: currentPatientInfo.medicalHistory,
        concernDescription: currentPatientInfo.concernDescription,

        // Appointment Data
        consultationType: consultationType,
        preferredDate: preferredDate,
        preferredTime: preferredTime,
        appointmentNotes: document.getElementById('appointmentNotes').value,

        // System Data
        status: 'pending',
        bookingDate: new Date().toISOString().split('T')[0],
        bookingTime: new Date().toLocaleTimeString(),
        timestamp: new Date().getTime()
    };

    // Add to records
    bookingRecordsData.push(bookingRecord);
    localStorage.setItem('bookingRecords', JSON.stringify(bookingRecordsData));

    const bookingPosition = getBookingPosition(preferredDate, currentDoctor);
    showNotification(`Appointment request sent to ${currentDoctor}. You are booking ${bookingPosition} of 10 for this date.`);

    // Reset and go back to dashboard
    resetForms();
    appointmentForm.classList.add('hidden');

    // If we're in records view, update the table immediately
    if (!bookingRecords.classList.contains('hidden')) {
        updateBookingTable();
    }

    showSection(dashboard);
}

// Generate unique booking ID
function generateBookingId() {
    return 'BK' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

// AI Chat Functions
function sendUserMessage() {
    const message = userInput.value.trim();

    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');

    // Clear input
    userInput.value = '';

    // Simulate AI response after a short delay
    setTimeout(() => {
        const response = generateAIResponse(message);
        addMessageToChat(response, 'bot');
    }, 1000);
}

function addMessageToChat(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('message-avatar');

    const mickeyFace = document.createElement('div');
    mickeyFace.classList.add('mickey-face', 'small');

    const faceCircle = document.createElement('div');
    faceCircle.classList.add('face-circle');

    const leftEye = document.createElement('div');
    leftEye.classList.add('eye', 'left-eye');

    const rightEye = document.createElement('div');
    rightEye.classList.add('eye', 'right-eye');

    const smile = document.createElement('div');
    smile.classList.add('smile');

    faceCircle.appendChild(leftEye);
    faceCircle.appendChild(rightEye);
    faceCircle.appendChild(smile);
    mickeyFace.appendChild(faceCircle);
    avatarDiv.appendChild(mickeyFace);

    const messageContent = document.createElement('div');
    messageContent.classList.add('message-content');

    const messageText = document.createElement('div');
    messageText.classList.add('message-text');
    messageText.textContent = message;

    const messageTime = document.createElement('div');
    messageTime.classList.add('message-time');
    messageTime.textContent = getCurrentTime();

    messageContent.appendChild(messageText);
    messageContent.appendChild(messageTime);

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(messageContent);

    chatMessages.appendChild(messageDiv);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();

    // Simple response logic based on keywords
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
        return "I understand that you're feeling anxious. Try taking a few deep breaths - inhale for 4 seconds, hold for 4, and exhale for 6. This can help calm your nervous system. Would you like to try a guided breathing exercise?";
    } else if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down')) {
        return "I'm sorry to hear you're feeling this way. Remember that it's okay to not be okay sometimes. Have you considered talking to someone you trust about how you're feeling? Even small steps like getting outside for a walk can sometimes help shift your mood.";
    } else if (lowerMessage.includes('stress') || lowerMessage.includes('stressed')) {
        return "Stress can feel overwhelming. Try breaking down what's bothering you into smaller, manageable pieces. Prioritize what needs immediate attention and what can wait. Remember to take regular breaks - even 5 minutes of quiet breathing can make a difference.";
    } else if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
        return "Sleep issues can really impact your wellbeing. Try establishing a consistent bedtime routine - no screens an hour before bed, a warm drink, and some light reading. If this persists, it might be helpful to speak with a healthcare professional.";
    } else if (lowerMessage.includes('angry') || lowerMessage.includes('anger')) {
        return "Anger is a normal emotion, but it can be challenging to manage. When you feel anger rising, try counting to 10 slowly or removing yourself from the situation temporarily. Physical activity like walking or stretching can also help release that energy in a healthy way.";
    } else {
        // Default empathetic responses
        const responses = [
            "Thank you for sharing that with me. How has that been affecting your daily life?",
            "I appreciate you opening up about this. What would be most helpful for you right now?",
            "That sounds difficult. Would you like to explore some coping strategies together?",
            "I'm here to listen. Can you tell me more about what you're experiencing?",
            "It takes courage to talk about these things. How long have you been feeling this way?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

function clearChatMessages() {
    // Keep only the welcome message
    const welcomeMessage = chatMessages.querySelector('.welcome-message');
    chatMessages.innerHTML = '';
    if (welcomeMessage) {
        chatMessages.appendChild(welcomeMessage);
    }
    showNotification('Chat cleared');
}

function exportChatHistory() {
    showNotification('Chat export functionality would be implemented here');
}

function initVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = function (event) {
            const transcript = event.results[0][0].transcript;
            userInput.value = transcript;
            hideVoiceStatus();
        };

        recognition.onerror = function (event) {
            console.error('Speech recognition error', event.error);
            hideVoiceStatus();
            showNotification('Voice recognition failed. Please try again.');
        };

        recognition.onend = function () {
            hideVoiceStatus();
        };
    } else {
        voiceInput.style.display = 'none';
    }
}

function toggleVoiceRecognition() {
    if (!recognition) {
        showNotification('Voice recognition is not supported in your browser');
        return;
    }

    if (voiceStatus.classList.contains('hidden')) {
        recognition.start();
        showVoiceStatus();
    } else {
        recognition.stop();
        hideVoiceStatus();
    }
}

function showVoiceStatus() {
    voiceStatus.classList.remove('hidden');
}

function hideVoiceStatus() {
    voiceStatus.classList.add('hidden');
}

function showMoodSelector() {
    showNotification('Mood selector would open here');
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function showEmergencyModal() {
    emergencyModal.classList.remove('hidden');
}

function hideEmergencyModal() {
    emergencyModal.classList.add('hidden');
}

function showNotification(message) {
    const notificationMessage = document.getElementById('notificationMessage');
    notificationMessage.textContent = message;

    notification.classList.remove('hidden');

    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}