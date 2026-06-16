class Validator {

}
class Validator {

    validateName(name){

        if(name.trim() === ""){

            return "Name is required";
        }

        return "";
    }

    validateEmail(email){

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){

            return "Invalid email";
        }

        return "";
    }

    validatePassword(password){

        if(password.length < 6){

            return
            "Password must be at least 6 characters";
        }

        return "";
    }

}
const validator =
new Validator();