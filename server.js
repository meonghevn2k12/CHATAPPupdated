const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let messages = []; // Lưu tin nhắn tạm thời

io.on('connection', (socket) => {
    // Gửi tin nhắn cũ cho user mới
    socket.emit('load messages', messages);

    // Nhận tin nhắn mới (gồm tên)
    socket.on('chat message', (msg) => {
        messages.push(msg);
        io.emit('chat message', msg); // Phát cho tất cả
    });
});

// Tự động xóa tin nhắn mỗi 5 phút
setInterval(() => {
    messages = [];
    io.emit('clear messages');
}, 5 * 60 * 1000);

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});