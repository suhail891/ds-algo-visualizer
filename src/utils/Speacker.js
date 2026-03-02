export function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);

  speech.rate = 3;     // speech rate
  speech.pitch = 10;    // voice pitch
  speech.volume = 20;   // sound

  window.speechSynthesis.cancel(); // stop previous speech
  window.speechSynthesis.speak(speech);
}
