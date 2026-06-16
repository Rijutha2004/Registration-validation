function Validator() {

}
Validator.prototype.validateName =
function(name){

    if(name.trim() === ""){

        return "Name is required";
    }

    return "";
};
Validator.prototype.validateEmail =
function(email){

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        return "Invalid email";
    }

    return "";
};
Validator.prototype.validatePassword =
function(password){

    if(password.length < 6){

        return
        "Password must be at least 6 characters";
    }

    return "";
};
const validator =
new Validator();
const form =
document.getElementById(
"registerForm"
);
form.addEventListener(
"submit",
function(e){

e.preventDefault();

const name =
document.getElementById(
"name"
).value;

const email =
document.getElementById(
"email"
).value;

const password =
document.getElementById(
"password"
).value;

document.getElementById(
"nameError"
).textContent =
validator.validateName(name);

document.getElementById(
"emailError"
).textContent =
validator.validateEmail(email);

document.getElementById(
"passwordError"
).textContent =
validator.validatePassword(password);

});