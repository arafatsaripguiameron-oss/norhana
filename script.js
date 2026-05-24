const loginForm = document.getElementById('loginForm');
if (loginForm) {
   const togglePassword = document.getElementById('togglePassword');
   const passwordInput = document.getElementById('password');

   togglePassword.addEventListener('click', () => {
   const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
   passwordInput.setAttribute('type', type);

   const icon = togglePassword.querySelector('i');
   icon.classList.toggle('fa-eye');
   icon.classList.toggle('fa-eye-slash');
});

   const forgotPasswordLink = document.querySelector('.forgot-password a');
   forgotPasswordLink.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Password reset link sent to your registered email! (This is a demo action)');
   });

   loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const errorMsg = document.getElementById('errorMsg');
      
      const validUsername = "Norhana Sulaiman";
      const validPassword = "norhana";
      
      if (username === validUsername && password === validPassword) {
         window.location.href = "portfolio.html";
      } else {
         errorMsg.style.display = "block";
         errorMsg.textContent = "Invalid login! try again.";

         setTimeout(() => {
            errorMsg.style.display = "none";
         }, 3000);
      }
   });
}

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
   logoutBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to logout?')) {
         window.location.href = "index.html";
      }
   });
}

const navLinks = document.querySelectorAll('.nav-link');
if (navLinks.length > 0) {

   document.getElementById('about').classList.add('active');
   navLinks[0].classList.add('active');

   navLinks.forEach(link => {
      link.addEventListener('click', () => {

         navLinks.forEach(l => l.classList.remove('active'));

         link.classList.add('active');

         document.querySelectorAll('.profile-section, .section').forEach(section => {
            section.classList.remove('active');
         });

         const targetId = link.getAttribute('data-target');
         document.getElementById(targetId).classList.add('active');
      });
   });
}