/* Conteúdo da tela inicial do Tulip Devocionais.
   Para publicar uma alteração aqui, aumente também VERSAO em sw.js. */
window.APRESENTACAO = {

  /* Dedicatória do Pr. Eliezer: escrita por ele e recebida em 17/12/2026; revisada por ele em 01/01/2027.
     O texto é dele: não alterar. Cada linha em branco separa um parágrafo.
     O app destaca sozinho o nome "TULIP Devocionais". */
  dedicatoria: `
Ao meu Senhor e Salvador, Jesus Cristo. O que seria de mim sem a Sua presença? Sou eternamente grato por Sua graça, por Seu amor e por Seu cuidado em cada momento da minha vida. Em meio às alegrias e às dificuldades, tenho experimentado Sua bondade e fidelidade. Tudo o que sou e tudo o que tenho devo a Ele. A Ele seja toda a glória!

À minha amada esposa Cristina, com quem tenho compartilhado tantas alegrias e dificuldades. Como é precioso vê-la cumprir, com tanto amor, a promessa que fez quando nos casamos: estar comigo na saúde e na doença. Agradeço a Deus pelo privilégio de caminhar ao seu lado.

Aos meus queridos filhos, genro, neto, mãe, irmãos, sogra e cunhados, por todo o amor e cuidado. Sou grato a Deus por usar nossas aflições para nos aproximar dEle e uns dos outros.

Aos queridos irmãos da Quinta Igreja Presbiteriana de Suzano, pelo carinho, pelas orações e pelo apoio ao longo destes 27 anos de serviço como presbítero, seminarista e, agora, pastor desta igreja. Todas estas devocionais nasceram das mensagens ali ministradas.

Aos amigos e diretores da empresa onde trabalho há 37 anos, pela amizade, compreensão e apoio.

À minha médica, Dra. Sara Casagrande, e à equipe da Clínica Dommo, pelo cuidado e pelos avanços no tratamento da minha doença.

Dedico também estas mensagens àqueles que, assim como eu, convivem com a doença de Parkinson e aos seus familiares.

Quando soube que a tulipa vermelha era o símbolo da doença de Parkinson, logo me lembrei das doutrinas da graça, representadas pelo acróstico TULIP, em inglês. Que maravilhosa associação! A mesma flor que me faz lembrar da minha enfermidade também me faz recordar a tão grande salvação que Deus, por Sua infinita graça, me concedeu.

Assim nasceu o nome TULIP Devocionais, que expressa duas realidades da minha vida: a convivência com a doença de Parkinson e a certeza de que sou sustentado pela graça de Deus.

Meu desejo é que você encontre nestas mensagens o mesmo consolo, esperança e alegria que tenho encontrado na Palavra de Deus.

A Deus seja toda a glória!
`,

  /* Séries de devocionais mostradas na tela inicial.
     Hoje há uma só (Filipenses), com todas as devocionais de dados/devocionais.js.
     "descricao" está em branco: preencha com uma apresentação curta, se quiserem. */
  series: [
    {
      id: "filipenses",
      titulo: "Filipenses",
      livro: "Carta de Paulo aos Filipenses",
      descricao: ""
    }
  ],

  /* TULIP: resumo em palavras próprias do artigo "O que é TULIP? A sigla dos cinco pontos
     do calvinismo explicada", do Instituto Reformado de São Paulo. As referências bíblicas
     são as citadas no próprio artigo. */
  tulip: {
    intro: "TULIP é a sigla, em inglês, que resume os cinco pontos do calvinismo: cinco doutrinas sobre como Deus salva o pecador, confessadas pelas igrejas reformadas no Sínodo de Dort (1618–1619). Cada letra corresponde a uma doutrina.",
    pontos: [
      {
        letra: "T", ingles: "Total Depravity", nome: "Depravação total",
        texto: "O pecado atingiu todas as áreas do ser humano: mente, vontade, afetos e consciência. Isso não quer dizer que cada pessoa pratique todo o mal possível, mas que ninguém, por suas próprias forças, é capaz de buscar a Deus e agradá-lo para ser salvo. Por isso a salvação precisa ser inteiramente obra de Deus.",
        refs: []
      },
      {
        letra: "U", ingles: "Unconditional Election", nome: "Eleição incondicional",
        texto: "Antes da fundação do mundo, Deus escolheu em Cristo um povo para a salvação. A causa dessa escolha não está em méritos nem em uma fé prevista, mas somente na vontade soberana e graciosa de Deus.",
        refs: ["Efésios 1.4-5"]
      },
      {
        letra: "L", ingles: "Limited Atonement", nome: "Expiação limitada (ou definida)",
        texto: "A morte de Cristo tem valor infinito, suficiente para o mundo inteiro. Seu propósito, porém, foi salvar de fato aqueles que o Pai lhe deu, e não apenas tornar a salvação possível. O limite está na intenção, não no poder.",
        refs: ["João 10.11", "João 6.44"]
      },
      {
        letra: "I", ingles: "Irresistible Grace", nome: "Graça irresistível (ou vocação eficaz)",
        texto: "O evangelho é anunciado a todos, e esse chamado externo pode ser rejeitado. Quando o Espírito Santo chama eficazmente o eleito, ele renova o seu coração, e a pessoa vem a Cristo de livre vontade. Deus não força a vontade: ele a transforma.",
        refs: ["Lucas 19"]
      },
      {
        letra: "P", ingles: "Perseverance of the Saints", nome: "Perseverança dos santos",
        texto: "Quem foi verdadeiramente regenerado não cai definitivamente da graça: persevera na fé até o fim. Não por ser mais forte, mas porque Deus, que começou a boa obra, é fiel para completá-la. A perseverança se mostra nos frutos ao longo da vida, e não é licença para viver de qualquer modo.",
        refs: ["Filipenses 1.6", "1 João 2.19"]
      }
    ],
    nota: "A sigla não vem de Calvino: surgiu no início do século XX, em inglês, para ajudar estudantes a memorizar doutrinas muito mais antigas. Também não resume toda a teologia reformada, apenas a doutrina da salvação. Os cinco pontos formam um conjunto: cada um sustenta os demais.",
    fonte: {
      titulo: "O que é TULIP? (Instituto Reformado de São Paulo)",
      url: "https://institutoreformado.com.br/tulip/"
    }
  }
};
