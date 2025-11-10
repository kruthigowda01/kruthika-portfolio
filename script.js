(function() {

  const yearEls = document.querySelectorAll('[id^="year"]');
  yearEls.forEach(el => el.textContent = new Date().getFullYear());
  window.handleContact = function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email) {
      alert("Please fill in your name and email before sending.");
      return;
    }

    alert(`Thank you, ${name}! Your message has been recorded successfully.`);
    event.target.reset();
  };
})();
