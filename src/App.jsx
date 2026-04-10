import "./App.css";
import AddHotelForm from "./components/AddHotelForm.jsx";
import HotelByName from "./components/HotelByName.jsx";
import Hotels from "./components/Hotels.jsx";

function App() {
  return (
    <>
      <AddHotelForm />
      <Hotels />
      <HotelByName hotelName="Lake View" />
    </>
  );
}

export default App;
