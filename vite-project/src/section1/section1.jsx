import { useState } from 'react'
import './section1.css'
import cof  from '../img/img1.png'
import wh  from '../img/img2.png'
import im1  from '../img/img3.png'
import im2  from '../img/img4.png'
import im3  from '../img/img5.png'
import im4  from '../img/img6.png'
import im5  from '../img/img7.png'
import im6  from '../img/img8.png'
import im7  from '../img/img9.png'
import im8  from '../img/img10.png'
import im9  from '../img/img16.png'
import inst  from '../img/inst.png'

function Section1() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentDiscount, setCurrentDiscount] = useState(0) // 0, 25 или 50
  const totalSlides = 5
  const visibleSlides = 3

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const getSlidePosition = (index) => {
    const offset = -currentSlide * (100 / visibleSlides)
    return `translateX(${offset}%)`
  }
  
  return (
    <>
      <header>
        <div className='header'>
          <h6><span> StarBucks</span></h6>
          <div className='blockhead'>
            <a href="">Home</a>
            <a href="">Select</a>
            <a href="">Shop</a>
          </div>
        </div>
      </header>
      <main>
        <section className='sect1'>
          <div className='levbl'>
            <h5>New Cafe<br/>by<span> StarBucks</span></h5>
            <p className='mintxt'>Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount!</p>
            <div className='buttontw'>
              <button className='selectc'>Select  a coffee</button>
              <button className='mor'>More</button>
            </div>
            <div className='preimvse'>
              <div className='preim'>
                <h3>9k<span>+</span></h3>
                <p className='mintxt'>Premium Users</p>
              </div>
              <div className='preim'>
                <h3>2k<span>+</span></h3>
                <p className='mintxt'>Happy Customer</p>
              </div>
              <div className='preim'>
                <h3>28<span>+</span></h3>
                <p className='mintxt'>Awards Winning</p>
              </div>
            </div>
          </div>
          <div className='pravbl'>
            <img src={cof} alt="" />
          </div>
          <div className='centrbl'>
            <img src={wh} className='wehave' alt="" />
            <div className='razdel'>
              <img src={im1} className='img3' alt="" />
              <h2>Tasty</h2>
              <p className='txt2'>We have the most delicious coffee</p>
            </div>
            <div className='razdel'>
              <img src={im2} className='img3' alt="" />
              <h2>Fast</h2>
              <p className='txt2'>Our cafe will serve you quickly</p>
            </div>
            <div className='razdel'>
              <img src={im3} className='img3' alt="" />
              <h2>Available</h2>
              <p className='txt2'>Cafe will serveat the most pleasant prices</p>
            </div>
          </div>
        </section>
        <section className='sect2'>
          <img src={im4} className='im4' />
          <img src={im5} alt="" />
          <div className='block'>
            <h5>We make <span>delicious</span></h5>
            <p className='mintxt'>Only in 2021 we have made more than 100,000 orders for you, your loved ones, all of you, and in 2022 we are ready to destroy the market</p>
            <div className='cooking'>
              <button className='cook'><img src="" alt="" />Cooking Process</button>
            </div>
          </div>
        </section>
        <section className='sect3'>
          <div className='teext'>
            <h5>New Our <span>Products</span></h5>
            <p className='mintxt'>Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount! Starbucks coffee and don't forget about the discount!</p>
          </div>
          {/* Кнопки скидки */}
          <div style={{width: '70%', display: 'flex', gap: '20px', marginBottom: '20px'}}>
            <button 
              className={currentDiscount === 25 ? 'discount-btn active' : 'discount-btn'}
              onClick={() => setCurrentDiscount(25)}
            >
              25%
            </button>
            <button 
              className={currentDiscount === 50 ? 'discount-btn active' : 'discount-btn'}
              onClick={() => setCurrentDiscount(50)}
            >
              50%
            </button>
          </div>
          <div className='carousel-container'>
            <div 
              className='carousel-track'
              style={{ 
                transform: getSlidePosition(0),
                width: `${(totalSlides * 100) / visibleSlides}%`
              }}
            >
              <div className='slide'>
                <img src={im6} alt="" />
                <h2>Cappuccino</h2>
                <p className='mintxt2'>Our cafe will serve you quickly</p>
                <div className='price'>
                  <h2>{currentDiscount === 25 ? '5.59$' : currentDiscount === 50 ? '3.73$' : '7.45$'}</h2>
                  <p className='mintxt'>330 ml</p>
                </div>
                <button className='buy'>Buy Product</button>
              </div>
              <div className='slide'>
                <img src={im7} alt="" />
                <h2>Latte</h2>
                <p className='mintxt2'>Our cafe will serve you quickly</p>
                <div className='price'>
                  <h2>{currentDiscount === 25 ? '5.59$' : currentDiscount === 50 ? '3.73$' : '7.45$'}</h2>
                  <p className='mintxt'>330 ml</p>
                </div>
                <button className='buy'>Buy Product</button>
              </div>
              <div className='slide'>
                <img src={im8} alt="" />
                <h2>Espresso</h2>
                <p className='mintxt2'>Our cafe will serve you quickly</p>
                <div className='price'>
                  <h2>{currentDiscount === 25 ? '5.59$' : currentDiscount === 50 ? '3.73$' : '7.45$'}</h2>
                  <p className='mintxt'>330 ml</p>
                </div>
                <button className='buy'>Buy Product</button>
              </div>
              <div className='slide'>
                <img src={im7} alt="" />
                <h2>Americano</h2>
                <p className='mintxt2'>Our cafe will serve you quickly</p>
                <div className='price'>
                  <h2>{currentDiscount === 25 ? '5.59$' : currentDiscount === 50 ? '3.73$' : '7.45$'}</h2>
                  <p className='mintxt'>330 ml</p>
                </div>
                <button className='buy'>Buy Product</button>
              </div>
              <div className='slide'>
                <img src={im8} alt="" />
                <h2>Mocha</h2>
                <p className='mintxt2'>Our cafe will serve you quickly</p>
                <div className='price'>
                  <h2>{currentDiscount === 25 ? '5.59$' : currentDiscount === 50 ? '3.73$' : '7.45$'}</h2>
                  <p className='mintxt'>330 ml</p>
                </div>
                <button className='buy'>Buy Product</button>
              </div>
              <div className='slide'>
                <img src={im6} alt="" />
                <h2>Macchiato</h2>
                <p className='mintxt2'>Our cafe will serve you quickly</p>
                <div className='price'>
                  <h2>{currentDiscount === 25 ? '5.59$' : currentDiscount === 50 ? '3.73$' : '7.45$'}</h2>
                  <p className='mintxt'>330 ml</p>
                </div>
                <button className='buy'>Buy Product</button>
              </div>
            </div>
          </div>
          <button className='carousel-next' onClick={nextSlide}>
            →
          </button>
        </section>
        <section className='sect4'>
          <div className='topbll'>
            <img src="" alt="" />
            <p className='mintxt'>Only in 2021 we have made more than 100,000 orders for you, your loved ones, all of you, and in 2022 we are ready to destroy the market</p>
            <h5>Our New <br/> <span>Events</span></h5>
          </div>
          <div className='moreblock'>
            <div className='tabltop'>
              <div className='zip' id='img1'>
                <h2>TWO COFFEE FOR 1 PRICE</h2>
                <button className='more'>More</button>
              </div>
              <div className='zip' id='img2'>
                <h2>KITCHEN TOUR</h2>
                <button className='more'>More</button>
              </div>
            </div>
            <div className='tabltop'>
              <div className='zipp' id='img3'>
                <h2>FREE COFFEE FOR 3 COFFEE</h2>
                <button className='more'>More</button>
              </div>
              <div className='zipp' id='img4'>
                <h2>OUR INSTAGRAM</h2>
                <button className='more'>More</button>
              </div>
              <div className='zipp' id='img5'>
                <h2>WHERE ARE YOU CHOOSE US?</h2>
                <button className='more'>More</button>
              </div>
            </div>
          </div>
        </section>
        <section className='sect5'>
          <div className='bllfive'>
            <h5>Our <span>Contacts</span></h5>
            <p className='mintxt'>Have time to buy the most harmonious drinks in the new Starbucks coffee and don't forget about the discount!</p>
            <div>
              <div className='infoblb'>
                <img src="" alt="" />
                <h2 className='txt8'>@supercoffee</h2>
              </div>
              <div className='infoblb'>
                <img src="" alt="" />
                <h2 className='txt8'>+7-999-999-99-99</h2>
              </div>
            </div>
          </div>
          <img src={im9} alt="" />
        </section>
      </main>
      <footer className="ft">
        <div className="ftt">
          <h6 className="logo">StarBucks</h6>
          <div className="ftc">
            <div className="col">
              <h4>Main</h4>
              <a>Buy</a>
              <a>More</a>
            </div>
            <div className="col">
              <h4>We make</h4>
              <a>Process</a>
            </div>

            <div className="col">
              <h4>Products</h4>
              <a>Cappuccino</a>
              <a>Fast</a>
              <a>Fast</a>
            </div>

            <div className="col">
              <h4>Events</h4>
              <a>Drinks</a>
              <a>Eat</a>
            </div>

            <div className="col">
              <h4>Contacts</h4>
              <a>Instagram</a>
              <a>Number</a>
            </div>
          </div>

          <button className="up">↑</button>
        </div>

        <div className="ftb">
          <h4 className="tel">+7-999-999-99-99</h4>
          <div className="inst"><img src={inst} alt="" /></div>
        </div>
      </footer>
    </>
  )
}

export default Section1
