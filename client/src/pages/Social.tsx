import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Users,
  Phone,
  Archive,
  Plus,
  Send,
  Smile,
  Music,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Search,
  MoreVertical,
  Pin,
  Bell,
  Heart,
  Flame,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

// Mock data
const rooms = [
  { id: 1, emoji: "🌙", name: "Madrugada sem sono", desc: "Conversas profundas", online: 87 },
  { id: 2, emoji: "🎸", name: "Música & Inglês", desc: "Prática, lyrics e muito mais", online: 64, active: true },
  { id: 3, emoji: "🎬", name: "Séries & Filmes", desc: "Indicações e debates", online: 53 },
  { id: 4, emoji: "🔥", name: "Evolução Pessoal", desc: "Foco, disciplina e mindset", online: 102 },
  { id: 5, emoji: "☕", name: "Café & Conversa", desc: "Papo leve de todo dia", online: 77 },
];

const messages = [
  {
    id: 1,
    avatar: "V",
    name: "victor77",
    status: "Ouvindo The Smiths 🎧",
    time: "23:15",
    text: "Alguém aí curte Arctic Monkeys? 😍",
    reactions: [{ emoji: "🔥", count: 12 }],
  },
  {
    id: 2,
    avatar: "I",
    name: "isa.martins",
    status: "Estudando inglês 🇺🇸",
    time: "23:15",
    text: "Eu amo! Recomendo ouvir com legenda, ajuda demais",
    reactions: [{ emoji: "💜", count: 8 }],
  },
  {
    id: 3,
    avatar: "G",
    name: "gabrielzin",
    status: "Modo foco ativado 🎯",
    time: "23:16",
    text: "Listening to AM right now 🎧",
    reactions: [{ emoji: "🔥", count: 6 }],
  },
  {
    id: 4,
    avatar: "L",
    name: "larissae",
    status: "Série: Friends S03E12 📺",
    time: "23:16",
    text: "Do I wanna know? é perfeita demais",
    reactions: [{ emoji: "✨", count: 7 }],
  },
];

const onlineUsers = [
  { id: 1, name: "victor77", status: "Ouvindo The Smiths 🎧", icon: "🎧", avatar: "V" },
  { id: 2, name: "isa.martins", status: "Estudando inglês 🇺🇸", icon: "📖", avatar: "I" },
  { id: 3, name: "gabrielzin", status: "Modo foco ativado 🎯", icon: "🎯", avatar: "G" },
  { id: 4, name: "larissae", status: "Friends S03E12 📺", icon: "▶️", avatar: "L" },
  { id: 5, name: "ana_", status: "Coffee lover ☕", icon: "💬", avatar: "A" },
  { id: 6, name: "matheus.sp", status: "Jogando Valorant 🎮", icon: "🎮", avatar: "M" },
];

const emoticons = ["😊", "🥹", "🤩", "😳", "🥰", "😍", "😭", "😂", "😼", "🥳", "😈", "💖"];

