// Gulf View Pools LLC interactions
// Navigation styling and back-to-top control
const nav = document.getElementById('mainNav');
const backTop = document.getElementById('backTop');
const onScroll = () => {
nav.classList.toggle('scrolled', window.scrollY > 30);
backTop.classList.toggle('show', window.scrollY > 500);
};
window.addEventListener('scroll', onScroll, {passive:true});
backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
document.getElementById('year').textContent = new Date().getFullYear();

// Close the mobile navigation after a visitor selects a section
document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(link => {
link.addEventListener('click', () => {
const menu = document.getElementById('navMenu');
if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
});
});

// Demo estimate form: opens a prefilled email. Connect a backend before launch.
document.getElementById('estimateForm').addEventListener('submit', function(event){
event.preventDefault();
const data = new FormData(this);
const subject = encodeURIComponent('Pool Estimate Request - Gulf View Pools LLC');
const body = encodeURIComponent(
`Name: ${data.get('name')}\nPhone: ${data.get('phone') || 'Not provided'}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nProject details:\n${data.get('message') || 'No additional details provided.'}`
);
// Replace this placeholder with your preferred business email address.
window.location.href = `mailto:sales@gulfviewpoolsllc.com?subject=${subject}&body=${body}`;
});