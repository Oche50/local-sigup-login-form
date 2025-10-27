let form=document.getElementById('login-form')
let userName=document.getElementById('username')
let password=document.getElementById('password')
let button=document.getElementById('login-btn')
let message=document.getElementById('message')

form.addEventListener('submit',function(e){
    e.preventDefault()

// get input values
let usernameInput=userName.value.trim()
let passwordInput=password.value.trim()

// if inputs are empty show error message
if (usernameInput ==='' || passwordInput ===''){
    message.style.color='red'
    message.textContent='Username and Password are required.'
    return
}
// get username and password from local storage
let users=JSON.parse(localStorage.getItem('users')) || []

// check if user exists
let validUser=users.find(
    function(user){
        return user.userName===usernameInput && user.password===passwordInput
    }
)

if (validUser){
    message.style.color='green'
    message.textContent='Login successful!'
}else{
    message.style.color='red'
    message.textContent='Invalid username or password.'
}
form.reset()
})