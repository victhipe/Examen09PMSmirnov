import { useState } from "react";

function Auth(){
   
    const [login,setLogin] = useState('');
    const [password,setPassword] = useState('');

    const [warn,setWarn] = useState('');
    async function authChange(){
        const user = {login,password};
        if( !login || !password){
            setWarn("введите все данные!");
            return;
        }

        const res = await fetch("http://localhost:9000/auth", {
            method: "POST",
            headers: {'content-type': "application/json"},
            body: JSON.stringify(user)
        })
        const data = await res.json();
        setWarn(data.message);
        localStorage.setItem('token', data.token)
        if(res.ok){
            setTimeout(() => {
                window.location.reload();
            }, 1000);
        }
    }
    return(
        <div>
            <div className="info">Авторизация</div>
           <div className="auth_reg">
          
            Логин:
            <input onChange={(e)=>setLogin(e.target.value)} placeholder="логин"/>
            Пароль:
            <input onChange={(e)=>setPassword(e.target.value)} placeholder="пароль"/>

            <div>{warn}</div>
             <button onClick={()=>authChange()}>Войти в аккаунт</button>
              </div>
       
            </div>
     
    )
}
export default Auth;