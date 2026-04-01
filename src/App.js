import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Addproduct from './components/Addproduct';
import Makepayment from './components/Makepayment';

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Getproduct from './components/Getproduct';
import Test from './components/Test';
import Footer from './components/Footer';
import InSeinCarousel from './components/InSeinCarousel';






function App() {
  return (
    <BrowserRouter>

      <div className="App">
        <header className="App-header">
         <a href='/' className='navlinks text-start'><h1>ℂ𝕛'𝕤<br/>𝔻𝕖𝕤𝕚𝕘𝕟𝕖𝕣 𝕨𝕒𝕥𝕔𝕙𝕖𝕤</h1></a>
    
         </header>
        <section class="row">
            {/* <!--navbar columns --> */}
            <div class="col-md-12">
                <nav class="navbar navbar-expand-md navabr-light bg-light ">
                  
                    
                    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarcollapse">
                        <span class="navbar-toggler-icon">

                        </span>
                    </button>
                    {/* <!-- nav links --> */}
                    <div class="collapse navbar-collapse" id="navbarcollapse">
                        <div class="navbar-nav">
                             <nav className='bg-light'>
        <Link to={'/signup'} className='navlinks'><i><b>Ⓢⓘⓖⓝⓤⓟ</b></i> </Link>
        <Link to={'/signin'} className='navlinks'><i><b>Ⓢⓘⓖⓝⓘⓝ</b></i> </Link>
        <Link to={'/'} className='navlinks'> <i><b>Ⓖⓔⓣⓟⓡⓞⓓⓤⓒⓣⓢ</b></i></Link>
        <Link to={'/addproduct'} className='navlinks'> <i><b>Ⓐⓓⓓⓟⓡⓞⓓⓤⓒⓣⓢ</b></i></Link>
      
      </nav>
                        </div>

                    </div>
                </nav>
            </div>
         <InSeinCarousel/>

        </section>
       
        <Routes>
          
          
          {/* <Route path='/signin' element={<Signin/>} /> */}
          <Route path='/signup' element={<Signup/>} />
          <Route path='/signin' element={<Signin/>} />
          <Route path='/addproduct' element={<Addproduct />} />
          <Route path='/' element={<Getproduct/>} />
          <Route path='/makepayment' element={<Makepayment />} />
          





        </Routes>
      <Footer/>
       
       

      </div>
    </BrowserRouter>
  );
}

export default App;
