import './../App.css';
import Navbar from './Navbar';
import FullListing from './FullListing';
import Footer from './Footer';



function App() {
  return (
    <div className="App">
      <header className="">
        <Navbar />
        <FullListing listingHeader="Popular Homes in Ikeja"/>
        <FullListing listingHeader="Available in Ikoyi this weekend"/>
        <FullListing listingHeader="Stay in Banana Island this weekend"/>
        <FullListing listingHeader="Available in Kigali Province next weekend"/>
        <FullListing listingHeader="Available in Capetown Island next weekend"/>
        <FullListing listingHeader="Homes in Ikeja"/>
        <FullListing listingHeader="Available next month in London"/>
        <FullListing listingHeader="Available next month in Johannesburg"/>
        <FullListing listingHeader="Popular homes in Cotonou"/>
        <Footer />
      </header>
    </div>
  );
}

export default App;