import '../styles/Greeting.css';
import '../../public/merc.png';

const Greeting = ({ text }) => {

   const now = new Date();
   const hours = now.getHours();
   let wish = '';

   if (hours < 12) {
      wish = "Morning";
   } else if (hours >= 12 && hours < 18) {
      wish = "Afternoon";
   } else {
      wish = "Evening";
   }

   return (
      <>
         <h1 className='style-raj'>Welcome back, {text}</h1>
         <img src="merc.png" width={"250px"} height={"500px"} />
         <h1 className='style-raj'>Good {wish}!</h1>
      </>
   )
}

export default Greeting