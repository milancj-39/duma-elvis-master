import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// IMPORT IMAGES
import image3 from '../assets/image3.jpg';
import image2 from '../assets/image2.jpg';
import image1 from '../assets/images1.jpg';

function InSeinCarousel() {
  return (
    <Carousel fade>
      
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={image3}
          alt="First slide"
          style={{ height: "500px", objectFit: "cover" }}
        />
        {/* attractive  Carousel.Caption for my watch store*/}
        <Carousel.Caption>
          <h3>Discover Timeless Elegance</h3>
          <p>Explore our exclusive collection of designer watches.</p>
        </Carousel.Caption>
      </Carousel.Item>
        

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={image2}
          alt="Second slide"
          style={{ height: "500px", objectFit: "cover" }}
        />
        {/* Carousel.Caption for my watch store*/}
        <Carousel.Caption>
          <h3>Timeless Elegance</h3>
          <p>Discover our exclusive collection of designer watches.</p>
        </Carousel.Caption>
      </Carousel.Item>
          

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={image1}
          alt="Third slide"
          style={{ height: "500px", objectFit: "cover" }}
        />
        {/* Carousel.Caption for my watch store*/}
        <Carousel.Caption>
          <h3>Elegant Timepieces</h3>
          <p>Discover our exclusive collection of designer watches.</p>
        </Carousel.Caption>
      </Carousel.Item>
          

    </Carousel>
  );
}

export default InSeinCarousel;