
document.addEventListener('DOMContentLoaded', function(){

    eventListeners()

})



function eventListeners(){
    const mobileMenu = document.querySelector('.mobile-menu');
    mobileMenu?.addEventListener("click", navegacionResposive)
}

function navegacionResposive(){
    const navegacion = document.querySelector('.principal');
    
    if(navegacion?.classList.contains('mostrar')){
        navegacion.classList.remove('mostrar')
    }else{
        navegacion?.classList.add('mostrar')
    }
}