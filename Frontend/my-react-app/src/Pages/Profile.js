import { useEffect, useState } from "react";

function Profile({userid}){
    const [user,setUser] = useState({})
    const [warn,setWarn] = useState('');
    const [order,setOrder] = useState([]);
    useEffect(()=>{
        fetch(`http://localhost:9000/profile/${userid}`)
        .then(res=>res.json())
        .then(data=>setUser(data))
    },[userid])
    useEffect(()=>{
        fetch(`http://localhost:9000/orderUser/${userid}`)
        .then(res=>res.json())
        .then(data=>setOrder(data))
    })
    const change = e => {
        setUser({...user, [e.target.name]: e.target.value})
    }
    async function UpdUser(){
        const res = await fetch(`http://localhost:9000/profile/${userid}`, {
            method: "PUT",
            headers: {"content-type": "application/json"},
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
            <div className="info">Профиль
                
            </div>
            <div>
                
                <div className="profile_user">
                       <h5>Мои данные:</h5>
                    ФИО:
                        <input onChange={change} value={user.fullname} name="fullname" />
                         Пароль:
                        <input onChange={change} value={user.password} name="password" />
                         Адрес:
                        <input onChange={change} value={user.adres} name="adres" />
                        <div>{warn}</div>
                        <button onClick={()=>UpdUser()}>Обновить</button>
                </div>
                <h5>Мои заказы:</h5>
                <div className="products_cards">
                    {
                        order.map(
                            i => (
                                <div key={i._id} className="product_card">
                                 
                                          <div>Товары: {i.cart.map(
                                            x => (
                                                <div>
                                                    <div>Товар: {x.name}</div>
                                                       <div>Цена: {x.cost} p.</div>
                                                </div>
                                            )
                                          )}</div>
                                             <div>Цена: {i.costFinal} p.</div>
                                     <div>Статус: {i.status}</div>
                                </div>
                            )
                        )
                    }
                    </div>
                </div>
        </div>
    )
}
export default Profile;