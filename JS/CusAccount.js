// Sidebar navigation buttons
const menuButtons = document.querySelectorAll('.account-menu .menu-btn');
const contentSections = {
    'profile': document.getElementById('profile-content'),
    'orders': document.getElementById('orders-content'),
    'favorites': document.getElementById('favorites-content'),
    'addresses': document.getElementById('addresses-content'),
    'password': document.getElementById('password-content'),
    'payments': document.getElementById('payments-content'),
    'notifications': document.getElementById('notifications-content')
};

// Show profile by default
contentSections.profile.style.display = 'block';

menuButtons.forEach(button => {
    button.addEventListener('click', function () {
        // Logout button special case
        if (this.classList.contains('logout-btn')) {
            if (confirm("Are you sure you want to logout?")) {
                window.location.href = "index.html"; // redirect to home or login
            }
            return;
        }

        // Remove active class
        menuButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        this.classList.add('active');

        // Hide all content
        for (const key in contentSections) {
            if (contentSections[key]) {
                contentSections[key].style.display = 'none';
            }
        }

        // Show selected section
        const target = this.getAttribute('data-target');
        if (contentSections[target]) {
            contentSections[target].style.display = 'block';
        }
    });
});

// Navigation for account sections
document.addEventListener('DOMContentLoaded', function() {
    const menuLinks = document.querySelectorAll('.account-menu a[data-target]');
    const contentSections = {
        'profile': document.getElementById('profile-content'),
        'orders': document.getElementById('orders-content'),
        'favorites': document.getElementById('favorites-content'),
        'addresses': document.getElementById('addresses-content'),
        'password': document.getElementById('password-content'),
        'payments': document.getElementById('payments-content'),
        'notifications': document.getElementById('notifications-content')
    };
            
    // Show profile by default
    contentSections.profile.style.display = 'block';
            
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
                    
            // Remove active class from all links
            menuLinks.forEach(item => item.classList.remove('active'));
                    
            // Add active class to clicked link
            this.classList.add('active');
                    
            // Hide all content sections
            for (const key in contentSections) {
                if (contentSections[key]) {
                    contentSections[key].style.display = 'none';
                }
            }
                    
            // Show the selected section
            const target = this.getAttribute('data-target');
            if (contentSections[target]) {
                contentSections[target].style.display = 'block';
            }
        });
});
            
// Profile edit functionality
const editProfileBtn = document.getElementById('edit-profile-btn');
const saveProfileBtn = document.getElementById('save-profile-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const profileInputs = document.querySelectorAll('#profile-form input');
            
editProfileBtn.addEventListener('click', function() {
    profileInputs.forEach(input => input.readOnly = false);
    editProfileBtn.style.display = 'none';
    saveProfileBtn.style.display = 'inline-block';
    cancelEditBtn.style.display = 'inline-block';
});
            
cancelEditBtn.addEventListener('click', function() {
    profileInputs.forEach(input => {
        input.readOnly = true;
    // Reset values to original (in a real app, you'd fetch from server)
    if (input.id === 'firstName') input.value = 'John';
    if (input.id === 'lastName') input.value = 'Smith';
    if (input.id === 'email') input.value = 'john.smith@example.com';
    if (input.id === 'phone') input.value = '(555) 123-4567';
    if (input.id === 'birthdate') input.value = '1990-05-15';
});
editProfileBtn.style.display = 'inline-block';
saveProfileBtn.style.display = 'none';
cancelEditBtn.style.display = 'none';
});
            
document.getElementById('profile-form').addEventListener('submit', function(e) {
    e.preventDefault();
    profileInputs.forEach(input => input.readOnly = true);
    editProfileBtn.style.display = 'inline-block';
    saveProfileBtn.style.display = 'none';
    cancelEditBtn.style.display = 'none';
    alert('Profile updated successfully!');
});
            
// Password strength indicator
const newPasswordInput = document.getElementById('new-password');
const strengthBar = document.getElementById('password-strength-bar');
const strengthFeedback = document.getElementById('password-feedback');
            
newPasswordInput.addEventListener('input', function() {
    const password = this.value;
    let strength = 0;
    let feedback = '';
                
    if (password.length > 0) {
        if (password.length < 6) {
            strength = 1;
            feedback = 'Weak: Too short';
        } else if (password.length < 10) {
            strength = 2;
            feedback = 'Medium: Could be stronger';
        } else {
            // Check for complexity
            const hasUpperCase = /[A-Z]/.test(password);
            const hasLowerCase = /[a-z]/.test(password);
            const hasNumbers = /\d/.test(password);
            const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
                        
            let complexity = 0;
            if (hasUpperCase) complexity++;
            if (hasLowerCase) complexity++;
            if (hasNumbers) complexity++;
            if (hasSpecial) complexity++;
                        
            if (complexity < 2) {
                strength = 2;
                feedback = 'Medium: Add more character types';
            } else if (complexity < 4) {
                strength = 3;
                feedback = 'Strong: Good password';
            } else {
                strength = 4;
                feedback = 'Very Strong: Excellent password';
            }
        }
    }
                
    // Update strength bar
    strengthBar.className = 'password-strength-bar';
    if (strength === 1) {
        strengthBar.classList.add('strength-weak');
    } else if (strength === 2 || strength === 3) {
        strengthBar.classList.add('strength-medium');
    } else if (strength === 4) {
        strengthBar.classList.add('strength-strong');
    }
                
    // Update feedback text
    strengthFeedback.textContent = feedback;
    if (strength === 1) {
        strengthFeedback.style.color = 'var(--error)';
    } else if (strength === 2 || strength === 3) {
        strengthFeedback.style.color = 'var(--warning)';
    } else if (strength === 4) {
        strengthFeedback.style.color = 'var(--success)';
    }
});
            
// Password confirmation check
const confirmPasswordInput = document.getElementById('confirm-password');
const passwordMatch = document.getElementById('password-match');
            
confirmPasswordInput.addEventListener('input', function() {
    const newPassword = newPasswordInput.value;
    const confirmPassword = this.value;
                
    if (confirmPassword.length > 0) {
        if (newPassword === confirmPassword) {
            passwordMatch.textContent = 'Passwords match';
            passwordMatch.style.color = 'var(--success)';
        } else {
            passwordMatch.textContent = 'Passwords do not match';
            passwordMatch.style.color = 'var(--error)';
        }
    } else {
        passwordMatch.textContent = '';
    }
});
            
// Form submission
document.getElementById('password-form').addEventListener('submit', function(e) {
    e.preventDefault();
                
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = newPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
                
    if (newPassword !== confirmPassword) {
        alert('Passwords do not match. Please confirm your new password.');
        return;
    }
                
    // Simulate password change
    alert('Password changed successfully!');
    this.reset();
    strengthBar.className = 'password-strength-bar';
    strengthFeedback.textContent = '';
    passwordMatch.textContent = '';
});
            
           
            
// Remove favorite buttons
document.querySelectorAll('.remove-favorite').forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.favorite-card');
        if (confirm('Remove this restaurant from your favorites?')) {
            card.style.opacity = '0';
            setTimeout(() => {
                card.remove();
        }, 300);
    }
    });
});
});