import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Coffee, UtensilsCrossed, ConciergeBell, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { restaurant } from '../mock';

export const Restaurant = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={restaurant.image}
            alt="Restaurant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {restaurant.title}
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Delicious cuisine to satisfy your appetite
          </p>
        </div>
      </section>

      {/* Restaurant Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Dining Excellence
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {restaurant.description}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our restaurant serves a delightful array of dishes prepared by our experienced chefs. Whether you're looking for a quick breakfast before your meeting or a relaxing dinner after a long day, we have something for everyone.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We pride ourselves on using fresh ingredients and authentic recipes to create memorable dining experiences for our guests.
              </p>
            </div>
            <div className="relative">
              <img
                src={restaurant.image}
                alt="Restaurant Interior"
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Breakfast Buffet */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="overflow-hidden border-2 border-blue-200">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={restaurant.image}
                  alt="Breakfast Buffet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-12">
                <Badge className="bg-yellow-500 text-black hover:bg-yellow-600 mb-4">
                  Complimentary
                </Badge>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {restaurant.breakfast.title}
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {restaurant.breakfast.description}
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Breakfast Timings</div>
                      <div className="text-gray-600">{restaurant.breakfast.timing}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Coffee className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Buffet Style</div>
                      <div className="text-gray-600">Hot & Cold Options Available</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600">
              A variety of cuisines to choose from
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UtensilsCrossed className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Indian Cuisine</h3>
                <p className="text-gray-600">
                  Authentic Indian dishes prepared with traditional spices and recipes
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UtensilsCrossed className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Continental</h3>
                <p className="text-gray-600">
                  International favorites including pasta, steaks, and more
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UtensilsCrossed className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Chinese</h3>
                <p className="text-gray-600">
                  Popular Chinese dishes with authentic flavors
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Room Service */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                <ConciergeBell className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">24/7 Room Service</h2>
              <p className="text-xl text-blue-100 mb-6">
                Enjoy our delicious food in the comfort of your room, anytime you want
              </p>
              <div className="flex items-center justify-center space-x-2 text-blue-100">
                <Clock className="w-5 h-5" />
                <span className="text-lg">Available {restaurant.roomService.timing}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Experience Our Culinary Delights
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Book your stay and enjoy complimentary breakfast with every reservation
          </p>
          <Link to="/booking">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
              Book Your Stay Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Restaurant;
