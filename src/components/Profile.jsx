import React from 'react'
// import madhu from '../assets/madhu.jpg';

const Profile = (props) => {
   console.log(props.person.name);

   const {name, img, phone, email} = props.person;
   return (
      <div className='main'>
         <h1>My Contacts</h1>
         <div>
            <div>
               <h2>{name}</h2>
               <img src={img} alt={name} />
            </div>
            <div>
               <p>{phone}</p>
               <p>{email}</p>
            </div>
         </div>
      </div>
   )
}

export default Profile