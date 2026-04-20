import { Server } from 'socket.io';
import { createServer } from 'http';

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

// Map untuk menyimpan data ruangan sementara
// Key: roomCode, Value: { creatorIp: string, socketId: string }
const activeRooms = new Map();

io.on('connection', (socket) => {
  const clientIp = socket.handshake.address;
  console.log(`🔌 Client Terhubung: ${socket.id} (IP: ${clientIp})`);

  // 1. Web App membuat ruangan dengan Pairing Code
  socket.on('join_room', (roomCode) => {
    socket.join(roomCode);
    activeRooms.set(roomCode, { 
      creatorIp: clientIp, 
      socketId: socket.id 
    });
    console.log(`🏠 Ruangan [${roomCode}] dibuat oleh ${socket.id} dengan IP: ${clientIp}`);
  });

  // 2. Mobile App menyambungkan/mengirim data
  socket.on('send_heart_rate', (data) => {
    const targetRoom = activeRooms.get(data.room);

    if (targetRoom) {
      // VALIDASI JARINGAN (IP)
      if (targetRoom.creatorIp === clientIp) {
        // Jika IP Cocok, teruskan data ke Web App
        io.to(data.room).emit('receive_heart_rate', data.bpm);
        // Beritahu pengirim (Mobile) bahwa pairing sukses
        socket.emit('pairing_status', { success: true, message: "Terhubung (Satu Jaringan)" });
      } else {
        // Jika IP Beda, tolak koneksi demi keamanan
        socket.emit('pairing_status', { 
          success: false, 
          message: "Gagal: Perangkat harus berada di jaringan Wi-Fi yang sama!" 
        });
        console.log(`⚠️ Akses ditolak untuk Ruangan [${data.room}]: IP Berbeda (${clientIp} vs ${targetRoom.creatorIp})`);
      }
    }
  });

  socket.on('disconnect', () => {
    // Bersihkan data ruangan jika socket yang buat ruangan terputus
    for (const [code, info] of activeRooms.entries()) {
      if (info.socketId === socket.id) {
        activeRooms.delete(code);
        console.log(`🗑️ Ruangan [${code}] dihapus karena pembuat terputus.`);
      }
    }
    console.log(`❌ Client Terputus: ${socket.id}`);
  });
});

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(`🌟 Backend AuroraMed WebSocket Server berjalan pada port ${PORT}...`);
});
