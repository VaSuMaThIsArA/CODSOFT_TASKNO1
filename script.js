let menuIcon = document.querySelector(
    '#menu-icon');
let navbar = document.querySelector('.navbar');
menuIcon.onclick =()=>{
    menuIcon.classlist.toggle('bx-x')
    navbar.classlist.toggler('active');
}
