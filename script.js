// 1. Browser information
console.log(navigator.userAgent);

// Returns browser + OS details.
console.log(navigator.platform);
console.log(navigator.appName);
console.log(navigator.appVersion);

// 2. Online / Offline status
console.log(navigator.onLine);

// 3. Language
console.log(navigator.language);
console.log(navigator.languages);

// 4. Geolocation
navigator.geolocation.getCurrentPosition((pos) => {
  console.log(pos);
});
let watch_id = navigator.geolocation.watchPosition((position) => {
  console.log(position);
});
// console.log(watch_id);
// navigator.geolocation.clearWatch(watch_id);

// 5. Clipboard access
async function writeToClipboard() {
  await navigator.clipboard.writeText("Helllllo");
}
async function seeTextClipboard() {
  let text = await navigator.clipboard.readText();
  console.log("Clipboard:", text);
}
writeToClipboard();
seeTextClipboard();

// 6. Media devices (camera, mic)
async function startStream() {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });
  let videoElement = document.getElementById("camera");
  videoElement.srcObject = stream;
}
startStream();

// 7. Hardware info
console.log(navigator.hardwareConcurrency);
console.log(navigator.deviceMemory);
