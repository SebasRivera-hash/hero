const btnChange = document.getElementById("dark-light")
const Body = document.getElementById("main-body")
const Nav = document.querySelectorAll("#navegation")
btnChange.addEventListener("click", () => {    
    if(btnChange){
        Body.style.background = "black"   
        Body.style.color = "white"   
        Nav.style.background = "white"   
        Nav.style.color = "black"
    }   
})