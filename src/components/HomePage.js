import { Link } from 'react-router-dom';
import fashionImage from '../assets/a.jpg'; // Adjust path based on actual location
import productImage1 from '../assets/a.jpg'; // Adjust path based on actual location
import productImage2 from '../assets/b.jpg'; // Adjust path based on actual location
import productImage3 from '../assets/c.jpg'; // Adjust path based on actual location
import productImage4 from '../assets/a.jpg'; // Adjust path based on actual location
import newImage1 from '../assets/d.jpg'; // New image 1
import newImage2 from '../assets/e.jpg'; // New image 2
import newImage3 from '../assets/f.jpg'; // New image 3
import newImage4 from '../assets/g.jpg'; // New image 4
import newImage5 from '../assets/b.jpg'; // New image 5
import newImage6 from '../assets/h.jpg'; // New image 6
import newImage7 from '../assets/e.jpg'; // New image 7

const products = [
  { img: productImage1, name: 'Product 1', price: '$38.99', rating: '5.0' },
  { img: productImage2, name: 'Product 2', price: '$32.99', rating: '4.5' },
  { img: productImage3, name: 'Product 3', price: '$45.00', rating: '4.8' },
  { img: productImage4, name: 'Product 4', price: '$29.99', rating: '4.2' }
];

const newProducts = [
  { img: newImage1, name: 'Summer Wind T-shirt', price: '$31.99', rating: '4.2' },
  { img: newImage2, name: 'Tailored Jacket', price: '$41.03', rating: '5.0' },
  { img: newImage3, name: 'Tailored Jacket', price: '$38.99', rating: '4.5' },
  { img: newImage4, name: 'Solid White Summer T-shirt', price: '$29.99', rating: '4.5' },
  { img: newImage5, name: 'Formal Classic Suit', price: '$50.00', rating: '4.0' },
  { img: newImage6, name: 'Classic Top', price: '$24.54', rating: '3.8' },
  { img: newImage7, name: 'White Solid Formal T-shirt', price: '$42.09', rating: '5.0' },
  { img: newImage1, name: 'Formal Jeans', price: '$38.99', rating: '5.0' },
  { img: newImage2, name: 'Name of the Product', price: '$38.99', rating: '5.0' },
  { img: newImage3, name: 'Name of the Product', price: '$38.99', rating: '5.0' },
  { img: newImage4, name: 'Name of the Product', price: '$56.59', rating: '5.0' }
];

