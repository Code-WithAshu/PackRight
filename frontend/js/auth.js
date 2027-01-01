const signupForm = document.querySelector("#signupForm")
signupForm.addEventListener("submit", async function(event){
    event.preventDefault();

    if(validateForm()){
        const userDetails = {
            "name": document.querySelector("#name").value.trim(),
            "email": document.querySelector("#email").value.trim(),
            "password":document.querySelector("#password").value
        }
        try{
            const response = await fetch("http://127.0.0.1:8000/signup",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(userDetails)

            })  
            if (response.ok){
                const data = await response.json();
                console.log(data.message);
            }
            else{
                console.log("Error occured during signup")
            }

        }
        catch(error){
            console.log("Unable to connect the server")
        }
    } 
    }
);

function validateForm(){
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value;
    const confirm_password = document.querySelector("#confirm-password").value;


    const namePattern = /^[A-Za-z\s]{2,}$/;
    const emailPattern =  /^\S+@\S+\.\S+$/;
    const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

    if(name == ""){
        alert("Please enter your name");
        return false
    }
    if(name.length<2){
        alert("Please enter atleast two characters");
        return false
    }
    if(!namePattern.test(name)){
        alert("Name must contain only letters and spaces");
        return false
    }

    if(!emailPattern.test(email)){
        alert("Enter a valid email");
        return false
    }
    
    if(password.length < 8){
        alert("Mininmum Eight characters must be");
        return false
    }
    if(!passwordPattern.test(password)){
        alert("Password must atlest contain One uppercase letter and one number")
        return false

    }

    if(password != confirm_password ){
        alert("Password must match Confirm Password")
        return false

    
    }return true

}

