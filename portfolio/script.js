const cards = document.querySelectorAll('.project-card');
cards.forEach((card)=> {

    card.addEventListener('click',()=>{
    card.forEach(c => c.classList.remove('active'));
    card.classList.toggle('active');
    });
});