"use client";

import { Button, Card, CardBody, Input } from "@heroui/react";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      setIsSubscribed(true);
      console.log("Email subscribed:", email);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)`
          }}></div>
        </div>
        
        {/* Floating orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-white/5 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-20 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8">
                  <Image
                    src="/Group 2.png"
                    alt="EmbedPort Logo"
                    fill
                    className="drop-shadow-lg"
                  />
                </div>
                <span className="text-xl font-bold text-white">EmbedPort</span>
              </div>
              <nav className="hidden md:flex items-center gap-6">
                <a href="#" className="text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-xl hover:bg-white/10 backdrop-blur-sm">About</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-xl hover:bg-white/10 backdrop-blur-sm">Contact</a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-xl hover:bg-white/10 backdrop-blur-sm">Support</a>
              </nav>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.175, 0.885, 0.32, 1.275],
              delay: 0.2 
            }}
            className="mb-8"
          >
            <div className="relative w-24 h-24 mx-auto mb-6 group">
              <Image
                src="/Group 2.png"
                alt="Logo"
                fill
                className="drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
                priority
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-white/10 blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-8"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl mb-8">
              <div className="mb-6">
                <h1 className="text-6xl md:text-7xl font-black text-white mb-2 leading-none tracking-tight">
                  Coming
                  <span className="block bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent drop-shadow-lg">
                    Soon
                  </span>
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-white to-gray-400 mx-auto rounded-full"></div>
              </div>
              
              <div className="max-w-2xl mx-auto">
                <p className="text-2xl md:text-3xl text-gray-200 font-light mb-4 leading-relaxed">
                  Something incredible is brewing.
                </p>
                <p className="text-lg text-gray-400 font-medium leading-relaxed">
                  Get ready for the launch of <span className="text-white font-semibold">EmbedPort</span> - 
                  revolutionizing the way content is embedded and shared across the web.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Progress indicator */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-8"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl max-w-md mx-auto">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-sm text-gray-400 font-medium">Development Progress</span>
                <span className="text-sm font-bold text-white bg-white/10 px-3 py-1 rounded-full">87%</span>
              </div>
              <div className="w-full h-3 bg-gray-800/50 rounded-full overflow-hidden backdrop-blur-sm">
                <motion.div
                  className="h-full bg-gradient-to-r from-white to-gray-300 rounded-full shadow-lg"
                  initial={{ width: 0 }}
                  animate={{ width: "87%" }}
                  transition={{ duration: 2, delay: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Email subscription */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-8"
          >
            {!isSubscribed ? (
              <div className="max-w-lg mx-auto">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">Get Early Access</h3>
                  <p className="text-gray-400 text-sm">
                    Be the first to know when we launch. No spam, just updates.
                  </p>
                </div>
                
                <Card className="bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden rounded-3xl">
                  <CardBody className="p-8">
                    <div className="space-y-6">
                      <div className="relative">
                        <Input
                          type="email"
                          placeholder="Enter your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/10 border-white/20 text-white placeholder-gray-400 backdrop-blur-sm h-16 text-lg rounded-2xl"
                          variant="bordered"
                          color="primary"
                          size="lg"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
                        </div>
                      </div>
                      
                      <Button
                        color="primary"
                        onClick={handleSubscribe}
                        disabled={!email}
                        className="w-full h-16 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-sm border-white/20 hover:from-white/30 hover:to-white/20 text-white font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl shadow-xl"
                        size="lg"
                      >
                        <span className="mr-3">🚀</span>
                        Notify Me When Ready
                      </Button>
                      
                      <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
                        <p className="text-xs text-gray-400 text-center">
                          Join <span className="text-white font-semibold">2,847+</span> developers already waiting
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                className="max-w-lg mx-auto"
              >
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 shadow-2xl text-center">
                  <div className="text-4xl mb-4">🎉</div>
                  <h3 className="text-xl font-bold text-white mb-2">You're on the list!</h3>
                  <p className="text-green-200 font-medium">
                    We'll notify you as soon as EmbedPort launches. Get ready for something amazing!
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="relative z-20 bg-black border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-8 h-8">
                  <Image
                    src="/Group 2.png"
                    alt="EmbedPort Logo"
                    fill
                    className="drop-shadow-lg"
                  />
                </div>
                <span className="text-xl font-bold text-white">EmbedPort</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                Revolutionizing the way content is embedded and shared across the web. 
                Get ready for a new era of seamless integration.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Documentation</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Status</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">API Docs</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-gray-500 text-sm">
                © 2024 EmbedPort. All rights reserved.
              </div>
              
              <div className="flex items-center gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
