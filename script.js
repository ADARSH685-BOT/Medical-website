// ===== MOBILE MENU TOGGLE =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ===== SCROLL TO TOP BUTTON =====
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== APPOINTMENT FORM HANDLING =====
const appointmentForm = document.getElementById('appointmentForm');

appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        patientName: document.getElementById('patientName').value,
        mobile: document.getElementById('mobile').value,
        email: document.getElementById('email').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        department: document.getElementById('department').value,
        problem: document.getElementById('problem').value,
        submittedAt: new Date().toLocaleString()
    };

    // Validate mobile number (basic validation)
    const mobilePattern = /^[0-9]{10,15}$/;
    if (!mobilePattern.test(formData.mobile)) {
        alert('Please enter a valid mobile number (10-15 digits)');
        return;
    }

    // Validate date (should be today or future date)
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert('Please select today or a future date');
        return;
    }

    // Get existing appointments from localStorage
    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    
    // Add new appointment
    appointments.push(formData);
    
    // Save to localStorage
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Show success message
    alert(`✅ Appointment Booked Successfully!\n\nName: ${formData.patientName}\nDate: ${formData.date}\nTime: ${formData.time}\nDepartment: ${formData.department}\n\nWe will contact you shortly to confirm your appointment.`);
    
    // Reset form
    appointmentForm.reset();
    
    // Log to console (for testing)
    console.log('Appointment saved:', formData);
    console.log('All appointments:', appointments);
});

// ===== CONTACT FORM HANDLING =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const contactData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value,
        submittedAt: new Date().toLocaleString()
    };
    
    // Get existing messages from localStorage
    let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
    
    // Add new message
    messages.push(contactData);
    
    // Save to localStorage
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    
    // Show success message
    alert(`✅ Message Sent Successfully!\n\nThank you ${contactData.name}!\nWe have received your message and will get back to you soon.`);
    
    // Reset form
    contactForm.reset();
    
    // Log to console (for testing)
    console.log('Contact message saved:', contactData);
});

// ===== NEWSLETTER FORM HANDLING =====
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // Get existing subscribers from localStorage
        let subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers')) || [];
        
        // Check if already subscribed
        if (subscribers.includes(email)) {
            alert('📧 You are already subscribed to our newsletter!');
            return;
        }
        
        // Add new subscriber
        subscribers.push(email);
        
        // Save to localStorage
        localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
        
        // Show success message
        alert(`✅ Successfully Subscribed!\n\nThank you for subscribing to our newsletter!\nYou'll receive updates at: ${email}`);
        
        // Reset form
        newsletterForm.reset();
        
        // Log to console (for testing)
        console.log('New subscriber:', email);
        console.log('All subscribers:', subscribers);
    });
}

// ===== BOOK NOW BUTTONS (DOCTORS SECTION) =====
document.addEventListener('DOMContentLoaded', () => {
    const bookButtons = document.querySelectorAll('.btn-book-now');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            // Smooth scroll to appointment section
            const appointmentSection = document.getElementById('appointment');
            if (appointmentSection) {
                appointmentSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ===== SERVICE LEARN MORE BUTTONS =====
document.addEventListener('DOMContentLoaded', () => {
    const serviceButtons = document.querySelectorAll('.btn-service');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const serviceName = button.closest('.service-card-modern').querySelector('h3').textContent;
            alert(`📋 ${serviceName} Service\n\nFor more information about our ${serviceName} services, please:\n\n• Call us: +1 (555) 123-4567\n• Email: info@medify.com\n• Or book an appointment to speak with our specialists`);
        });
    });
});

// ===== LOGIN BUTTON =====
document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.querySelector('.btn-login');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('🔐 Login Feature\n\nThe login system is coming soon!\n\nFor now, you can:\n• Book appointments\n• Contact us\n• Subscribe to newsletter');
        });
    }
});

// ===== REGISTER BUTTON =====
document.addEventListener('DOMContentLoaded', () => {
    const registerBtn = document.querySelector('.btn-register');
    
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            alert('📝 Register Feature\n\nThe registration system is coming soon!\n\nFor now, you can:\n• Book appointments\n• Contact us\n• Subscribe to newsletter');
        });
    }
});

// ===== SET MINIMUM DATE FOR APPOINTMENT =====
// This prevents users from selecting past dates
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// ===== CONSOLE LOG FOR TESTING =====
console.log('╔════════════════════════════════════════════╗');
console.log('║   Medify Hospital Website                 ║');
console.log('║   Owner: ADARSH KUMAR                     ║');
console.log('║   Status: ✅ All Systems Operational      ║');
console.log('╚════════════════════════════════════════════╝');
console.log('');
console.log('👨‍💼 Website Owner: Adarsh Kumar');
console.log('🏥 Modern Medical Template Active ✨');
console.log('📅 Year: 2024');
console.log('');
console.log('📊 View Saved Data:');
console.log('→ Appointments: localStorage.getItem("appointments")');
console.log('→ Messages: localStorage.getItem("contactMessages")');
console.log('→ Subscribers: localStorage.getItem("newsletterSubscribers")');
