import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Building2, Award, Users, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { hotelInfo, nearbyAttractions } from '../mock';

export const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About {hotelInfo.name}
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Your trusted partner for business and leisure stays in Navi Mumbai
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Welcome to Excellence
              </h2>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                {hotelInfo.description}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Located in the heart of Navi Mumbai's commercial district, Gold Crest Business Hotel has been serving discerning travelers for over 15 years. Our commitment to exceptional service, comfortable accommodations, and convenient location makes us the preferred choice for business professionals and tourists alike.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We pride ourselves on offering modern amenities, clean and well-maintained rooms, and a dedicated staff that goes above and beyond to ensure your stay is comfortable and memorable. Whether you're in town for business meetings, exploring local attractions, or just passing through, we provide the perfect base for your Navi Mumbai experience.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6"
                alt="Hotel Lobby"
                className="rounded-xl shadow-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1621293954908-907159247fc8"
                alt="Hotel Interior"
                className="rounded-xl shadow-lg h-64 w-full object-cover mt-8"
              />
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Why Choose Gold Crest?
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              <Card className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Prime Location</h3>
                  <p className="text-gray-600">
                    Just 2 km from Airoli Railway Station with easy access to major business hubs
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Modern Facilities</h3>
                  <p className="text-gray-600">
                    Well-equipped rooms with all modern amenities for your comfort
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Service</h3>
                  <p className="text-gray-600">
                    24/7 front desk and dedicated staff committed to your satisfaction
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Guest Focused</h3>
                  <p className="text-gray-600">
                    Personalized service tailored to meet your specific needs
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Nearby Attractions */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Explore Nearby Attractions
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {nearbyAttractions.map((attraction, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{attraction.name}</h3>
                    <p className="text-sm text-gray-600">{attraction.type}</p>
                    <p className="text-sm text-blue-600 font-medium mt-1">{attraction.distance} away</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Our Hospitality?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Book your stay today and discover why guests choose Gold Crest
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/booking">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
                Book Your Stay
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/rooms">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-lg">
                View Our Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
