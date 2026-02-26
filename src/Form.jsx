import { useEffect, useState } from "react";

const Form=()=>{
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [confirm,setConfirm]=useState('');
    const [validateEmail,setValidateEmail]=useState(false);
    const [validatePassword,setValidatePassword]=useState(false);
    const [ValidateConfirm,setValidateConfirm]=useState(false);
    const [emailError,setEmailError]=useState('Invalid email input.')
    const [passwordError,setPasswordError]=useState('Password must be atleast 8 character.')
    const [confirmError,setConfirmError]=useState('Password do not match.')

    
   const checkEmail = (value) => {
        setEmail(value);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setValidateEmail(emailRegex.test(value));
    };

    const checkPassword = (value) => {
        setPassword(value);
        setValidatePassword(value.length>=8);
    };

     const checkConfirmPassword = (value) => {
        setConfirm(value);
        
        setValidateConfirm(checkValues(value,password));
    };
    const checkValues=(val1,val2)=>{
        return val1==val2;
    }
   

    const handleSubmit=(e)=>{
        e.preventDefault();
        if(validateEmail && validatePassword && ValidateConfirm){
            alert('Form Submitted Successfully.');
        }else{
             alert('Form can not be Submitted.')
        } 
    }

    return(
        <>
            <div className="form-container">
                <form onSubmit={(e)=>handleSubmit(e)}>
                    <label htmlFor="email">Email :</label><br></br>
                    <input type='email' required id='email' value={email} className={email.length===0?'':validateEmail?'border-green':'border-red'} onChange={(e)=>checkEmail(e.target.value)} placeholder="Enter Email" /><br></br>
                    <span style={{position:'relative',bottom:'10px',color:'red',fontWeight:'700'}}>{email.length > 0 && !validateEmail ? emailError : ''}</span><br></br>
                     <label htmlFor="password">Password :</label><br></br>
                    <input type='password' required id='password' value={password} className={password.length===0?'':validatePassword?'border-green':'border-red'} onChange={(e)=>checkPassword(e.target.value)}  placeholder="Enter Password" /><br></br>
                    <div style={{position:'relative',bottom:'10px',color:'red',fontWeight:'700'}}>{password.length > 0 && !validatePassword ? passwordError : ''}</div>
                     <label htmlFor="confirm-password">Confirm Password :</label><br></br>
                    <input type='password' required id='confirm-password' value={confirm} className={password.length===0?'':validatePassword?'border-green':'border-red'} onChange={(e)=>checkConfirmPassword(e.target.value)}  placeholder="Confirm Password" /><br></br>
                    <span style={{position:'relative',bottom:'10px',color:'red',fontWeight:'700'}}>{confirm.length > 0 && !ValidateConfirm ? confirmError : ''}</span><br></br>
                    <input type="submit" id='button' value='Sign Up'/>
                </form>
            </div>
        </>
    )
}
export default Form;