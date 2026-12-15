import {useState} from 'react';
function EmailCheck(){

    const [email,setEmail] = useState("");
    const [color,setColor] = useState("blue");
    const [result,setResult] = useState("");
    function check(){
        if(email.endsWith("@gmail.com")){
            setResult("Email Valid");
            setColor("green");
        }else{
            setResult("Email Not Valid");
            setColor("red");
        }
    }
    return (
        <div>
            <h2>Email Validator</h2>
            <input 
                type = "text"
                value = {email}
                onChange = {(e) => setEmail(e.target.value)} />

                <button onClick = {check} >Check Email</button>

                <h3 style = {{color:color}}>{result}</h3>
        </div>
    );
}
export default EmailCheck;