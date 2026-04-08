import React, { useState } from "react";
import { motion } from "motion/react";
import { X, Video, Mic, MicOff, VideoOff, MessageSquare, Users, Share2 } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { toast } from "sonner";

interface LiveSessionModalProps {
  onClose: () => void;
}

export function LiveSessionModal({ onClose }: LiveSessionModalProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, user: "Sarah Johnson", message: "Welcome everyone!", time: "2:01 PM", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
    { id: 2, user: "Mike Chen", message: "Can you explain hooks again?", time: "2:03 PM", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
    { id: 3, user: "Emma Davis", message: "Great session so far!", time: "2:05 PM", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" },
  ]);

  const participants = [
    { name: "Dr. Sarah Johnson", role: "Instructor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
    { name: "You", role: "Student", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" },
    { name: "Mike Chen", role: "Student", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
    { name: "Emma Davis", role: "Student", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100" },
  ];

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      user: "You",
      message: chatMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    };
    
    setMessages([...messages, newMessage]);
    setChatMessage("");
    toast.success("Message sent");
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="fixed inset-4 md:inset-8 bg-gray-900 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-gray-800 px-6 py-4 flex items-center justify-between border-b border-gray-700">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <span className="text-white font-semibold">React Hooks Deep Dive</span>
            </div>
            <Badge className="bg-red-500">LIVE</Badge>
            <div className="flex items-center gap-1 text-gray-300 text-sm">
              <Users className="w-4 h-4" />
              <span>{participants.length} participants</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-gray-700 rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Video Area */}
          <div className="flex-1 relative bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            {/* Simulated Video */}
            <div className="w-full h-full flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200"
                alt="Live Session"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Video Overlay Info */}
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge className="bg-black/60 backdrop-blur-sm text-white">
                <Video className="w-3 h-3 mr-1" />
                1080p
              </Badge>
              <Badge className="bg-black/60 backdrop-blur-sm text-white">
                42:15
              </Badge>
            </div>

            {/* Participant Thumbnails */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              {participants.slice(1, 4).map((participant, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="w-20 h-20 rounded-lg overflow-hidden border-2 border-white/20 relative"
                >
                  <img
                    src={participant.avatar}
                    alt={participant.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 backdrop-blur-sm px-2 py-1">
                    <p className="text-xs text-white truncate">{participant.name}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Controls */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsMuted(!isMuted);
                  toast.success(isMuted ? "Microphone on" : "Microphone muted");
                }}
                className={`p-3 rounded-full transition-colors ${
                  isMuted ? "bg-red-500 hover:bg-red-600" : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                {isMuted ? <MicOff className="w-5 h-5 text-white" /> : <Mic className="w-5 h-5 text-white" />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsVideoOff(!isVideoOff);
                  toast.success(isVideoOff ? "Camera on" : "Camera off");
                }}
                className={`p-3 rounded-full transition-colors ${
                  isVideoOff ? "bg-red-500 hover:bg-red-600" : "bg-gray-700 hover:bg-gray-600"
                }`}
              >
                {isVideoOff ? <VideoOff className="w-5 h-5 text-white" /> : <Video className="w-5 h-5 text-white" />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowChat(!showChat)}
                className="p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                <MessageSquare className="w-5 h-5 text-white" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toast.success("Screen sharing started")}
                className="p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition-colors"
              >
                <Share2 className="w-5 h-5 text-white" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="p-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors ml-2"
              >
                <X className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>

          {/* Chat Sidebar */}
          {showChat && (
            <motion.div
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col"
            >
              <div className="px-4 py-3 border-b border-gray-700">
                <h3 className="text-white font-semibold">Live Chat</h3>
                <p className="text-xs text-gray-400">{messages.length} messages</p>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex gap-2"
                  >
                    <img
                      src={msg.avatar}
                      alt={msg.user}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-semibold text-white">{msg.user}</span>
                        <span className="text-xs text-gray-400">{msg.time}</span>
                      </div>
                      <p className="text-sm text-gray-300 mt-1">{msg.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-700">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="bg-indigo-500 hover:bg-indigo-600"
                  >
                    Send
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </>
  );
}