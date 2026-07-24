const cards = [
  {
    lead: "Abrir quando...",
    title: "Duvidar de si",
    body: [
      "Eu tenho orgulho de ter alguém como você ao meu lado, amor. E não vai ser a última vez que direi isso.",
      "Estar viva é a maior prova da sua força, você passou por muito e sentiu muito em sua vida. Mas mesmo tendo dificuldade, fica de pé.",
      "Inteligente é pouco pra te descrever, e não existe palavra que seria descrever demais. Impressionante é a sensação que eu sinto",
      "ao te ver, e tenha certeza que você é mais que capaz de conquistar tudo que deseja. Eu sempre vou acreditar no seu esforço independente de tudo."
    ]
  },
  {
    lead: "Abrir quando...",
    title: "Estiver exausta",
    body: [
      "Tudo pode parecer extremamente cansativo, e é. A verdade infelizmente vai ser essa até o fim de tudo. Mas",
      "não é como seu esforço também não valesse a pena. Todo trabalho que voce faz diariamente eu me pergunto se eu ia aguentar",
      "e sendo bem sincero, realmente sua força é fora do comum. Descansa vida, liga uma música, veja uma série e apenas distraia a mente.",
      "Em algum momento, pode ter certeza que darão valor. Nunca é ruim descansar, sempre é bom estar estável. Seja falando, ou só existindo.",
      "Você merece estar bem."
    ]
  },
  {
    lead: "Abrir quando...",
    title: "Precisar de um abraço",
    body: [
      "Acho que em toda minha vida eu não tinha encontrado alguém tão doce quanto Maria Letícia Araujo Queiroz Lacerda,",
      "na verdade acho que só minha mãe é doce assim. Tudo de bom e que existe você merece mais que tudo, não tenha dúvidas alguma disso.",
      "Eu AMO cada instante que eu passo ao seu lado, sua presença encanta. Eu estou aqui, e sempre vou estar.",
      "Conte comigo para tudo e independente da distância, sempre estarei disponível para o amor da minha vida!"
    ]
  },
  {
    lead: "Abrir quando...",
    title: "Estiver muito ansiosa",
    body: [
      "Se tem uma sensação que eu conheço, é essa. Dói, é agoniante, mas estamos aqui. Estamos vivos.",
      "Pode parecer besteira, mas sabia que as vezes serve mesmo identificar objetos ao seu redor? Faz a mente focar na realidade e eu achava besteira até testar.",
      "Agora, tirando métodos, se permita sentir amor! Tudo que precisar estarei disposto a ouvir e ajudar, quando se sentir ansiosa tenta lembrar do quer te deixa",
      "confortável, seja música, seja jogo, ou aquele vídeo engraçado salvo no tiktok. Prometo que a sensação vai dar uma aliviada e ai da ansiedade se ela continuar.",
      "Eu quero e espero que você fique bem sempre, e esteja confortável sempre."
    ]
  },
  {
    lead: "Abrir quando...",
    title: "Não estiver bem consigo",
    body: [
      "Delicado, mas, estamos juntos nessa. Não se cobra tanto amor, dê todo tempo necessário ao tempo.",
      "Não tem como se estender demais, mas não tenho como não dizer minha frase *queria te dar meus olhos*.",
      "Ai, amor, estarei junto a ti em todos os momentos. Bons, ruins, quando você se ama, quando você não se ama. Não minto quando falo que amo suas versões,",
      "afinal eu te amo por completo da ponta do pé até os fios do seu lindo cabelo. Não sou perfeito, e nem consigo resolver isso num piscar de olhos, mas",
      "eu tenho certeza que juntos podemos conseguir. Estarei sempre dando apoio e NUNCA, NUNCA irei deixar de AFIRMAR uma das poucas certezas que tenho sobre essa vida:",
      "Você é extremamente maravilhosa. E eu te quero e te amo, sempre."
    ]
  },
  {
    lead: "Abrir quando...",
    title: "Quiser lembrar",
    body: [
      "Esse cartãozinho é mais uma dedicatória, eu me acho chato falando que te amo sabia? Me pego imaginando você dizendo:",
      "*nossa que menino meloso mds* mas daí eu rio e penso, nossa, mas como é bom dizer que amo unicamente um serzinho tão incrível como ela.",
      "Em todas suas estações, quero estar presente. Acordar pensando no seu bom dia ou em ver seus olhinhos ao abrir a tela do celular é genuinamente uma dádiva.",
      "E como você mesma já sabe... Eu te amo. Você é incrível, e eu tenho a maior sorte de todas em te ter.",
      "Salvo seus audios rindo, salvo suas fotos independente de quais sejam pois você é linda a todo momento, e isso é muito especial para mim.",
      "Você, Malê, é muito especial para mim. Lembra quando você disse que me amava pela primeira vez? Bem baixinho?...",
      "Quase que eu não escuto, mas consigo sentir cada arrepio que eu senti depois de ouvir aquilo. Eu podia ter saído saltitando dali de felicidade.",
      "Espero que tenha gostado, você é incrível e nunca deixe alguém dizer o contrário."
    ]
  }
];

const grid = document.getElementById('grid');
const overlay = document.getElementById('overlay');
const letterTitle = document.getElementById('letter-title');
const letterBody = document.getElementById('letter-body');
const closeBtn = document.getElementById('closeBtn');

const sealSvg = `<svg viewBox="0 0 24 24"><path d="M12 21s-8-4.7-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.3-8 11-8 11z"/></svg>`;

cards.forEach((c, i) => {
  const btn = document.createElement('button');
  btn.className = 'envelope-btn';
  btn.setAttribute('aria-label', `${c.lead} ${c.title}`);
  btn.innerHTML = `
    <div class="envelope">
      <div class="seal">${sealSvg}</div>
      <div class="label"><span class="lead">${c.lead}</span>${c.title}</div>
    </div>
  `;
  btn.addEventListener('click', () => openLetter(i));
  grid.appendChild(btn);
});

function openLetter(i){
  const c = cards[i];
  letterTitle.textContent = `${c.lead} ${c.title}`;
  letterBody.innerHTML = c.body.map(p => `<p>${p}</p>`).join('');
  overlay.classList.add('open');
  closeBtn.focus();
  document.body.style.overflow = 'hidden';
}

function closeLetter(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeLetter);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLetter(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLetter(); });