const HomePage = () => {
  return (
    <div>
      {/* Top Section */}
      <div className="flex flex-col items-center bg-[#EFE8C2] pt-24">
        <main className="flex flex-col md:flex-row items-center justify-between mt-8 p-4">
          {/* Text Section */}
          <div className="md:w-1/2 text-center md:text-left md:pr-8">
            <h2 className="text-2xl font-bold mb-4 text-[#6F6A42]">Uncover and cultivate your distinctive style</h2>
            <p className="text-lg mb-4 text-[#6F6A42]">
              Lorem ipsum dolor sit amet consectetur. Faucibus odio gravida amet tellus adipiscing donec adipiscing dignissim.
            </p>
            <Link to="/shop">
              <button className="bg-[#6F6A42] text-white py-2 px-4 rounded shadow-md hover:bg-[#5e5940]">
                Explore Now
              </button>
            </Link>
          </div>

          {/* Image Section */}
          <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <img
              src={fashionImage}
              alt="Fashionable Clothing"
              className="w-full max-w-xl"
            />
          </div>
        </main>
      </div>

      {/* Section with White Background */}
      <div className="bg-white">
        {/* Best Selling Section */}
        <section className="mt-16 p-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#6F6A42]">Best Selling</h2>
          <p className="text-lg mb-8 text-[#6F6A42]">
            Cool & Trendy Clothes For You<br />
            Get in on the trend with our curated selection of best-selling style.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((product, index) => (
              <div key={index} className="flex flex-col items-center">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-auto object-cover rounded mb-2"
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold text-[#6F6A42]">{product.name}</h3>
                  <p className="text-base text-[#6F6A42]">{product.price}</p>
                  <p className="text-base text-[#6F6A42]">{product.rating}</p>
                </div>
                {/* Accessories Text Below Image */}
                <p className="text-base text-[#6F6A42] mt-2">
                  Accessories<br />
                  Lorem ipsum dolor sit amet consectetur. Mi enim a curabitur odio risus donec quis donec vel.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Products Section */}
        <section className="mt-16 p-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#6F6A42]">New Arrivals</h2>
          <p className="text-lg mb-8 text-[#6F6A42]">
            Discover the latest trends and find your new favorite pieces!
          </p>
          <p className="mt-4 text-lg text-[#6F6A42]">sale | hot | new arrival | accessories</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {newProducts.slice(0, 4).map((product, index) => (
              <div key={index} className="flex flex-col items-center">
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-auto object-cover rounded mb-2"
                />
                <div className="text-center">
                  <h3 className="text-lg font-bold text-[#6F6A42]">{product.name}</h3>
                  <p className="text-base text-[#6F6A42]">{product.price}</p>
                  <p className="text-base text-[#6F6A42]">{product.rating}</p>
                </div>
                {/* Accessories Text Below Image */}
                <p className="text-base text-[#6F6A42] mt-2">
                  Accessories<br />
                  Lorem ipsum dolor sit amet consectetur. Mi enim a curabitur odio risus donec quis donec vel.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cool and Trendy Clothes for You Section */}
        <section className="mt-16 p-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-[#6F6A42]">Cool and Trendy Clothes for You</h2>
          <div className="flex justify-center gap-4 mb-8">
            <img src={newImage5} alt="New Arrival 1" className="w-1/3 h-auto object-cover rounded" />
            <img src={newImage6} alt="New Arrival 2" className="w-1/3 h-auto object-cover rounded" />
            <img src={newImage7} alt="New Arrival 3" className="w-1/3 h-auto object-cover rounded" />
          </div>
          <p className="text-lg text-[#6F6A42]">
            Accessories<br />
            Lorem ipsum dolor sit amet consectetur. Mi enim a curabitur odio risus donec quis donec vel.
          </p>
        </section>
      </div>

      {/* Offer Section */}
      <div className="bg-[#EFE8C2] py-16 px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={fashionImage} // Replace with your actual image path
            alt="Fashion Offer"
            className="w-full max-w-md rounded shadow-md"
          />
        </div>
        {/* Offer Text Section */}
        <div className="md:w-1/2 text-center md:text-left md:pl-8">
          <h2 className="text-3xl font-bold mb-4 text-[#6F6A42]">Get 30% Off On All Orders</h2>
          <p className="text-lg mb-4 text-[#6F6A42]">
            Limited time offer! Don't miss out on this fantastic opportunity to save big on your favorite products.
          </p>
          <p className="text-xl font-bold text-[#6F6A42]">
        05 <span className="text-base text-[#6F6A42]">days</span> 
        08 <span className="text-base text-[#6F6A42]">hours</span> 
        03 <span className="text-base text-[#6F6A42]">days</span>
      </p>
          <Link to="/shop">
            <button className="bg-[#6F6A42] text-white py-2 px-4 rounded shadow-md hover:bg-[#5e5940]">
              Shop Now
            </button>
          </Link>
        </div>
      </div>

      {/* Clients Feedback Section */}
      <section className="py-16 px-4 bg-white text-center">
        <h2 className="text-3xl font-bold mb-4 text-[#6F6A42]">Clients Feedback</h2>
        <div className="flex flex-col md:flex-row justify-around">
          <div className="w-full md:w-1/3 p-4">
            <div className="bg-[#EFE8C2] p-6 rounded-lg shadow-lg">
              <img src={newImage1} alt="Client 1" className="w-16 h-16 rounded-full mx-auto mb-4" />
              <p className="mt-4 font-bold text-[#6F6A42]">- Alex J.</p>
              <p className="text-lg text-[#6F6A42]">
                "I love the quality of these clothes. The fit is perfect, and the designs are so trendy!"
              </p>
            
            </div>
          </div>
          <div className="w-full md:w-1/3 p-4">
            <div className="bg-[#EFE8C2] p-6 rounded-lg shadow-lg">
              <img src={newImage2} alt="Client 2" className="w-16 h-16 rounded-full mx-auto mb-4" />
              <p className="mt-4 font-bold text-[#6F6A42]">- Sarah L.</p>
              <p className="text-lg text-[#6F6A42]">
                "Great selection and fantastic customer service. Will definitely be coming back for more!"
              </p>
             
            </div>
          </div>
          <div className="w-full md:w-1/3 p-4">
            <div className="bg-[#EFE8C2] p-6 rounded-lg shadow-lg">
              <img src={newImage3} alt="Client 3" className="w-16 h-16 rounded-full mx-auto mb-4" />
              <p className="mt-4 font-bold text-[#6F6A42]">- Jamie R.</p>
              <p className="text-lg text-[#6F6A42]">
                "Absolutely love the new collection. The clothes are stylish and comfortable."
              </p>
              
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-[#6F6A42] py-8 px-4 text-white">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start">
        {/* Left Section - Logo */}
        <div className="md:w-1/4 mb-4 md:mb-0">
          <h1 className="text-2xl font-bold">Logo</h1>
        </div>

        {/* Center Section - Links */}
        <div className="md:w-1/2 flex flex-wrap justify-center md:justify-between mb-4 md:mb-0">
          <div className="w-full md:w-auto text-center md:text-left mb-4 md:mb-0">
            <h2 className="text-lg font-semibold mb-2">Products</h2>
            <ul>
              <li><a href="#overview" className="hover:underline">Overview</a></li>
              <li><a href="#pricing" className="hover:underline">Pricing</a></li>
              <li><a href="#releases" className="hover:underline">Releases</a></li>
              <li><a href="#shop" className="hover:underline">Shop</a></li>
            </ul>
          </div>
          <div className="w-full md:w-auto text-center md:text-left mb-4 md:mb-0">
            <h2 className="text-lg font-semibold mb-2">Social Media</h2>
            <ul>
              <li><a href="#about-us" className="hover:underline">About Us</a></li>
              <li><a href="#contact" className="hover:underline">Contact</a></li>
              <li><a href="#support" className="hover:underline">Support</a></li>
              <li><a href="#company" className="hover:underline">Company</a></li>
              <li><a href="#news" className="hover:underline">News</a></li>
            </ul>
          </div>
        </div>

        {/* Right Section - Newsletter Signup */}
        <div className="md:w-1/4 text-center md:text-right">
          <h2 className="text-lg font-semibold mb-2">Stay Up to Date</h2>
          <form className="flex flex-col items-center md:items-end">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 mb-2 border border-white rounded w-full md:w-auto bg-[#6F6A42] text-white"
            />
            <button
              type="submit"
              className="bg-[#6F6A42] text-white py-2 px-4 rounded shadow-md hover:bg-[#5e5940]"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </footer>
    </div>
  );
};

export default HomePage;
