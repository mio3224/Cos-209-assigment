
import React from 'react';
import About from './component/About';
import Banner from './component/Banner'; 
import Contact from './component/Contacts';  


const App = () => {
  return (
    <div >
        <Banner/>
        <h2>My App Component</h2>
        <About/>
        <Contact/>
    </div>
    
  );
}

export default App;
