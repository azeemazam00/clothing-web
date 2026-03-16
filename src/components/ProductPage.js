import React from 'react';
import { useNavigate } from 'react-router-dom';
import cImage from '../assets/c.jpg'; // Import the image from src/assets/

const ProductPage = () => {
  const navigate = useNavigate(); // Initialize the useNavigate hook

  const products = Array(12).fill({
    name: "Sample Product",
    imageUrl: cImage, // Use the imported image
    price: "$199.99",
  });

  const handleShowDetail = () => {
    navigate('/product-detail'); // Navigate to ProductDetailPage
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      {/* Top Section */}
      <section className="w-full bg-[#6F6A42] text-white p-6 pt-24">
        <h2 className="text-4xl font-bold">Ladies Top</h2>
        <p className="mt-2 text-lg">
          Slash Sales begins in August. Get up to 80% Discount on all products{' '}
          <a href="#read-more" className="underline">
            Read More
          </a>
        </p>
      </section>

      {/* Main Content Section with Padding */}
      <div className="flex flex-1 mt-[72px]">
        {/* Sidebar Filters */}
        <aside className="w-1/4 bg-white p-4 shadow-md">
          <h3 className="text-xl font-bold mb-4">Filters</h3>

          {/* Prices */}
          <div className="mb-4">
            <h4 className="font-bold">Prices</h4>
            <p>Range $120 - $300</p>
          </div>

          {/* Filters */}
          <div className="mb-4">
            <h4 className="font-bold">Filters</h4>
            <label className="block">
              <input type="checkbox" className="mr-2" />
              Women
            </label>
            <label className="block">
              <input type="checkbox" className="mr-2" />
              Men
            </label>
            <label className="block">
              <input type="checkbox" className="mr-2" />
              Girls
            </label>
            <label className="block">
              <input type="checkbox" className="mr-2" />
              Babies
            </label>
          </div>

          {/* Brands */}
          <div className="mb-4">
            <h4 className="font-bold">Brands</h4>
            {["Victoria’s Secret", "Dior", "Gucci", "Fendi", "Prada", "Versace", "Dolce & Gabbana", "Zara", "Chanel", "+ 234 more"].map((brand) => (
              <label className="block" key={brand}>
                <input type="checkbox" className="mr-2" />
                {brand}
              </label>
            ))}
          </div>

          {/* Categories */}
          <div className="mb-4">
            <h4 className="font-bold">Categories</h4>
            {["Dresses", "Tops", "Lingerie & Lounge Wear", "Blouse", "Vintage", "+ 4 more"].map((category) => (
              <label className="block" key={category}>
                <input type="checkbox" className="mr-2" />
                {category}
              </label>
            ))}
          </div>

          {/* Size */}
          <div className="mb-4">
            <h4 className="font-bold">Size</h4>
            {["Medium", "Large", "Plus Size", "Sexy Plus Size"].map((size) => (
              <label className="block" key={size}>
                <input type="checkbox" className="mr-2" />
                {size}
              </label>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <main className="w-3/4 p-4">
          <h2 className="text-2xl font-bold mb-6">Product Listings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div key={index} className="bg-white p-4 shadow rounded-lg">
                <img src={product.imageUrl} alt={product.name} className="mb-4 w-full" />
                <h3 className="text-lg font-bold">{product.name}</h3>
                <p className="text-gray-700">{product.price}</p>
                <button
                  className="bg-blue-500 text-white py-2 px-4 rounded mt-2"
                  onClick={handleShowDetail}
                >
                  Show Detail
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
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

export default ProductPage;
