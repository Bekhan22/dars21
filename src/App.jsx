import './App.css'
import './i18n'
import { useTranslation } from 'react-i18next'

export default function App() {
  const { t, i18n } = useTranslation();
  return (
    <div>
      <header className='container'>
        <img src="./header.png" alt="" />

        <div className="hd">
          <select onChange={(e) => i18n.changeLanguage(e.target.value)} value={i18n.language}>
            <option value="ru">Rus</option>
            <option value="uz">O'zb</option>
            <option value="en">Eng</option>
          </select>
          <div className="search-box">
            <input type="text" placeholder="What are you looking for?" />
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
          <div className="login">
            <i class="fa-solid fa-user"></i>
            Login
          </div>
        </div>

      </header>
      <section className='texts container'>
        <div className="text">
          <h1>{t("are")}</h1>
          <p>{t("textp")}</p>
          <div className="locations">
            <div className="cars">
              <div className="car">
                <i class="fa-solid fa-motorcycle"></i>
                {t("delivery")}
              </div>
              <div className="car">
                <i class="fa-solid fa-bag-shopping"></i>
                {t("Pickup")}
              </div>

            </div>
            <br />
            <hr />
            <div className="dis">
              <div className="search-box" >
                <i id='ii' class="fa-solid fa-location-dot"></i>
                <input type="text" placeholder={t("adres")} />
              </div>
              <button className='find'><i class="fa-solid fa-magnifying-glass"></i> {t("find")}</button>
            </div>

          </div>
        </div>
        <img className='rasm' src="./food.png" alt="" />
      </section>
      <section className='cards container'>
        <h1>{t("hh")}</h1>
        <div className="dis2">
          <div className="card">
            <img src="./Icons.png" alt="ds" />
            <h3>{t("chose")}</h3>
            <p>{t("cp")}</p>
          </div>
          <div className="card">
            <img src="./Icons.png" alt="ds" />
            <h3>{t("chose")}</h3>
            <p>{t("cp")}</p>
          </div>
          <div className="card">
            <img src="./Icons.png" alt="ds" />
            <h3>{t("chose")}</h3>
            <p>{t("cp")}</p>
          </div>
          <div className="card">
            <img src="./Icons.png" alt="ds" />
            <h3>{t("chose")}</h3>
            <p>{t("cp")}</p>
          </div>
        </div>
      </section>
      <section className='cards2 '>
        <h1>{t("hh2")}</h1>

        <div className="dis">
          <div className="dum">
            <i class="fa-solid fa-angle-left"></i>
          </div>



          <div className="card2">
            <img src="./card.png" alt="" />
            <p>Cheese Burger</p>
            <p className='or'><i class="fa-solid fa-location-dot"></i> Burger Arena</p>
            <p>$3.88</p>
            <button className='btn'>Order Now</button>
          </div>
          <div className="card2">
            <img src="./card.png" alt="" />
            <p>Cheese Burger</p>
            <p className='or'><i class="fa-solid fa-location-dot"></i> Burger Arena</p>
            <p>$3.88</p>
            <button className='btn'>Order Now</button>
          </div>
          <div className="card2">
            <img src="./card.png" alt="" />
            <p>Cheese Burger</p>
            <p className='or'><i class="fa-solid fa-location-dot"></i> Burger Arena</p>
            <p>$3.88</p>
            <button className='btn'>Order Now</button>
          </div>
          <div className="card2">
            <img src="./card.png" alt="" />
            <p>Cheese Burger</p>
            <p className='or'><i class="fa-solid fa-location-dot"></i> Burger Arena</p>
            <p>$3.88</p>
            <button className='btn'>Order Now</button>
          </div>
          <div className="card2">
            <img src="./card.png" alt="" />
            <p>Cheese Burger</p>
            <p className='or'><i class="fa-solid fa-location-dot"></i> Burger Arena</p>
            <p>$3.88</p>
            <button className='btn'>Order Now</button>
          </div>



          <div className="dum">
            <i class="fa-solid fa-angle-right"></i>
          </div>
        </div>
      </section>
      <section className='cards3 container'>
        <h1 className='hh'>{t("hh3")}</h1>

        <div className="dis">
          <div className="card3">
            <img src="./pizza.png" alt="sa" />
            <h3>Pizza</h3>
          </div>
          <div className="card3">
            <img src="./pizza.png" alt="sa" />
            <h3>Pizza</h3>
          </div>
          <div className="card3">
            <img src="./pizza.png" alt="sa" />
            <h3>Pizza</h3>
          </div>
          <div className="card3">
            <img src="./pizza.png" alt="sa" />
            <h3>Pizza</h3>
          </div>
          <div className="card3">
            <img src="./pizza.png" alt="sa" />
            <h3>Pizza</h3>
          </div>
        </div>
      </section>
      <section className='ss container'>
        <div className="cards4">
          <div className="card4">
            <img src="./c4.png" alt="" />
            <h1>{t("daily")}</h1>
          </div>
          <div className="card4">
            <img src="./c4.png" alt="" />
            <h1>{t("daily")}</h1>
          </div>
          <div className="card4">
            <img src="./c4.png" alt="" />
            <h1>{t("daily")}</h1>
          </div>
        </div>
      </section>
      <section className='ts container'>

        <div className="tt">
          <div className="text2">
            <h1>{t("best")}</h1>
            <p>Enjoy the large size of sandwiches. Complete <br />
              perfect slice of sandwiches.</p>
            <button className='btn2'>Proceed to order</button>
          </div>
          <img src="./ii.png" alt="" />
        </div>

        <div className="tt">
          <img src="./ii.png" alt="" />
          <div className="text2">
            <h1>{t("best")}</h1>
            <p>Enjoy the large size of sandwiches. Complete <br />
              perfect slice of sandwiches.</p>
            <button className='btn2'>Proceed to order</button>
          </div>
        </div>

      </section>
      <footer>
        <div className="container">
          <div className="fts">
            <div className="ft">
              <h2>Company</h2>
              <p>About us</p>
              <p>About us</p>
              <p>About us</p>
              <p>About us</p>
            </div>
            <div className="ft">
              <h2>Company</h2>
              <p>About us</p>
              <p>About us</p>
              <p>About us</p>
              <p>About us</p>
            </div>
            <div className="ft">
              <h2>Company</h2>
              <p>About us</p>
              <p>About us</p>
              <p>About us</p>
              <p>About us</p>
            </div>
            <div className="so">
              <h2>Follow Us</h2>
              <div className="is">
                <i class="fa-brands fa-instagram"></i>
                <i class="fa-brands fa-facebook"></i>
                <i class="fa-brands fa-twitter"></i>
              </div>
              <div className="search-box2">
                <i class="fa-solid fa-envelope"></i>
                <input type="text" placeholder="What are you looking for?" />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
