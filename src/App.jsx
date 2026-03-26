import "./App.css";
import Navbar from "./Components/Navbar/Navbar";
import Banner from "./Components/Homepage/Banner/Banner";
import Players from "./Components/Homepage/Players/Players";
import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import FooterSection from "./Components/FooterSection/FooterSection";

const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const playerPromise = fetchPlayer();
  const [coin, setCoin] = useState(50000);

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>

      <Suspense
        fallback={<span className="loading loading-dots loading-xl"></span>}
      >
        <Players
          playerPromise={playerPromise}
          setCoin={setCoin}
          coin={coin}
        ></Players>
      </Suspense>

      <FooterSection></FooterSection>

      {/* react toastify */}
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
