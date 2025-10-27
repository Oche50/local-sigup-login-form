let form=document.getElementById('signup-form')
let userName=document.getElementById('username')
let password=document.getElementById('password')
let button=document.getElementById('SignupBtn')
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

// create a user array
let user=JSON.parse(localStorage.getItem('users')) || []

// save new user to local storage
user.push({userName: usernameInput, password: passwordInput})
localStorage.setItem('users',JSON.stringify(user))

// show success message
message.style.color='green'
message.textContent='Signup successful!'

form.reset()

})
