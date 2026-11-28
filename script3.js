window.addEventListener("scroll", function () {
    const header = document.querySelector("#header")

    header.classList.toggle("scrolled", window.scrollY > 50);

});

window.addEventListener("scroll", function () {
    const logo = document.querySelector("#img-logo")

    logo.classList.toggle("scrolled", window.scrollY > 50);

});

window.addEventListener("scroll", function () {
    const li = document.querySelectorAll("#header li")
    li.forEach(i => {
        i.classList.toggle("scrolled", window.scrollY > 50);
    })


});

const openButtons = document.querySelectorAll(".Open-modal");

openButtons.forEach(button => {
    button.addEventListener('mouseenter', ()=> {
        const modalid = button.getAttribute('data-modal');
        const modal = document.getElementById(modalid);
        
        modal.show();
    });
});

const closeButtons = document.querySelectorAll(".Open-modal");

closeButtons.forEach(button => {
    button.addEventListener('mouseleave', ()=> {
        const modalid = button.getAttribute('data-modal');
        const modal = document.getElementById(modalid);
        
        modal.close();
    });
});