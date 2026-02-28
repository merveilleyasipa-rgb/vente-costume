//definir la largeur de la slidebar a 100vw et faire un over flow hidden

function openNav(){
    document.getElementById("mysidebar").style.width="100vw";
    document.querySelector("body").style.overflow="hidden";
}

//definir la largeur de la slidebar a 0 et faire un over flow auto


function closeNav(){
    document.getElementById("mysidebar").style.width="o";
    document.querySelector("body").style.overflow="auto";
}