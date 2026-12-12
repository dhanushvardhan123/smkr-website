import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServiceSection from "./components/ServiceSection";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { serviceGroups } from "./data/services";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="container">
          {serviceGroups.map((group) => (
            <ServiceSection key={group.id} group={group} />
          ))}
        </div>
        <Projects />
      </main>
      <Footer />
    </>
  );
}