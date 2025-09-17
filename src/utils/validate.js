export const checkValidData = (email, password) =>{
    const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isPasswordValid = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,32}$/.test(password);

    if(!isEmailValid){
       
        return "Email ID is not valid";
    }
    if(!isPasswordValid){
        return "Password must be 8-32 characters long, contain at least one uppercase letter, one lowercase letter, one digit, and one special character";
    }
    return null;
}
