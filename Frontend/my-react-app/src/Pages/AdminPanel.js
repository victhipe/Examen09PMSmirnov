import { useState } from "react";

function AdminPanel(){
    const [name,setName] = useState('');
     const [brand,setBrand] = useState('');
      const [category,setCategory] = useState('');
       const [cost,setCost] = useState('');
        const [imgSRC,setimgSRC] = useState('');

  
        const [warn,setWarn] = useState('');

     async  function AddProduct(){
            const product = {name,brand,category,cost, imgSRC};
            const res = await fetch('http://localhost:9000/products', {
                method: "POST",
                headers: {"content-type": "application/json"},
                body: JSON.stringify(product)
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
            <div className="info">Админ панель </div>
            <h3>Добавить товар</h3>
            <div className="add_product">
                <input onChange={(e)=>setName(e.target.value)} placeholder="Имя продукта" />
                 <input onChange={(e)=>setBrand(e.target.value)} placeholder="Имя бренда" />
                  <input onChange={(e)=>setCategory(e.target.value)} placeholder="Имя категории" />
                   <input onChange={(e)=>setCost(e.target.value)} placeholder="Цена" type='number' />
                    <input onChange={(e)=>setimgSRC(e.target.value)} placeholder="Ссылка на картинку" />
                    <div>{warn}</div>
                    <button onClick={()=>AddProduct()}>Добавить</button>
            </div>
        </div>
    )
}
export default AdminPanel;