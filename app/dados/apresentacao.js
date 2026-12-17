/* Conteúdo da tela inicial do Tulip Devocionais.
   Para publicar uma alteração aqui, aumente também VERSAO em sw.js. */
window.APRESENTACAO = {

  /* Dedicatória do Pr. Eliezer: escrita por ele e recebida em 17/12/2026.
     O texto é dele: não alterar. Cada linha em branco separa um parágrafo.
     O app destaca sozinho as letras da lista (T, U, L, I, P) e o nome "TULIP Devocionais". */
  dedicatoria: `
Ao meu Senhor e Salvador Jesus Cristo. O que seria de mim sem a sua presença? Sou grato por sua graça, por seu amor e por cuidar de mim em cada momento da minha vida.

À minha amada Cristina, com quem tenho compartilhado tantas alegrias e também momentos difíceis. Quantas experiências vivemos juntos! A alegria de constituirmos nossa família, os momentos difíceis com o diagnóstico da minha doença de Parkinson.

Ela sempre tem estado ao meu lado nas consultas, nos tratamentos, na cirurgia e nas limitações do dia a dia. Como é precioso ver ela cumprir, com tanto amor, aquela promessa que fez quando nos casamos: estar comigo na saúde e na doença. Dificilmente me verão sem a presença da minha amada esposa. Agradeço a Deus pelo privilégio de caminhar ao seu lado.

Aos meus queridos filhos, genro e neto pelo carinho, pelo cuidado e por tudo o que temos aprendido juntos. Como é maravilhoso perceber que Deus tem usado nossas aflições para nos aproximar dele e uns dos outros.

À minha querida mãe, aos meus irmãos, à minha sogra e aos meus cunhados, por todo o amor, carinho e cuidado. Sou grato a Deus pela alegria de ter vocês em minha vida.

Aos meus queridos irmãos da Quinta Igreja Presbiteriana de Suzano, por todo o carinho, pelas orações e pelo apoio que sempre tenho recebido.

Aos amigos e diretores da empresa que faz parte da minha história há 36 anos, pela amizade, pela confiança e, especialmente, pela compreensão e pelo apoio que tenho recebido ao longo da minha caminhada com a doença de Parkinson.

Dedico também este devocional àqueles que, assim como eu, convivem com a doença de Parkinson e aos seus familiares.

Quando soube que a tulipa vermelha era o símbolo da doença de Parkinson, logo me lembrei das doutrinas da graça, conhecidas também como os cinco pontos do calvinismo e representadas pelo acróstico TULIP, em inglês:

T – Depravação Total (Total Depravity)
U – Eleição Incondicional (Unconditional Election)
L – Expiação Limitada (Limited Atonement)
I – Graça Irresistível (Irresistible Grace)
P – Perseverança dos Santos (Perseverance of the Saints)

Veja como é maravilhoso: a mesma flor que me faz lembrar da minha enfermidade também me faz recordar a tão grande salvação que Deus, por sua infinita graça, me concedeu.

Foi dessa associação que surgiu o nome TULIP Devocionais. Ele reúne duas realidades presentes em minha vida: a convivência com a doença de Parkinson e a certeza de que sou sustentado pela graça de Deus. Mais do que fazer referência à minha enfermidade, esse nome expressa aquilo que desejo compartilhar por meio destas mensagens: a graça de Deus, que nos salva, nos sustenta e nos dá esperança, mesmo em meio às aflições.

Meu desejo é que você encontre nestas mensagens o mesmo consolo, esperança e alegria que tenho encontrado na Palavra de Deus ao longo da minha caminhada com Cristo.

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
