
document.querySelectorAll('nav a').forEach(function(link) {
  link.addEventListener('click', function(event) {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const targetElement = document.querySelector(targetId);
  
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      history.pushState(null, '', targetId);
    }
  });
});
document.getElementById('send').addEventListener('click', function() {
  const userName = document.getElementById('name').value.trim();
  const userEmail = document.getElementById('email').value.trim();
  const userMessage = document.getElementById('message').value.trim();
  if (!userName || !userEmail || !userMessage) {
    alert('Please fill out all fields.');
    return;  // Exit the function early.
  }
  alert('Thank you, ' + (userName.split(' ')[0] || 'there') + '! Your message has been sent.');

  document.getElementById('contact-form').reset();

});