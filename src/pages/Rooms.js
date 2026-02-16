import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Users, Maximize2, Bed, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { rooms } from '../mock';

export const Rooms = () => {
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Comfortable Rooms
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Choose from our selection of well-appointed rooms designed for your comfort and convenience
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <Card 
                key={room.id} 
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedRoom(room)}
              >
                <div className="relative h-72 overflow-hidden group">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{room.name}</h3>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-yellow-500 text-black hover:bg-yellow-600 text-lg px-3 py-1">
                        ₹{room.price}/night
                      </Badge>
                      <Badge variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white">
                        {room.maxGuests} Guests
                      </Badge>
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4">{room.description}</p>

                  {/* Room Details */}
                  <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center space-x-2">
                      <Maximize2 className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">{room.size}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bed className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">{room.bedType}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-700">Max {room.maxGuests}</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-gray-900 text-sm">Room Amenities:</h4>
                    {room.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/booking">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                      Book This Room
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Room Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What's Included in All Rooms
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Free Wi-Fi</h3>
              <p className="text-sm text-gray-600">High-speed internet in all rooms</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Air Conditioning</h3>
              <p className="text-sm text-gray-600">Climate control for your comfort</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Daily Housekeeping</h3>
              <p className="text-sm text-gray-600">Clean rooms every day</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Room Service</h3>
              <p className="text-sm text-gray-600">Available 24/7 for your convenience</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Book Your Perfect Room Today
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Experience comfort and quality at unbeatable prices
          </p>
          <Link to="/booking">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg">
              Make a Reservation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Rooms;
