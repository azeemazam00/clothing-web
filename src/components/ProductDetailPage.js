import React from 'react';
import { useLocation } from 'react-router-dom'; // For accessing state passed through navigation
import cImage from '../assets/e.jpg'; // Example image import
import similarImage1 from '../assets/a.jpg'; // Similar product images
import similarImage2 from '../assets/d.jpg';
import similarImage3 from '../assets/f.jpg';
import similarImage4 from '../assets/e.jpg';
import alsoLikeImage1 from '../assets/d.jpg'; // Customers also like product images
import alsoLikeImage2 from '../assets/d.jpg';
import alsoLikeImage3 from '../assets/d.jpg';
import alsoLikeImage4 from '../assets/d.jpg';

const ProductDetailPage = () => {
  const { state } = useLocation();
  const product = state?.product || {
    name: "Womens Denim Jacket (Blue)",
    imageUrl: cImage, // Example image
    price: "RS 700",
    description: "",
    category: "Tops",
    brand: "Sample Brand",
    size: "Medium",
    stock: "In Stock"
  };

  // Example additional images
  const additionalImages = Array(5).fill(cImage);

  // Similar products array with new image paths
  const similarProducts = [
    { id: 1, name: 'Womens Denim Jacket', imageUrl: similarImage1, price: 'RS 600' },
    { id: 2, name: 'Womens Denim Jacket', imageUrl: similarImage2, price: 'RS 650' },
    { id: 3, name: 'Womens Denim Jacket', imageUrl: similarImage3, price: 'RS 700' },
    { id: 4, name: 'Womens Denim Jacket', imageUrl: similarImage4, price: 'RS 750' }
  ];

  // Customers Also Like section
  const customersAlsoLike = [
    { id: 1, name: 'Womens Cotton Jacket', imageUrl: alsoLikeImage1, price: 'RS 500' },
    { id: 2, name: 'Womens Leather Jacket', imageUrl: alsoLikeImage2, price: 'RS 1000' },
    { id: 3, name: 'Womens Bomber Jacket', imageUrl: alsoLikeImage3, price: 'RS 850' },
    { id: 4, name: 'Womens Parka Jacket', imageUrl: alsoLikeImage4, price: 'RS 900' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <main className="flex-1 p-6 pt-24">
        <div className="container mx-auto bg-white shadow-md rounded-lg p-6">
          <div className="flex flex-col md:flex-row">
            {/* Left Section - Vertical Images */}
            <div className="md:w-1/4 mb-6 md:mb-0 flex flex-col items-center space-y-4">
              {additionalImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Additional ${index + 1}`}
                  className="w-24 h-auto rounded-lg"
                />
              ))}
            </div>

            {/* Center Section - Main Image */}
            <div className="md:w-1/2 flex justify-center mb-6 md:mb-0">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-96 h-auto rounded-lg"
              />
            </div>

            {/* Right Section - Product Details */}
            <div className="md:w-1/4 md:pl-6">
              <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
              <p className="text-lg text-gray-700 mb-4">{product.description}</p>
              <p className="text-xl font-semibold mb-4">{product.price}</p>
              <p className="text-md mb-4">Category: {product.category}</p>
              <p className="text-md mb-4">Brand: {product.brand}</p>
              <p className="text-md mb-4">Size: {product.size}</p>
              <p className="text-md mb-4">Stock: {product.stock}</p>

              {/* Best Offers Section */}
              <div className="bg-gray-100 p-4 rounded-lg mb-4">
                <h3 className="text-lg font-semibold mb-2">Best Offers</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Special offer: Get 25% off T&C</li>
                  <li>Bank offer: Get 30% off on Axis Bank Credit Card T&C</li>
                  <li>Wallet offer: Get 40% cashback via Paytm wallet on first transaction T&C</li>
                </ul>
              </div>

              <button
                className="text-white py-2 px-4 rounded shadow-md hover:bg-opacity-90"
                style={{ backgroundColor: '#6F6A42' }}
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="mt-8 bg-gray-50 p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Product Details</h3>
            <p className="text-lg mb-4">Blue washed jacket, has a spread collar, 4 pockets, button closure, long sleeves, straight hem</p>

            <h4 className="text-xl font-semibold mb-2">Size & Fit</h4>
            <p className="text-lg mb-4">The model (height 5'8") is wearing a size S</p>

            <h4 className="text-xl font-semibold mb-2">Material & Care</h4>
            <p className="text-lg mb-4">100% cotton</p>
            <p className="text-lg">Machine Wash</p>
          </div>

          {/* Similar Products Section */}
          <div className="mt-8 bg-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-6">Similar Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {similarProducts.map((product) => (
                <div key={product.id} className="border p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h4 className="text-lg font-semibold mb-2">{product.name}</h4>
                  <p className="text-md font-medium">{product.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Customers Also Like Section */}
          <div className="mt-8 bg-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-6">Customers Also Like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {customersAlsoLike.map((product) => (
                <div key={product.id} className="border p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h4 className="text-lg font-semibold mb-2">{product.name}</h4>
                  <p className="text-md font-medium">{product.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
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

export default ProductDetailPage;
