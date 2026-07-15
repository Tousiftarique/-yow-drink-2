import React from 'react'
import cola from '../../assets/cola.jpeg'
import orange from '../../assets/orange.jpeg'
import berry from '../../assets/strawberry.jpeg'
import mango from '../../assets/mango.jpeg'
import diet from '../../assets/diet.jpeg'
import citrus from '../../assets/lemon.jpeg'
import guava from '../../assets/guava.jpeg'
import './Product.css'

const Product = () => {
  return (
    <div>
    <div className='product-container colasec'>
        <div className='product-left'>
            <img src={cola} />
            <div className='packdetails'>
                {/* VIEW PACK SIZES: */}
                {/* <span className='pricebtn cola-1'>
                24x330ml
                </span> */}
                <span className='pricebtn cola-2'>
                24x330ml
                </span>
            </div>
        </div>
        <div className='product-right'>
           <h2>INTRODUCING YOW! COLA</h2>
           <p>A drink that requires no formal introduction. The familiar taste you all know and love in a can you’ve never seen before.
</p>
        </div>
      
    </div>
      <div className='product-container orangesec'>
      <div className='product-left'>
          <img src={orange} />
          <div className='packdetails'>
              {/* VIEW PACK SIZES: */}
              {/* <span className='pricebtn orange-1'>
              24x330ml
              </span> */}
              <span className='pricebtn orange-2'>
              24x330ml
              </span>
          </div>
      </div>
      <div className='product-right'>
         <h2>INTRODUCING YOW! CITRUS (ORANGE FLAVOUR)</h2>
         <p>We all know it takes  two to Tango and so our Yo! Citrus range features two fantastic flavours. The orange is a fan favourite that will get your taste buds dancing with joy! </p>
      </div>
    
  </div>

  <div className='product-container berrysec'>
      <div className='product-left'>
          <img src={berry} />
          <div className='packdetails'>
              {/* VIEW PACK SIZES: */}
              {/* <span className='pricebtn berry-1'>
              24x330ml
              </span> */}
              <span className='pricebtn berry-2'>
              24x330ml
              </span>
          </div>
      </div>
      <div className='product-right'>
         <h2>INTRODUCING YOW! BERRY (STRAWBERRY FLAVOUR)</h2>
         <p>The strawberry flavoured fizz that will have your tastebuds in a tizz!</p>
      </div>
    
  </div>

  <div className='product-container mangosec'>
      <div className='product-left'>
          <img src={mango} />
          <div className='packdetails'>
              {/* VIEW PACK SIZES: */}
              <span className='pricebtn mango-1'>
              24x330ml
              </span>
              {/* <span className='pricebtn mango-2'>
              24x330ml
              </span> */}
          </div>
      </div>
      <div className='product-right'>
         <h2>INTRODUCING YOW! MANGO</h2>
<p>No need to wait for mango season to enjoy this exotic drink. Enjoy the sweetness of summer in every sip!</p>
      </div>
    
  </div>

  <div className='product-container citrussec'>
      <div className='product-left'>
          <img src={citrus} />
          <div className='packdetails'>
              {/* VIEW PACK SIZES: */}
              <span className='pricebtn citrus-1'>
              24x330ml
              </span>
              {/* <span className='pricebtn citrus-2'>
              24x330ml
              </span> */}
          </div>
      </div>
      <div className='product-right'>
         <h2>INTRODUCING YOW! YOW CITRUS (LEMON & LIME FLAVOUR)</h2>
         <p>This is the leader of the citrus range. The perfect blend of lemon and lime makes this flavour refreshing on its own but even better when used as a mixer for mocktails.</p>
      </div>
    
  </div>

  <div className='product-container dietsec'>
      <div className='product-left'>
          <img src={diet} />
          <div className='packdetails'>
              {/* VIEW PACK SIZES: */}
              <span className='pricebtn diet-1'>
              24x330ml
              </span>
              {/* <span className='pricebtn diet-2'>
              24x330ml
              </span> */}
          </div>
      </div>
      <div className='product-right'>
         <h2>INTRODUCING YOW! DIET (COLA FLAVOUR) </h2>
         <p>
         All the taste without the sugar. A low/no calorie alternative to the iconic cola can.</p>
      </div>
    
  </div>
  <div className='product-container guavasec'>
      <div className='product-left'>
          <img src={guava} />
          <div className='packdetails'>
              {/* VIEW PACK SIZES: */}
              <span className='pricebtn diet-1'>
              24x330ml
              </span>
              {/* <span className='pricebtn diet-2'>
              24x330ml
              </span> */}
          </div>
      </div>
      <div className='product-right'>
         <h2>INTRODUCING YOW! GUUVA </h2>
         <p>
         Bursting with the lush, juicy flavor of ripe pink guava and a playful pop of effervescence, this refreshing drink is sunshine in a sip</p>
      </div>
    
  </div>


</div>
    
  )
}

export default Product
