let email = document.querySelector("#email")
let password = document.querySelector("#password")
let loginBtn = document.querySelector("#login-btn")
let rememberMe = document.querySelector("#rememberMe") 
let getEmail = localStorage.getItem("email")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if (email.value==="" || password.value===""){
        alert("please fill data")
    }else{
        if(email.value.trim() === getEmail && password.value.trim() === getPassword){

             
            if (rememberMe.checked) {
                localStorage.setItem("username", localStorage.getItem("firstname"))
                localStorage.setItem("rememberMe", "true")
            } else {
               
                sessionStorage.setItem("username", localStorage.getItem("firstname"))
                localStorage.removeItem("rememberMe")
            }

            setTimeout(() => {
                window.location = "index.html"
            },1000)
        }else {
            alert("email or password is wrong")
        }
    }
})