function Header({token, role, setPage}){
    function Exit(){
        localStorage.removeItem('token');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
        alert("Вы вышли из аккаунта!")
    }
    return(
        <header>
            <nav>
                <li onClick={()=>setPage('aboutus')}>О нас</li>
                 <li onClick={()=>setPage('catalog')}>Каталог</li>
                <li onClick={()=>setPage('contact')}>Контакты</li>
                <li onClick={()=>setPage('cart')}>Корзина</li>
                <li>Полезые статьи</li>
                <li  onClick={()=>setPage('sales')}>Акции</li>
                <li>Отзывы</li>
            </nav>
            <div className="user_panel">
                {! token ? (
                    <div>
                        <button onClick={()=>setPage('register')}>Регистрация</button>
                        <button onClick={()=>setPage("auth")}>Авторизация</button>
                    </div>
                ) : (
                    <div>
                        <button onClick={()=>setPage("profile")} >Профиль</button>
                      {role === 'admin' && (  <button onClick={()=>setPage("adminpanel")}>Админ панель</button>)}
                        <button onClick={()=>Exit()}>Выйти</button>
                    </div>
                )}
            </div>
        </header>
    )
}
export default Header;