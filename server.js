const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let messages = []; // Lưu tin nhắn tạm thời

io.on('connection', (socket) => {
    // Gửi tin nhắn cũ cho user mới kết nối
    socket.emit('load messages', messages);

    // Nhận tin nhắn mới
    socket.on('chat message', (msg) => {
        messages.push(msg);
        io.emit('chat message', msg); // Phát cho tất cả user
    });
});

// Tự động xóa tin nhắn mỗi 5 phút
setInterval(() => {
    messages = [];
    io.emit('clear messages'); // Thông báo client xóa giao diện
}, 5 * 60 * 1000); // 5 phút = 300000 ms

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});