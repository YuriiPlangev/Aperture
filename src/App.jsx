import Layout from "./layout/Layout";
import Hero from "./sections/Hero/Hero";
import WhatWeDo from "./sections/WhatWeDo/WhatWeDo";
import Sunset from "./sections/Sunset/Sunset";
import Tools from "./sections/Tools/Tools";
import MonsteraLeafs from "./sections/MonsteraLeafs/MonsteraLeafs";
import Clients from "./sections/Clients/Clients";
import Star from "./sections/Star/Star";
import Contact from "./sections/Contact/Contact";
function App() {
  return (
    <div className="app">
      <Layout>
        <Hero />
        <WhatWeDo />
        <Sunset />
        <Tools />
        <MonsteraLeafs />
        <Clients />
        <Star />
        <Contact />
      </Layout>
    </div>
  );
}

export default App;
