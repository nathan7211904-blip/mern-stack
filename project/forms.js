const name = document.getElementById("name")
const gmail = document.querySelector(".gmail")
const password = document.querySelector(".pass")
const mobilenumber = document.querySelector(".number")
 
//  const nam = document.querySelector(".nam")

// console.log(document.getElementById("name"))
// console.log(document.getElementsByClassName("gmail"))
// console.log(document.getElementsByTagName("input"))
// console.log(document.querySelector(".gmail"))
//  const mail =document.querySelector(".mail")
//  const pasaw =document.querySelector(".pasaw")
//  const num =document.querySelector(".num")
//  const end=document.querySelector(".show")

   let p = document.createElement("p")
   let form= document.querySelector(".form-check")
    
    const nam=document.createElement("p")    
    const mail=document.createElement("p")    
    const pasaw =document.createElement("p")    
    const num=document.createElement("p")  


  
      
       
    
     
         


     

const button = document.getElementById("icon-btn")

button.addEventListener("click", () => {
    let namevalue = name.value
    let gmailvalue = gmail.value
    let passwordvalue = password.value
    let mobilenumbervalue = mobilenumber.value

    name.value=""
    gmail.value=""
    password.value=""
    mobilenumber.value=""    
        
   mail.remove()
   nam.remove()
  
    if(!validate(namevalue, gmailvalue, passwordvalue, mobilenumbervalue)){
      return;
    }
    
    
    form.append(p)
     p.innerHTML="login sucessfull"

    console.log(namevalue, gmailvalue, passwordvalue,mobilenumbervalue)
    const userDetails = {
      userName:namevalue,
      userMail: gmailvalue,
      userPassword: passwordvalue,
      UserNumber: mobilenumbervalue
    }
    localStorage.setItem("userDetails", JSON.stringify(userDetails));
    sessionStorage.setItem("user", JSON.stringify(userDetails));

    console.log(JSON.parse(localStorage.getItem("userDetails")))
    console.log(JSON.parse(sessionStorage.getItem("user")))
    
})

 document.body.addEventListener("keyup", (e) => {
   
    if(e.key === 'Enter'){
      console.log(e.key, "key")
    let namevalue = name.value
    let gmailvalue = gmail.value
    let passwordvalue = password.value
    let mobilenumbervalue = mobilenumber.value

    name.value=""
    gmail.value=""
    password.value=""
    mobilenumber.value=""    
        
   mail.remove()
   nam.remove()
  
    if(!validate(namevalue, gmailvalue, passwordvalue, mobilenumbervalue)){
      return;
    }
    
    
    form.append(p)
     p.innerHTML="login sucessfull"

    console.log(namevalue, gmailvalue, passwordvalue,mobilenumbervalue)
    const userDetails = {
      userName:namevalue,
      userMail: gmailvalue,
      userPassword: passwordvalue,
      UserNumber: mobilenumbervalue
    }
    localStorage.setItem("userDetails", JSON.stringify(userDetails));
    sessionStorage.setItem("user", JSON.stringify(userDetails));

    console.log(JSON.parse(localStorage.getItem("userDetails")))
    console.log(JSON.parse(sessionStorage.getItem("user")))
    }
    else{
      console.log(e.key, "invalid key")
    }
    
})


function validate(namevalue, gmailvalue, passwordvalue, mobilenumbervalue){
     let errFound = true; 

     if( namevalue.length === 0){
      name.after(nam)
     nam.textContent= "name is requried" ;
      errFound = false; 
 
   }

   

   if( gmailvalue.length === 0){
      gmail.after(mail) 
      mail.classList.add("error")
     mail.innerHTML= "gmail is requried"  
    errFound = false;  
   }


   if( passwordvalue.length === 0){
       password.after(pasaw)
        pasaw.classList.add("error")
     pasaw.innerHTML= "password is requried"  
    errFound = false; 
   }


   if( mobilenumbervalue.length === 0){
      mobilenumber.after(num)
       num.classList.add("error")
     num.innerHTML= "number is requried" 
      errFound = false; 

   }


   return errFound;
    
}
    
