# Gera app/dados/planos-biblia.js: a Bíblia inteira ou um Testamento, na ordem dos livros.
# Uso: perl ferramentas/gerar-planos-biblia.pl > app/dados/planos-biblia.js   (a lista de planos está em @planos)
# Os dias são equilibrados pelo tamanho dos capítulos (palavras-por-capitulo.tsv: livro, capítulo, palavras;
# contagem da King James, em domínio público, usada só como medida). Nenhum dia divide um capítulo nem mistura
# duas partes, e evita-se juntar livros no mesmo dia. NÃO regerar com outra divisão depois de publicado: o progresso é por número do dia.
use utf8; use strict; use FindBin; binmode STDOUT, ":utf8"; binmode STDERR, ":utf8";
my @livros = split /,/, "Gênesis,Êxodo,Levítico,Números,Deuteronômio,Josué,Juízes,Rute,1 Samuel,2 Samuel,1 Reis,2 Reis,1 Crônicas,2 Crônicas,Esdras,Neemias,Ester,Jó,Salmos,Provérbios,Eclesiastes,Cântico dos Cânticos,Isaías,Jeremias,Lamentações,Ezequiel,Daniel,Oseias,Joel,Amós,Obadias,Jonas,Miqueias,Naum,Habacuque,Sofonias,Ageu,Zacarias,Malaquias,Mateus,Marcos,Lucas,João,Atos,Romanos,1 Coríntios,2 Coríntios,Gálatas,Efésios,Filipenses,Colossenses,1 Tessalonicenses,2 Tessalonicenses,1 Timóteo,2 Timóteo,Tito,Filemom,Hebreus,Tiago,1 Pedro,2 Pedro,1 João,2 João,3 João,Judas,Apocalipse";
my @partes = (["Pentateuco", 1], ["Livros históricos", 6], ["Livros poéticos", 18], ["Profetas maiores", 23], ["Profetas menores", 28],
  ["Evangelhos", 40], ["Atos dos Apóstolos", 44], ["Cartas de Paulo", 45], ["Hebreus e cartas gerais", 58], ["Apocalipse", 66]);
# id, dias, título, o que se lê, de onde a onde, primeiro e último livro
my @planos = (
  ["biblia-180", 180, "Bíblia em 6 meses", "A Bíblia inteira", "de Gênesis a Apocalipse", 1, 66],
  ["biblia-270", 270, "Bíblia em 9 meses", "A Bíblia inteira", "de Gênesis a Apocalipse", 1, 66],
  ["biblia-365", 365, "Bíblia em 12 meses", "A Bíblia inteira", "de Gênesis a Apocalipse", 1, 66],
  ["velho-testamento-1-90", 90, "Velho Testamento 1: Lei e História", "Primeira etapa do Velho Testamento", "de Gênesis a Ester", 1, 17],
  ["velho-testamento-2-90", 90, "Velho Testamento 2: Poesia e Profetas", "Segunda etapa do Velho Testamento", "de Jó a Malaquias", 18, 39],
  ["novo-testamento-90", 90, "Novo Testamento em 3 meses", "O Novo Testamento", "de Mateus a Apocalipse", 40, 66],
);
my @tudo; open my $f, "<", "$FindBin::Bin/palavras-por-capitulo.tsv" or die $!;
while (<$f>) { s/\s+$//; my ($l, $c, $w) = split /\t/; push @tudo, { l => $l, c => $c, w => $w } }
die "capítulos: " . @tudo unless @tudo == 1189;
my %ini = map { $_->[1] => 1 } @partes;
sub gerar {
  my ($id, $N, $titulo, $que, $faixa, $de1, $ate) = @{ $_[0] };
  my @cap = grep { $_->{l} >= $de1 && $_->{l} <= $ate } @tudo; my @ps = grep { $_->[1] >= $de1 && $_->[1] <= $ate } @partes;
  my $total = 0; $total += $_->{w} for @cap; my $alvo = $total / $N; my $m = @cap;
  my @ac = (0); push @ac, $ac[-1] + $_->{w} for @cap;
  # custo mínimo: soma dos quadrados do desvio em relação à média, com pequena multa por mudar de livro no meio do dia
  my @ant = (0, (9e99) x $m); my @de;
  for my $d (1 .. $N) {
    my @cur = (9e99) x ($m + 1);
    for my $j ($d .. $m) {
      my $multa = 0;
      for (my $i = $j - 1; $i >= $d - 1; $i--) {
        if ($i < $j - 1 && $cap[$i]{l} != $cap[$i + 1]{l}) { last if $ini{ $cap[$i + 1]{l} }; $multa += 0.06 }
        my $r = ($ac[$j] - $ac[$i]) / $alvo; last if $r > 2.6 && $i < $j - 1;
        my $v = $ant[$i] + ($r - 1) ** 2 + $multa;
        if ($v < $cur[$j]) { $cur[$j] = $v; $de[$d][$j] = $i }
      }
    }
    @ant = @cur;
  }
  die "sem solução para $N" if $ant[$m] > 1e98;
  my @dias; my $j = $m;
  for (my $d = $N; $d; $d--) { my $i = $de[$d][$j]; unshift @dias, [$i, $j - 1]; $j = $i }
  my (@txt, @ini, @nc, @w);
  for my $x (@dias) {
    my @g; for my $c (@cap[$x->[0] .. $x->[1]]) { if (@g && $g[-1][0] == $c->{l}) { $g[-1][2] = $c->{c} } else { push @g, [$c->{l}, $c->{c}, $c->{c}] } }
    push @txt, join "; ", map { "$livros[$_->[0]-1] $_->[1]" . ($_->[2] > $_->[1] ? "–$_->[2]" : "") } @g;
    push @nc, $x->[1] - $x->[0] + 1; push @w, $ac[$x->[1] + 1] - $ac[$x->[0]];
    push @ini, scalar @txt if $ini{ $cap[$x->[0]]{l} } && $cap[$x->[0]]{c} == 1;
  }
  my @s = sort { $a <=> $b } @w; my @c = sort { $a <=> $b } @nc; my %h; $h{$_}++ for @nc;
  printf STDERR "$id: %d dias: capítulos por dia média %.1f (%d a %d), 90%% dos dias com %d a %d; palavras média %d, 90%% entre %d e %d, máx %d; minutos a 200/min: média %.0f, máx %.0f\n",
    $N, $m / $N, $c[0], $c[-1], $c[$N * .05], $c[$N * .95], $alvo, $s[$N * .05], $s[$N * .95], $s[-1], $alvo / 200, $s[-1] / 200;
  my $media = int($m / $N + .5);
  return "{\n  id: \"$id\",\n  titulo: \"$titulo\",\n  resumo: \"$que em $N dias, na ordem dos livros, $faixa. Em média, $media capítulos por dia.\",\n  partes: [\n"
    . join(",\n", map { "    { nome: \"$ps[$_][0]\", inicio: $ini[$_] }" } 0 .. $#ps) . "\n  ],\n  dias: [\n" . join(",\n", map { "    { l: \"$_\" }" } @txt) . "\n  ]\n}";
}
my @p = map { gerar($_) } @planos;
print "/* Gerado por ferramentas/gerar-planos-biblia.pl. Mesmo formato de planos.js.\n   Não mudar o id nem a divisão dos dias depois de publicado: o progresso do leitor é salvo pelo número do dia. */\nwindow.PLANOS.push(\n" . join(",\n", @p) . "\n);\n";
