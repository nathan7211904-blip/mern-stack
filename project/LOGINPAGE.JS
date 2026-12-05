// const name1 = document.getElementById("name")
const mail = document.getElementById("gmail")
const pass = document.getElementById("password")
const p = document.createElement("p")
const i = document.createElement("p")
const h = document.createElement("p")
const form = document.querySelector("#forms")
const result = document.createElement("p")
const btn = document.getElementsByClassName("btn")


const user = JSON.parse(localStorage.getItem("userDetails"))
console.log(user)

const mygmail = user["userMail"]
const mypassword = user["userPassword"]

console.log(mygmail, mypassword)


btn[0].addEventListener("click", () => {
    let gmailvalue = mail.value
    let passwordvalue = pass.value
    let error = false

    mail.value = ""
    pass.value = ""

    p.textContent = ""
    i.textContent = ""
    h.textContent = ""
    result.textContent = ""

    console.log(gmailvalue, passwordvalue)

    if (
        gmailvalue === mygmail &&
        passwordvalue === mypassword ) {
        console.log(gmailvalue, passwordvalue)
        result.textContent = "login unsucess"
    }
    else if (
        gmailvalue !== mygmail &&
        passwordvalue === mypassword
    ) {
        mail.after(i)
        i.textContent = "error"
        error = true
    }
     else if (
        gmailvalue === mygmail &&
        passwordvalue !== mypassword
    ) {
        pass.after(h)
        h.textContent = "error"
        error = true
    } else{
        mail.after(i)
        i.textContent = "error"
        pass.after(h)
        h.textContent = "error"
        error = true
    }

    console.log(error)

    if (error) {
        return;
    }



    form.append(result)
    result.textContent = "login success"

})







