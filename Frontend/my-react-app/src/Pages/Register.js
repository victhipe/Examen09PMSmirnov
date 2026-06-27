import { useState } from "react";

function Register(){
    const [email,setEmail] = useState('');
    const [login,setLogin] = useState('');
    const [password,setPassword] = useState('');
    const [fullname,setFullname] = useState('');
    const [phone,setPhone] = useState('');
    const [warn,setWarn] = useState('');
    async function regChange(){
        const user = {email,login,password, fullname, phone};
        if(!email || !login || !password || !fullname || !phone){
            setWarn("введите все данные!");
            return;
        }
        if(!email.includes("@") || !email.includes(".")){
            setWarn('Почта неверная')
            return;
        }
        const res = await fetch("http://localhost:9000/register", {
            method: "POST",
            headers: {'content-type': "application/json"},
            body: JSON.stringify(user)
        })
        const data = await res.json();
        setWarn(data.message);
        if(res.ok){
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        }
    }
    return(
        <div>
            <div className="info">Регистрация</div>
           <div className="auth_reg">
            Почта:
            <input onChange={(e)=>setEmail(e.target.value)} placeholder="почта"/>
            Логин:
            <input onChange={(e)=>setLogin(e.target.value)} placeholder="логин"/>
            Пароль:
            <input onChange={(e)=>setPassword(e.target.value)} placeholder="пароль"/>
            ФИО:
            <input onChange={(e)=>setFullname(e.target.value)} placeholder="ФИО"/>
          
            Телефон:
            <div>
            <div>+7</div>
            <input onChange={(e)=>setPhone(e.target.value)} type="number" placeholder="телефон"/>
            <div>{warn}</div>
             <button onClick={()=>regChange()}>Зарегистроваться</button>
              </div>
       
            </div>
        </div>
    )
}
export default Register;