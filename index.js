document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const subject = e.target.subject.value;
    const message = e.target.message.value;
    
    localStorage.setItem('contactName', name);
    localStorage.setItem('contactEmail', email);
    localStorage.setItem('contactSubject', subject);
    localStorage.setItem('contactMessage', message);
    

    window.location.href = 'thankyou.html';
});