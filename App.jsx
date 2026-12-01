
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProfileList from "./components/ProfileList";
import profiles from "./data/profiles";

function App() {

  function handleContact(name) {
    alert("Contacting " + name);
  }

  return (
    <>
      <Header />

      <ProfileList
        profiles={profiles}
        onContact={handleContact}
      />

      <Footer />
    </>
  );
}

export default App;
