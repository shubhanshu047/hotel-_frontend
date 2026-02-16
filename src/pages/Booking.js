import React, { useState } from 'react';
import { Calendar, Users, Bed, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useToast } from '../hooks/use-toast';
import { hotelInfo, rooms } from '../mock';

export const Booking = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '1',
    roomType: '',
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const calculateNights = () => {
    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const diffTime = Math.abs(checkOut - checkIn);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 0;
  };

  const getSelectedRoom = () => {
    return rooms.find(room => room.id === parseInt(formData.roomType));
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    const room = getSelectedRoom();
    return nights > 0 && room ? nights * room.price : 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Booking Request Submitted!",
        description: `Your booking for ${calculateNights()} night(s) has been received. We'll confirm within 24 hours.`,
      });
      setIsSubmitting(false);
    }, 1500);
  };

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Book Your Stay
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Reserve your room at {hotelInfo.name} and enjoy a comfortable stay
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Reservation Details
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Check-in & Check-out */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="checkIn" className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Check-in Date *</span>
                        </Label>
                        <Input
                          id="checkIn"
                          name="checkIn"
                          type="date"
                          min={today}
                          value={formData.checkIn}
                          onChange={handleChange}
                          required
                          className="mt-2"
                        />
                        <p className="text-sm text-gray-500 mt-1">From {hotelInfo.checkIn}</p>
                      </div>

                      <div>
                        <Label htmlFor="checkOut" className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>Check-out Date *</span>
                        </Label>
                        <Input
                          id="checkOut"
                          name="checkOut"
                          type="date"
                          min={formData.checkIn || today}
                          value={formData.checkOut}
                          onChange={handleChange}
                          required
                          className="mt-2"
                        />
                        <p className="text-sm text-gray-500 mt-1">By {hotelInfo.checkOut}</p>
                      </div>
                    </div>

                    {/* Guests & Room Type */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="guests" className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>Number of Guests *</span>
                        </Label>
                        <Select 
                          value={formData.guests} 
                          onValueChange={(value) => handleSelectChange('guests', value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select guests" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Guest</SelectItem>
                            <SelectItem value="2">2 Guests</SelectItem>
                            <SelectItem value="3">3 Guests</SelectItem>
                            <SelectItem value="4">4 Guests</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="roomType" className="flex items-center space-x-2">
                          <Bed className="w-4 h-4" />
                          <span>Room Type *</span>
                        </Label>
                        <Select 
                          value={formData.roomType} 
                          onValueChange={(value) => handleSelectChange('roomType', value)}
                        >
                          <SelectTrigger className="mt-2">
                            <SelectValue placeholder="Select room" />
                          </SelectTrigger>
                          <SelectContent>
                            {rooms.map((room) => (
                              <SelectItem key={room.id} value={room.id.toString()}>
                                {room.name} - ₹{room.price}/night
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Guest Information</h3>
                      
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="mt-2"
                          />
                        </div>

                        <div>
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="your.email@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="mt-2"
                          />
                        </div>

                        <div>
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="mt-2"
                          />
                        </div>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                      {!isSubmitting && <CheckCircle2 className="ml-2 w-5 h-5" />}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Booking Summary</h3>
                  
                  {getSelectedRoom() && (
                    <div className="mb-6">
                      <img
                        src={getSelectedRoom().image}
                        alt={getSelectedRoom().name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h4 className="font-semibold text-gray-900">{getSelectedRoom().name}</h4>
                      <p className="text-sm text-gray-600">{getSelectedRoom().size} • {getSelectedRoom().bedType}</p>
                    </div>
                  )}

                  <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Check-in:</span>
                      <span className="font-medium text-gray-900">
                        {formData.checkIn || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Check-out:</span>
                      <span className="font-medium text-gray-900">
                        {formData.checkOut || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Nights:</span>
                      <span className="font-medium text-gray-900">
                        {calculateNights() || '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Guests:</span>
                      <span className="font-medium text-gray-900">
                        {formData.guests || '-'}
                      </span>
                    </div>
                  </div>

                  {getSelectedRoom() && calculateNights() > 0 && (
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">
                          ₹{getSelectedRoom().price} × {calculateNights()} night(s)
                        </span>
                        <span className="font-medium text-gray-900">
                          ₹{calculateTotal()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                        <span className="text-lg font-bold text-gray-900">Total</span>
                        <span className="text-2xl font-bold text-blue-600">
                          ₹{calculateTotal()}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Free Breakfast</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Free Wi-Fi</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Free Parking</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>24/7 Room Service</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
