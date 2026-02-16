import React from 'react';
import { Link } from 'react-router-dom';
import { Wifi, Coffee, Car, Wind, Clock, Shirt, ConciergeBell, Home, UtensilsCrossed, Ban, Baby, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { amenities } from '../mock';

const iconMap = {
  Wifi, Coffee, Car, Wind, Clock, Shirt, ConciergeBell, Home, UtensilsCrossed, Ban, Baby
};

export const Amenities = () => {
  const renderIcon = (iconName) => {
    const Icon = iconMap[iconName] || CheckCircle2;
    return <Icon className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Hotel Amenities
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Everything you need for a comfortable and convenient stay
            </p>
          </div>
        </div>
      </section>

      {/* Popular Amenities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Amenities
            </h2>
            <p className="text-lg text-gray-600">
              Complimentary services included with every stay
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {amenities.popular.map((amenity, index) => (
              <Card key={index} className="text-center hover:shadow-xl transition-shadow duration-300 border-2 border-blue-100">
                <CardContent className="p-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-blue-600">
                      {renderIcon(amenity.icon)}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{amenity.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Hotel Services
            </h2>
            <p className="text-lg text-gray-600">
              Professional services to make your stay hassle-free
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-blue-600">
                      {renderIcon(service.icon)}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{service.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Food & Drink */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Food & Drink
            </h2>
            <p className="text-lg text-gray-600">
              Dining options to satisfy your appetite
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {amenities.foodAndDrink.map((item, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="text-blue-600">
                        {renderIcon(item.icon)}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{item.name}</h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/restaurant">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                Learn More About Our Restaurant
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Hotel Policies
            </h2>
            <p className="text-lg text-gray-600">
              Important information about our facilities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {amenities.policies.map((policy, index) => (
              <div key={index} className={`bg-white rounded-xl p-6 text-center ${
                policy.allowed ? 'border-2 border-green-200' : 'border-2 border-gray-200'
              }`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  policy.allowed ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {policy.allowed ? (
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  ) : (
                    <XCircle className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <h3 className={`font-bold ${policy.allowed ? 'text-gray-900' : 'text-gray-500'}`}>
                  {policy.name}
                </h3>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Additional Information</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Children of all ages are welcome</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Extra beds available upon request (additional charges may apply)</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Valid ID proof required at check-in</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Smoking is prohibited in all rooms and indoor areas</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Experience Our Amenities
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Book your stay and enjoy all our facilities
          </p>
          <Link to="/booking">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
              Book Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Amenities;
