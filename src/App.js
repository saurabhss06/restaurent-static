import React, { useState, useEffect } from 'react';
import { ChefHat, MapPin, Clock, Phone, Mail, Star, Utensils, Leaf, Award } from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <ChefHat className={`w-8 h-8 ${scrolled ? 'text-primary-600' : 'text-white'}`} />
              <span className={`text-2xl font-display font-bold ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Spice Heritage
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`font-medium transition-colors ${
                    scrolled 
                      ? 'text-gray-700 hover:text-primary-600' 
                      : 'text-white hover:text-orange-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2000"
            alt="Indian Food"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl animate-fade-in">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="w-6 h-6 text-gold-400 fill-gold-400" />
              <Star className="w-6 h-6 text-gold-400 fill-gold-400" />
              <Star className="w-6 h-6 text-gold-400 fill-gold-400" />
              <Star className="w-6 h-6 text-gold-400 fill-gold-400" />
              <Star className="w-6 h-6 text-gold-400 fill-gold-400" />
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight">
              Authentic Indian
              <span className="block text-primary-500">Flavors</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl">
              Experience the rich heritage of Indian cuisine with recipes passed down through generations
            </p>
            <button
              onClick={() => scrollToSection('menu')}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-xl"
            >
              Explore Our Menu
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800"
                  alt="Chef cooking"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-6 rounded-2xl shadow-xl">
                  <div className="text-4xl font-display font-bold">25+</div>
                  <div className="text-sm">Years Experience</div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-5xl font-display font-bold text-gray-900 mb-6">
                Our <span className="text-primary-600">Story</span>
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Founded in 1998, Spice Heritage has been serving authentic Indian cuisine to food lovers across the nation. Our recipes are treasured family secrets passed down through three generations of master chefs.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We source the finest spices directly from India and use traditional cooking methods to create dishes that transport you to the streets of Delhi, Mumbai, and beyond.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <Award className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">Award Winning</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">Fresh Ingredients</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <Utensils className="w-8 h-8 text-accent-600 mx-auto mb-2" />
                  <div className="font-semibold text-gray-900">Traditional Method</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gradient-to-b from-orange-50 to-white pattern-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold text-gray-900 mb-4">
              Signature <span className="text-primary-600">Dishes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our carefully curated menu featuring the best of North and South Indian cuisine
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                  {item.badge && (
                    <div className="absolute top-4 right-4 bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.badge}
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-600">{item.price}</span>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold text-gray-900 mb-4">
              Food <span className="text-primary-600">Gallery</span>
            </h2>
            <p className="text-xl text-gray-600">A visual feast of our culinary creations</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl aspect-square group cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Dish ${index + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display font-bold mb-4">
              Visit <span className="text-primary-500">Us</span>
            </h2>
            <p className="text-xl text-gray-300">We'd love to serve you</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-2xl text-center hover:bg-gray-750 transition-colors">
              <MapPin className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold mb-3">Location</h3>
              <p className="text-gray-300">123 Curry Lane, Spice District</p>
              <p className="text-gray-300">Mumbai, Maharashtra 400001</p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl text-center hover:bg-gray-750 transition-colors">
              <Clock className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold mb-3">Hours</h3>
              <p className="text-gray-300">Monday - Friday: 11 AM - 10 PM</p>
              <p className="text-gray-300">Saturday - Sunday: 11 AM - 11 PM</p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl text-center hover:bg-gray-750 transition-colors">
              <Phone className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold mb-3">Contact</h3>
              <p className="text-gray-300">+91 98765 43210</p>
              <p className="text-gray-300">hello@spiceheritage.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <ChefHat className="w-6 h-6 text-primary-500" />
              <span className="text-xl font-display font-bold">Spice Heritage</span>
            </div>
            <p className="text-gray-400 text-center md:text-right">
              © 2024 Spice Heritage. All rights reserved. | Crafted with love and spices
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Menu Items Data
const menuItems = [
  {
    name: 'Butter Chicken',
    description: 'Tender chicken in rich tomato-based creamy curry',
    price: '₹450',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800',
    badge: 'Best Seller'
  },
  {
    name: 'Biryani',
    description: 'Aromatic basmati rice with spiced meat and saffron',
    price: '₹380',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800',
    badge: 'Chef Special'
  },
  {
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato masala',
    price: '₹180',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800'
  },
  {
    name: 'Tandoori Platter',
    description: 'Assorted tandoor-grilled meats and vegetables',
    price: '₹650',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800'
  },
  {
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese grilled to perfection',
    price: '₹320',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800'
  },
  {
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils in buttery tomato gravy',
    price: '₹280',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800'
  }
];

// Gallery Images
const galleryImages = [
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600',
  'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=600',
  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600',
  'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=600',
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600',
  'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=600',
  'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=600',
  'https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=600'
];

export default App;
