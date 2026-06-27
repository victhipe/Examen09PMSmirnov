import { useState } from "react";

function Cart({userid}){
    const [cart,setCart] = useState(JSON.parse(localStorage.getItem('cart') || "[]"));
    const [warn,setWarn] = useState('');
  function delCart(i){
    const cartNew = cart.filter(x=>x._id !== i._id);
    localStorage.setItem('cart', JSON.stringify(cartNew))
    setCart(cartNew);
  }
  function addCart(i){
     const cartNew = cart.map(x=>(x._id === i._id) ? {...x, qty: x.qty + 1} : x )
    localStorage.setItem('cart', JSON.stringify(cartNew))
    setCart(cartNew);
  }
  function minusCart(i){
      const cartNew = cart.map(x=>(x._id === i._id) ? {...x, qty: x.qty - 1} : x ).filter(x=>x.qty > 0)
    localStorage.setItem('cart', JSON.stringify(cartNew))
    setCart(cartNew);
  }
  const costFinal = cart.reduce((sum,x)=>sum+(x.qty*x.cost),0);
  async function orderplease(){
        const bodys = {costFinal, cart};
        const res = await fetch(`http://localhost:9000/order/${userid}`,{
             method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify(bodys)
        })
        const data = await res.json();
        setWarn(data.message);
        localStorage.removeItem('cart');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
  }
    return(
        <div>
            <div className="info">Корзина</div>
            <div>
                {cart.length === 0 ? (
                    <div>Корзина пустая</div>
                ) : (
                    <div>
                    <div className="products_cards">{
                              cart.map(
                        i => (
                            <div className="product_card">
                                <img src={i.imgSRC} alt={i.name}/>
                                <div>Наименование: {i.name}</div>
                                 <div>Бренд: {i.brand}</div>
                                  <div>Категория: {i.category}</div>
                                   <div>Цена: {i.cost} p.</div>
                                   <div>
                                    Количество:
                                    <button onClick={()=>addCart(i)}>+</button>
                                    {i.qty}
                                    <button onClick={()=>minusCart(i)}>-</button>
                                     </div>
                                 <button onClick={()=>delCart(i)}>Удалить</button>
                            </div>
                        )
                    )
                }
                
                        </div>
                        
                         {
                        !userid  ? (
                            <div>пожалуйста войдите в аккаунт для покупки</div>
                        ) : (
                            <div>
                           <div>      с вас {costFinal} p.</div>
                           <div>{warn}</div>
                                <button onClick={()=>orderplease()}>Заказать</button>
                            </div>
                        )
                    }
                        </div>
                )}
            </div>
        </div>
    )
}
export default Cart;