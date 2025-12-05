import React from 'react'
import Greeting from './Greeting'
import w15 from '../assets/w15.png';
import merc from '../assets/merc.png';
import merc1 from '../assets/merc1.png';
import merc2 from '../assets/merc2.png';
import merc3 from '../assets/merc3.png';

const Welcome = () => {
   return (
      <>
         <div>
            <h2>Welcome to the gallery of F1</h2>
            <div className='images grid-container'>
               <img src={merc} alt='f1merc' />
               <img src={w15} alt='f1merc' />
               <img src={merc1} alt='f1merc' />
               <img src={merc2} alt='f1merc' />
               <img src={merc3} alt='f1merc' />
            </div>
         </div>
      </>
   )
}

export default Welcome