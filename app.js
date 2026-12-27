const $ = (id) => document.getElementById(id);
const clock = () => {
  const now = new Date();
  $('clock').textContent = now.toLocaleTimeString('pt-BR');
  $('date').textContent = now.toLocaleDateString('pt-BR', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
};
clock(); setInterval(clock, 1000);

function addMessage(who, message, cls='') {
  const p = document.createElement('p');
  p.className = cls;
  p.textContent = `${who}: ${message}`;
  $('messages').appendChild(p);
  $('messages').scrollTop = $('messages').scrollHeight;
}
function respond(raw) {
  const command = raw.trim();
  if (!command) return;
  addMessage('SENHOR AQUILES', command);
  const c = command.toLowerCase();
  let answer = 'Comando recebido. Esta interface está pronta para receber novas integrações.';
  if (c.includes('olá') || c.includes('ola') || c.includes('bom dia') || c.includes('boa noite')) answer = 'Saudações, senhor Aquiles. JARVIS 2.0 operacional.';
  else if (c.includes('horas') || c.includes('hora')) answer = `Agora são ${new Date().toLocaleTimeString('pt-BR')}.`;
  else if (c.includes('data')) answer = `Hoje é ${new Date().toLocaleDateString('pt-BR')}.`;
  else if (c.includes('status')) answer = 'Todos os módulos desta interface estão carregados.';
  addMessage('JARVIS', answer, 'system');
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(answer);
    utterance.lang = 'pt-BR';
    window.speechSynthesis.speak(utterance);
  }
}
$('command-form').addEventListener('submit', (event) => {
  event.preventDefault(); respond($('command').value); $('command').value = '';
});
$('mic').addEventListener('click', () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) { addMessage('JARVIS', 'Reconhecimento de voz não disponível neste navegador. Use o campo de texto.', 'system'); return; }
  const recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR'; recognition.interimResults = false;
  recognition.onstart = () => $('status').textContent = 'OUVINDO...';
  recognition.onend = () => $('status').textContent = 'SISTEMA ONLINE';
  recognition.onerror = () => addMessage('JARVIS', 'Não foi possível acessar o microfone. Verifique a permissão do navegador.', 'system');
  recognition.onresult = (event) => respond(event.results[0][0].transcript);
  recognition.start();
});
fetch('/api/status').then(r => r.json()).then(data => {
  $('status').textContent = data.status === 'online' ? 'SISTEMA ONLINE' : 'VERIFICAR SISTEMA';
}).catch(() => {});
