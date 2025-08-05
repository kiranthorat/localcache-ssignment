console.log('Name:', localStorage.getItem('contactName'));
console.log('Email:', localStorage.getItem('contactEmail'));
console.log('Message:', localStorage.getItem('contactMessage'));
console.log('Subject:', localStorage.getItem('contactSubject'));
document.getElementById('contactName').textContent = localStorage.getItem('contactName') ;
// document.getElementById('contactEmail').textContent = localStorage.getItem('contactEmail') ;
// document.getElementById('contactMessage').textContent = localStorage.getItem('contactMessage') ;
document.getElementById('contactSubject').textContent = localStorage.getItem('contactSubject') ;