export default function Social() {
  const [soundOn, setSoundOn] = useState(true);
  const [nightMode, setNightMode] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(rooms[1]);
  const [messageInput, setMessageInput] = useState("");
  const [chatMessages, setChatMessages] = useState(messages);
  const [selectedUser, setSelectedUser] = useState(onlineUsers[1]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        avatar: "A",
        name: "alan",
        status: "Online",
        time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
        text: messageInput,
        reactions: [],
      };
      setChatMessages([...chatMessages, newMessage]);
      setMessageInput("");
    }
  };

  const handleAttention = () => {
    toast.success("Você chamou atenção da galera! 🎉");
    // Trigger shake animation
    const chatElement = document.getElementById("chat-window");
    if (chatElement) {
      chatElement.style.animation = "nudgeShake 0.5s ease-in-out";
      setTimeout(() => {
        chatElement.style.animation = "";
      }, 500);
    }
  };

  const filteredUsers = onlineUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-hidden relative">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Glow roxo no topo */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-10" />
        {/* Glow azul no centro */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-10" />
        {/* Glow rosa no rodapé */}
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-10" />
        {/* Estrelas */}
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(2px 2px at 20% 30%, white, rgba(255,255,255,0.2) 50%, transparent 50%)",
          backgroundSize: "200px 200px",
          opacity: 0.3,
        }} />
      </div>

      {/* Topbar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-[rgba(10,15,35,0.72)] border-b border-[rgba(120,90,255,0.25)]"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg" />
              <span className="font-bold text-lg">LOOKSAI</span>
            </div>

            {/* Nav items */}
            <div className="hidden md:flex gap-6">
              {["Social", "Mensagens", "Comunidades", "Ranking", "Configurações"].map((item) => (
                <button
                  key={item}
                  className={`text-sm font-medium transition-all ${
                    item === "Social"
                      ? "text-purple-400 border-b-2 border-purple-400"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* User profile */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium">alan</p>
              <p className="text-xs text-green-400">● Online</p>
            </div>
            <Avatar className="h-8 w-8 border border-purple-500">
              <AvatarFallback className="bg-purple-600">A</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="pt-20 pb-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[260px_1fr_280px] gap-6">
          {/* Sidebar Esquerda */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* Menu */}
            <Card className="bg-[rgba(30,25,60,0.5)] border-[rgba(120,90,255,0.2)] p-4 space-y-2">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-4">
                MSN DA GALERA
              </h3>
              {[
                { icon: MessageCircle, label: "Salas ao vivo", badge: "5" },
                { icon: MessageCircle, label: "Conversas", badge: "12" },
                { icon: Users, label: "Amigos", badge: "87" },
                { icon: Phone, label: "Chamadas", badge: null },
                { icon: Archive, label: "Arquivados", badge: null },
              ].map((item) => (
                <button
                  key={item.label}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-purple-500/20 transition-all group"
                >
                  <item.icon className="w-4 h-4 text-purple-400" />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="text-xs bg-purple-600 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </Card>

            {/* Salas em destaque */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider">
                  Salas em Destaque
                </h3>
                <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-2">
                {rooms.map((room) => (
                  <motion.button
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    whileHover={{ scale: 1.02 }}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedRoom.id === room.id
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 border border-purple-400"
                        : "bg-[rgba(30,25,60,0.5)] border border-[rgba(120,90,255,0.2)] hover:border-purple-400"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium">
                          {room.emoji} {room.name}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">{room.desc}</p>
                      </div>
                    </div>
                    <p className="text-xs text-green-400 mt-2">online: {room.online}</p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Tocando agora */}
            <Card className="bg-[rgba(30,25,60,0.8)] border-purple-500/50 p-3 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-purple-300">🎵 TOCANDO AGORA</h3>
                <button className="text-gray-400 hover:text-white text-xs">✕</button>
              </div>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8 border border-purple-500">
                  <AvatarFallback className="bg-purple-600 text-xs">A</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium">alan</p>
                  <p className="text-xs text-green-400">● Online</p>
                </div>
              </div>
              <p className="text-xs text-gray-300">Estudando The Smiths 🇺🇸</p>
              <p className="text-xs text-purple-300">Linkin Park</p>
              <p className="text-xs text-gray-400 italic">"Alguém aí curte Arctic..."</p>
              <div className="flex gap-2 pt-2">
                <button className="flex-1 h-6 flex items-center justify-center text-xs hover:bg-purple-500/20 rounded">
                  📞
                </button>
                <button className="flex-1 h-6 flex items-center justify-center text-xs hover:bg-purple-500/20 rounded">
                  🔊
                </button>
                <button className="flex-1 h-6 flex items-center justify-center text-xs hover:bg-purple-500/20 rounded">
                  🎮
                </button>
              </div>
            </Card>
          </motion.div>

          {/* Conteúdo Central */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Hero */}
            <Card className="bg-gradient-to-r from-purple-600/30 to-blue-600/30 border-purple-500/50 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold mb-2">MSN da Galera 👥</h1>
                  <p className="text-gray-300">Conecte, converse, evolua junto.</p>
                  <div className="flex gap-2 mt-4">
                    {["Online", "Ausente", "Invisível"].map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant={status === "Online" ? "default" : "outline"}
                        className={status === "Online" ? "bg-purple-600 hover:bg-purple-700" : ""}
                      >
                        {status}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-400">125</p>
                      <p className="text-xs text-gray-400">Online</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-purple-400">18</p>
                      <p className="text-xs text-gray-400">Salas</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-400">342</p>
                      <p className="text-xs text-gray-400">Mensagens</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-pink-400">7</p>
                      <p className="text-xs text-gray-400">Chamadas</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Chat */}
            <Card className="bg-[rgba(20,15,40,0.8)] border-purple-500/30 flex flex-col h-[500px]">
              {/* Chat header */}
              <div className="border-b border-purple-500/30 p-4 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold">
                    {selectedRoom.emoji} {selectedRoom.name}
                  </h2>
                  <p className="text-xs text-green-400">● {selectedRoom.online} online</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <Users className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <Pin className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <Bell className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div id="chat-window" className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3"
                  >
                    <Avatar className="h-8 w-8 border border-purple-500/50 shrink-0">
                      <AvatarFallback className="bg-purple-600 text-xs">
                        {msg.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-purple-300">{msg.name}</p>
                        <p className="text-xs text-gray-500">· {msg.status}</p>
                        <p className="text-xs text-gray-600">· {msg.time}</p>
                      </div>
                      <div className="bg-[rgba(100,80,200,0.2)] border border-purple-500/30 rounded-lg p-3 mt-1">
                        <p className="text-sm text-gray-100">{msg.text}</p>
                      </div>
                      {msg.reactions.length > 0 && (
                        <div className="flex gap-2 mt-2">
                          {msg.reactions.map((reaction, idx) => (
                            <button
                              key={idx}
                              className="text-xs bg-purple-600/30 hover:bg-purple-600/50 px-2 py-1 rounded-full transition-all"
                            >
                              {reaction.emoji} {reaction.count}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Emoticons */}
              <div className="border-t border-purple-500/30 p-3 flex gap-2 overflow-x-auto">
                {emoticons.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setMessageInput(messageInput + emoji)}
                    className="text-2xl hover:scale-125 transition-transform"
                  >
                    {emoji}
                  </button>
                ))}
                <button className="text-xl ml-auto">→</button>
              </div>

              {/* Input */}
              <div className="border-t border-purple-500/30 p-4 space-y-3">
                <div className="flex gap-2">
                  <Input
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Digite sua mensagem..."
                    className="bg-[rgba(100,80,200,0.1)] border-purple-500/30 text-white placeholder:text-gray-500"
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-10 w-10 p-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex gap-2 flex-wrap">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-purple-500/30 hover:bg-purple-600/20 text-xs"
                    onClick={handleAttention}
                  >
                    📞 Chamar atenção
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-purple-500/30 hover:bg-purple-600/20 text-xs"
                  >
                    🎵 Enviar som
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-purple-500/30 hover:bg-purple-600/20 text-xs"
                  >
                    😀 Enviar sticker
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-purple-500/30 hover:bg-purple-600/20 text-xs"
                  >
                    📎 Enviar arquivo
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Sidebar Direita */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* Online agora */}
            <Card className="bg-[rgba(30,25,60,0.5)] border-[rgba(120,90,255,0.2)] p-4 space-y-4">
              <h3 className="text-sm font-bold text-purple-300">ONLINE AGORA (125)</h3>
              <div className="relative">
                <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-500" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar pessoas..."
                  className="pl-8 bg-[rgba(100,80,200,0.1)] border-purple-500/30 text-white placeholder:text-gray-500 text-sm"
                />
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredUsers.map((user) => (
                  <motion.button
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    whileHover={{ x: 4 }}
                    className={`w-full text-left p-2 rounded-lg transition-all ${
                      selectedUser.id === user.id
                        ? "bg-purple-600/30 border border-purple-400"
                        : "hover:bg-purple-600/20"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Avatar className="h-7 w-7 border border-purple-500/50">
                        <AvatarFallback className="bg-purple-600 text-xs">
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium truncate">{user.name}</p>
                        <p className="text-xs text-gray-400 truncate">{user.status}</p>
                      </div>
                      <span className="text-sm">{user.icon}</span>
                    </div>
                  </motion.button>
                ))}
              </div>

              <Button variant="outline" className="w-full text-xs border-purple-500/30 hover:bg-purple-600/20">
                Ver todos
              </Button>
            </Card>

            {/* Perfil rápido */}
            <Card className="bg-[rgba(30,25,60,0.5)] border-[rgba(120,90,255,0.2)] p-4 space-y-4">
              <div className="text-center">
                <Avatar className="h-16 w-16 border-2 border-purple-500 mx-auto mb-3">
                  <AvatarFallback className="bg-purple-600 text-lg">
                    {selectedUser.avatar}
                  </AvatarFallback>
                </Avatar>
                <h3 className="font-semibold text-sm">{selectedUser.name}</h3>
                <p className="text-xs text-purple-300">Nível 23</p>
                <p className="text-xs text-gray-400 mt-2">{selectedUser.status}</p>
                <p className="text-xs text-orange-400 mt-1">Ofensiva: 12 dias 🔥</p>
              </div>

              <div className="border-t border-purple-500/30 pt-3">
                <p className="text-xs font-bold text-purple-300 mb-2">TOCANDO AGORA</p>
                <p className="text-xs font-medium">Arctic Monkeys</p>
                <p className="text-xs text-gray-400">Do I Wanna Know?</p>
                <div className="flex gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="flex-1 h-8 bg-gradient-to-t from-purple-600 to-purple-400 rounded-sm"
                      style={{
                        animation: `pulse ${0.5 + i * 0.1}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" className="flex-1 bg-purple-600 hover:bg-purple-700 text-xs h-8">
                  Mensagem
                </Button>
                <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-xs h-8">
                  Chamada
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Barra inferior */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-[rgba(10,15,35,0.72)] border-t border-[rgba(120,90,255,0.25)] z-40"
      >
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between text-xs">
          <button
            onClick={() => setSoundOn(!soundOn)}
            className="flex items-center gap-2 hover:text-purple-400 transition-colors"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            SOM: {soundOn ? "ON" : "OFF"} 🔊
          </button>

          <p className="text-gray-400">
            Conectado com 125 pessoas em 18 salas
          </p>

          <button
            onClick={() => setNightMode(!nightMode)}
            className="flex items-center gap-2 hover:text-purple-400 transition-colors"
          >
            {nightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            MODO {nightMode ? "MADRUGADA" : "DIA"} {nightMode ? "🌙" : "☀️"}
          </button>
        </div>
      </motion.div>

      <style>{`
        @keyframes nudgeShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
