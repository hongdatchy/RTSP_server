// index.js
const RtspServer = require('rtsp-streaming-server').default;

const server = new RtspServer({
  serverPort: 555,  // port producer gửi stream vào
  clientPort: 554,  // port client connect tới
  rtpPortStart: 10000,
  rtpPortCount: 10000
});

async function run() {
  try {
    await server.start();
    console.log('RTSP server running');
  } catch (e) {
    console.error(e);
  }
}

run();
// ffmpeg -re -stream_loop -1 -i video.mp4 -c copy -f rtsp rtsp://127.0.0.1:555/fake