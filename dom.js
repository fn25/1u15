
const signupForm=document.getElementById("signupForm")
const loginForm=document.querySelector("#loginForm")
function CollectData(form){
    const dic={}
    const inputs=form.querySelectorAll('input')
    inputs.forEach(input =>{
        dic[input.id]=input.value
    });
    return dic
}
if(signupForm){
    signupForm.addEventListener('submit',(event)  =>{
        event.preventDefault();
        const formData=CollectData(signupForm)
        const errorMessage=signupForm.querySelector('.error-message');
        errorMessage.textContent=''
        if(formData.password !==formData.confirm_password){
            errorMessage.textContent="Parol yoki email mos kelmadi"
            errorMessage.style.color='red'
            return
        }
        const newUser={
            username:formData.username,
            lastname: formData.lastname,
            email: formData.email,
            password: formData.password
        }
        
        let storedUsers=JSON.parse(localStorage.getItem("users")) || [];
        storedUsers.push(newUser)
        localStorage.setItem("users",JSON.stringify(storedUsers))
        console.log("Mufaqqiyatlik qushildi",newUser)
     

        errorMessage.textContent="Royxatdan otish mufaqiyatlik yakunlandi"
        errorMessage.style.color='green';
        signupForm.reset();
    })
}
if(loginForm){
    loginForm.addEventListener('submit',(event) =>{
        event.preventDefault()
        const loginData=CollectData(loginForm)
        const errorMessage=loginForm.querySelector('.error-message');
        errorMessage.textContent=""
        let storedUsers=JSON.parse(localStorage.getItem("users")) || [];
        const userFound=storedUsers.find(user =>
            user.email===loginData.email && user.password ===loginData.password
        )
        if(userFound){
            errorMessage.textContent="Muvaffiqiyatli kirildi"
            errorMessage.style.color='green'
            loginForm.reset()
            console.log(userFound)
        }else{
            errorMessage.textContent="Email yoki parol xato!"
            errorMessage.style.color="red"
        }
    })
}
