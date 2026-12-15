
import {useState} from 'react';


function URLvalidate(){
    const[url,setUrl] = useState("");
    const[result,setResult] = useState("");
    const[color,setColor] = useState("black");

    function check(){
        if(url.startsWith("http")){
            setResult("URL Valid");
            setColor("green");
        }else{
            setResult("URL Invalid");
            setColor("red");
        }
    }


    return (
        <div>
            <h1>URL Validator</h1>
            <input 
                type = "text"
                value = {url}
                onChange = {(e) => setUrl(e.target.value)} />

             <button onClick = {check}>Check URL</button>   

             <h2 style = {{color:color}}>{result}</h2>
        </div>
    );
}
export default URLvalidate;