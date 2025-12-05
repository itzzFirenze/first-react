import Greeting from "./components/Greeting"
import Welcome from "./components/Welcome"
import Profile from "./components/Profile"
import ProfileList from "./components/ProfileList";
import BookList from "./components/BookList";

function App() {
   return (
      <>
      <h1>Book List</h1>
         {/* <Greeting text = "George Russell" /> */}
         {/* <h1 className="title">Hello World</h1> */}
         {/* <Welcome /> */}
         {/* <Profile person={person1} />
         <Profile person={person2} /> */}
         {/* <ProfileList /> */}
         <BookList />
      </>
   )
}

export default App