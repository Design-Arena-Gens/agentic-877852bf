'use client';

import { useState } from 'react';
import { Heart, X, MessageCircle, Star, Settings, User, Sparkles } from 'lucide-react';

interface Profile {
  id: number;
  name: string;
  age: number;
  bio: string;
  interests: string[];
  image: string;
  distance: number;
}

const profiles: Profile[] = [
  {
    id: 1,
    name: "Sarah",
    age: 26,
    bio: "Adventure seeker 🌍 | Coffee enthusiast ☕ | Love hiking and trying new restaurants",
    interests: ["Travel", "Photography", "Cooking", "Yoga"],
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop",
    distance: 3
  },
  {
    id: 2,
    name: "Emma",
    age: 24,
    bio: "Artist & dreamer 🎨 | Dog mom 🐕 | Live music lover | Looking for genuine connections",
    interests: ["Art", "Music", "Dogs", "Reading"],
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=1000&fit=crop",
    distance: 5
  },
  {
    id: 3,
    name: "Jessica",
    age: 28,
    bio: "Fitness enthusiast 💪 | Foodie | Netflix binger | Let's grab a smoothie!",
    interests: ["Fitness", "Cooking", "Movies", "Traveling"],
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop",
    distance: 7
  },
  {
    id: 4,
    name: "Olivia",
    age: 25,
    bio: "Tech geek 👩‍💻 | Board game nerd | Cat lover | Looking for my player 2",
    interests: ["Gaming", "Technology", "Cats", "Hiking"],
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1000&fit=crop",
    distance: 4
  },
  {
    id: 5,
    name: "Sophia",
    age: 27,
    bio: "Yoga instructor 🧘‍♀️ | Plant mom 🌱 | Beach lover | Spreading positive vibes",
    interests: ["Yoga", "Meditation", "Nature", "Wellness"],
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=1000&fit=crop",
    distance: 6
  }
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<Profile[]>([]);
  const [activeTab, setActiveTab] = useState<'discover' | 'matches' | 'profile'>('discover');
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  const currentProfile = profiles[currentIndex];

  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeDirection(direction);

    setTimeout(() => {
      if (direction === 'right' && currentProfile) {
        setMatches([...matches, currentProfile]);
      }

      if (currentIndex < profiles.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        setCurrentIndex(0);
      }
      setSwipeDirection(null);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="text-pink-500" fill="currentColor" size={32} />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              HunnyBunny
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-pink-50 rounded-full transition">
              <Settings className="text-gray-600" size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'discover' && (
          <div className="max-w-md mx-auto">
            {currentProfile ? (
              <div className={`relative bg-white rounded-3xl shadow-2xl overflow-hidden transition-transform duration-300 ${
                swipeDirection === 'left' ? '-translate-x-[1000px] rotate-[-30deg]' :
                swipeDirection === 'right' ? 'translate-x-[1000px] rotate-[30deg]' : ''
              }`}>
                {/* Profile Image */}
                <div className="relative h-[600px]">
                  <img
                    src={currentProfile.image}
                    alt={currentProfile.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Profile Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <h2 className="text-3xl font-bold">{currentProfile.name}</h2>
                      <span className="text-2xl">{currentProfile.age}</span>
                      <Sparkles className="text-yellow-400" size={20} fill="currentColor" />
                    </div>
                    <p className="text-sm mb-3 opacity-90">📍 {currentProfile.distance} km away</p>
                    <p className="text-sm mb-4 leading-relaxed">{currentProfile.bio}</p>
                    <div className="flex flex-wrap gap-2">
                      {currentProfile.interests.map((interest) => (
                        <span
                          key={interest}
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-6 flex justify-center items-center space-x-6">
                  <button
                    onClick={() => handleSwipe('left')}
                    className="p-5 bg-white rounded-full shadow-lg hover:scale-110 transition-transform border-2 border-gray-200 hover:border-red-300"
                  >
                    <X className="text-red-500" size={32} strokeWidth={2.5} />
                  </button>
                  <button className="p-4 bg-white rounded-full shadow-lg hover:scale-110 transition-transform border-2 border-gray-200 hover:border-blue-300">
                    <Star className="text-blue-500" size={24} />
                  </button>
                  <button
                    onClick={() => handleSwipe('right')}
                    className="p-5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full shadow-lg hover:scale-110 transition-transform"
                  >
                    <Heart className="text-white" size={32} fill="currentColor" strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-2xl p-12 text-center">
                <Heart className="mx-auto mb-4 text-pink-500" size={64} />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">No more profiles!</h2>
                <p className="text-gray-600">Check back later for new matches</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'matches' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Matches ❤️</h2>
            {matches.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
                <MessageCircle className="mx-auto mb-4 text-purple-500" size={64} />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No matches yet</h3>
                <p className="text-gray-600">Start swiping to find your perfect match!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {matches.map((match) => (
                  <div
                    key={match.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  >
                    <div className="relative h-64">
                      <img
                        src={match.image}
                        alt={match.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        New Match!
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">
                        {match.name}, {match.age}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4">{match.bio}</p>
                      <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center space-x-2">
                        <MessageCircle size={20} />
                        <span>Send Message</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                  <User className="text-white" size={64} />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Your Profile</h2>
                  <p className="text-gray-600">Complete your profile to get better matches</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Age</label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Enter your age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Bio</label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent h-32"
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg transition">
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-around py-4">
            <button
              onClick={() => setActiveTab('discover')}
              className={`flex flex-col items-center space-y-1 ${
                activeTab === 'discover' ? 'text-pink-500' : 'text-gray-400'
              }`}
            >
              <Sparkles size={24} fill={activeTab === 'discover' ? 'currentColor' : 'none'} />
              <span className="text-xs font-medium">Discover</span>
            </button>
            <button
              onClick={() => setActiveTab('matches')}
              className={`flex flex-col items-center space-y-1 relative ${
                activeTab === 'matches' ? 'text-pink-500' : 'text-gray-400'
              }`}
            >
              <Heart size={24} fill={activeTab === 'matches' ? 'currentColor' : 'none'} />
              <span className="text-xs font-medium">Matches</span>
              {matches.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {matches.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex flex-col items-center space-y-1 ${
                activeTab === 'profile' ? 'text-pink-500' : 'text-gray-400'
              }`}
            >
              <User size={24} fill={activeTab === 'profile' ? 'currentColor' : 'none'} />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
