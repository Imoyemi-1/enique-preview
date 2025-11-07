import Header from './Components/Header';
import Hero from './Components/Hero';
import Appointment from './Components/Appointment';
import HomeAbout from './Components/HomeAbout';
import HomeTestimonial from './Components/HomeTestimonial';
import HomeServices from './Components/HomeServices';
import Faq from './Components/Faq';
import HomeContact from './Components/HomeContact';
import Footer from './Components/Footer';

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <main>
        <Appointment />
        <HomeAbout />
        <HomeTestimonial />
        <HomeServices />
        <Faq />
        <HomeContact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
