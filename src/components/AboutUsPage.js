import React from 'react';
import yourImage from '../assets/a.jpg'; // Update the image path as needed
import missionImage from '../assets/g.jpg'; // Add another image for the mission section
import teamMember1 from '../assets/i.jpg'; // Image for team member 1
import teamMember2 from '../assets/j.jpg'; // Image for team member 2
import teamMember3 from '../assets/i.jpg'; // Image for team member 3
import teamMember4 from '../assets/j.jpg'; // Image for team member 4

const AboutUsPage = () => {
  return (
    <div className="flex flex-col p-8 pt-24 bg-gray-50 min-h-screen">
      {/* First Section */}
      <div className="flex flex-col md:flex-row items-center mb-12">
        {/* Left side: Text content */}
        <div className="md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-xl mb-4">
            Welcome to <strong>Logo</strong>, your ultimate destination for cool and trendy fashion! 
            At <strong>Logo</strong>, we are dedicated to providing the latest styles that resonate with 
            the vibrant and dynamic spirit of today's youth. Our collection is carefully curated to ensure 
            that every piece embodies the cutting-edge trends and timeless coolness that define your 
            unique style.
          </p>
        </div>

        {/* Right side: Image */}
        <div className="md:w-1/2 flex justify-center">
          <img 
            src={yourImage} 
            alt="Fashionable Clothing" 
            className="w-full h-auto max-w-sm object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Second Section */}
      <div className="flex flex-col md:flex-row items-center mb-12">
        {/* Left side: Image */}
        <div className="md:w-1/2 flex justify-center mb-6 md:mb-0">
          <img 
            src={missionImage} 
            alt="Our Mission" 
            className="w-full h-auto max-w-sm object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Right side: Text content */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
          <p className="text-xl">
            Our mission is simple: to inspire and empower youngsters to express themselves through fashion. 
            Whether you're looking for the perfect outfit for a night out, a casual day at school, or anything 
            in between, <strong>Logo</strong> has you covered. We believe in fashion as a form of self-expression, 
            and our diverse range of clothing is designed to cater to every mood and moment.
          </p>
        </div>
      </div>

      {/* Our Team Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-6">Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Team Member 1 */}
          <div className="flex flex-col items-center">
            <img 
              src={teamMember1} 
              alt="Team Member 1" 
              className="w-full h-auto max-w-xs object-cover rounded-full shadow-lg mb-4"
            />
            <p className="text-xl font-semibold">Team Member 1</p>
            <p className="text-gray-600">Position</p>
          </div>

          {/* Team Member 2 */}
          <div className="flex flex-col items-center">
            <img 
              src={teamMember2} 
              alt="Team Member 2" 
              className="w-full h-auto max-w-xs object-cover rounded-full shadow-lg mb-4"
            />
            <p className="text-xl font-semibold">Team Member 2</p>
            <p className="text-gray-600">Position</p>
          </div>

          {/* Team Member 3 */}
          <div className="flex flex-col items-center">
            <img 
              src={teamMember3} 
              alt="Team Member 3" 
              className="w-full h-auto max-w-xs object-cover rounded-full shadow-lg mb-4"
            />
            <p className="text-xl font-semibold">Team Member 3</p>
            <p className="text-gray-600">Position</p>
          </div>

          {/* Team Member 4 */}
          <div className="flex flex-col items-center">
            <img 
              src={teamMember4} 
              alt="Team Member 4" 
              className="w-full h-auto max-w-xs object-cover rounded-full shadow-lg mb-4"
            />
            <p className="text-xl font-semibold">Team Member 4</p>
            <p className="text-gray-600">Position</p>
          </div>
        </div>
      </div>

      {/* Stay in the Loop Section */}
<div className="bg-[#6F6A42] p-4 text-white flex flex-col md:flex-row items-center justify-between">
  {/* Left: Text content */}
  <div className="md:w-1/2 mb-4 md:mb-0">
    <h2 className="text-xl font-bold">Stay in the loop</h2>
    <p className="text-sm">
      Subscribe to receive the latest news and updates about TDA. <br />
      We promise not to spam you!
    </p>
  </div>

  {/* Right: Input form */}
  <div className="md:w-1/2 flex flex-col md:flex-row items-center">
    <input
      type="email"
      placeholder="Enter your email address"
      className="p-2 rounded-md text-gray-800 w-full md:w-auto md:flex-grow mb-3 md:mb-0 md:mr-3"
    />
    <button className="p-2 bg-white text-[#6F6A42] font-bold rounded-md w-full md:w-auto">
      Continue
    </button>
  </div>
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

export default AboutUsPage;
