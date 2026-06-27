import { useEffect, useState } from "react";

function Catalog({userid}){
    const [products, setProducts] = useState([]);
    useEffect(()=>{
        fetch("http://localhost:9000/products")
        .then(res=>res.json())
        .then(data=>setProducts(data))
    },[])
    const [search, setSearch] = useState('');
     const [priceto, setPriceTo] = useState('');
      const [priceFrom, setPriceFrom] = useState('');
       const [brand, setBrand] = useState('');
        const [category, setCategory] = useState('');

        const brandBTN = [...new Set(products.map(i=>i.brand))];
         const categoryBTN = [...new Set(products.map(i=>i.category))];
         const searchNormalize = search.toLowerCase().trim();

    function Add2cart(i){
        const cart = JSON.parse(localStorage.getItem('cart') || "[]");
        const cartMatch = cart.some(x=>x._id === i._id);
        if(cartMatch){
            alert("Товар уже добавлен в корзину! Проверьте пожалуйста раздел корзина!")
        }else{
            cart.push({...i, qty: 1})
            localStorage.setItem('cart', JSON.stringify(cart))
            alert(`${i.name} добавлен в корзину!`)
        }
    }
    const productFilter = products.filter(x=>{
        const brandMatch = brand === '' || brand === x.brand;
          const categoryMatch = category === '' || category === x.category;
          const priceFromMatch =  priceFrom === '' || priceFrom >= x.cost;
          const priceToMatch = priceto === '' || priceto <= x.cost;
          const NameMatch = search === '' || x.name.toLowerCase().includes(searchNormalize);
      return brandMatch  && categoryMatch && priceFromMatch && priceToMatch && NameMatch
    })
    return(
        <div>
            <div className="info">Каталог</div>
            <div className="filter">
        <input onChange={(e)=>setSearch(e.target.value)} placeholder="поиск..."/>
        <div>
             <button onClick={()=>setBrand('')}>Все бренды</button>
 {brandBTN.map(i=>(<button  value={i} onClick={(e)=>setBrand(e.target.value)}>{i}</button>))}
        </div>
        <div>
            Цена:
            <input onChange={(e)=>setPriceTo(e.target.value)} type="number" placeholder="цена от"/>
             <input onChange={(e)=>setPriceFrom(e.target.value)} type="number" placeholder="цена до"/>
        </div>
       <div>
        <button onClick={()=>setCategory('')} >Все категории</button>
        {categoryBTN.map(i=>(<button value={i} onClick={(e)=>setCategory(e.target.value)}>{i}</button>))}
        </div>
            </div>
            <div className="products_cards">
                {
                    productFilter.map(
                        i => (
                            <div className="product_card">
                                <img src={i.imgSRC} alt={i.name}/>
                                <div>Наименование: {i.name}</div>
                                 <div>Бренд: {i.brand}</div>
                                  <div>Категория: {i.category}</div>
                                   <div>Цена: {i.cost} p.</div>
                                   <button onClick={()=>Add2cart(i)}>Купить</button>
                            </div>
                        )
                    )
                
                }
            </div>
        </div>
    )
}
export default Catalog;