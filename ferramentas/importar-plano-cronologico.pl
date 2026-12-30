# Gera app/dados/planos.js a partir da planilha "Leituras 365 dias" + "Harmonia dos Evangelhos".
# Uso (Git Bash): unzip -d PASTA planilha.xlsx ; perl ferramentas/importar-plano-cronologico.pl PASTA > app/dados/planos.js
# Leituras, temas, partes e observações são copiados como estão na planilha.
use utf8; use strict; binmode STDOUT, ":utf8"; undef $/;
my $dir = shift;
sub ler { open my $f, "<:utf8", "$dir/$_[0]" or die "$_[0]: $!"; my $x = <$f>; $x }
sub un { my $x = shift; $x =~ s/&lt;/</g; $x =~ s/&gt;/>/g; $x =~ s/&quot;/"/g; $x =~ s/&amp;/&/g; $x }
sub js { my $x = shift; $x =~ s/([\\"])/\\$1/g; $x =~ s/\r//g; $x =~ s/\n/\\n/g; "\"$x\"" }
my @s; my $ss = ler("xl/sharedStrings.xml");
while ($ss =~ m{<si>(.*?)</si>}gs) { my $i = $1; push @s, un(join '', $i =~ m{<t[^>]*>(.*?)</t>}gs) }
sub folha {
  my $w = ler("xl/worksheets/sheet$_[0].xml"); my @r;
  while ($w =~ m{<row r="(\d+)"[^>]*>(.*?)</row>}gs) {
    my ($n, $c) = ($1, $2); my %o;
    while ($c =~ m{<c r="([A-Z]+)\d+"([^>]*?)(?:/>|>(.*?)</c>)}gs) {
      my ($k, $a, $b) = ($1, $2, $3); next unless defined $b; my ($v) = $b =~ m{<v>(.*?)</v>} or next;
      $o{$k} = $a =~ /t="s"/ ? $s[$v] : $v; $o{$k} =~ s{\r}{}g; $o{$k} =~ s{^\s+|\s+$}{}g;
    }
    push @r, \%o if $n > 6 && ($o{B} // '') =~ /^\d+$/;
  }
  @r
}
my %etapas; push @{ $etapas{ $_->{B} } }, $_ for folha(2);
my (@dias, @partes, $n);
for my $r (folha(1)) {
  die "dia fora de ordem: $r->{B}" unless $r->{B} == ++$n;
  my ($num, $nome) = $r->{F} =~ /^Parte (\d+) — (.+)$/ or die "parte? $r->{F}";
  push @partes, [$nome, $n] if $num > @partes;
  die "parte fora de ordem no dia $n" unless $num == @partes;
  if (my $e = $etapas{$n}) {
    die "dia $n: harmonia diferente\n[$r->{D}]\n[" . join("|", map { $_->{D} } @$e) . "]\n" unless join("\n", map { $_->{D} } @$e) eq $r->{D};
    push @dias, "{ t: " . js($r->{E}) . ", e: [\n" . join(",\n", map {
      "      { l: " . js($_->{D}) . ", t: " . js($_->{E}) . ($_->{F} ? ", o: " . js($_->{F}) : "") . " }" } @$e) . "] }";
  } else {
    push @dias, "{ l: " . js($r->{D}) . ($r->{H} ? ", o: " . js($r->{H}) : "") . " }";
  }
}
die "faltam dias: $n" unless $n == 365;
print <<"J";
/* Planos de leitura da Bíblia. Cada plano: dias em sequência, sem datas.
   dia = { l: leituras, o: observação } ou { t: tema, e: [ { l, t: tema, o } ] } (etapas da harmonia dos Evangelhos).
   "id" identifica o progresso salvo do leitor: não mudar depois de publicado, nem reordenar os dias.
   O plano cronológico é gerado por ferramentas/importar-plano-cronologico.pl. */
window.PLANOS = [
{
  id: "cronologico-365",
  titulo: "Bíblia em ordem cronológica",
  resumo: "A Bíblia inteira em 365 dias, na ordem dos acontecimentos, com os quatro Evangelhos em harmonia.",
  autor: "Pr. Eliezer Martins da Costa Junior",
  partes: [
J
print join(",\n", map { "    { nome: " . js($_->[0]) . ", inicio: $_->[1] }" } @partes), "\n  ],\n  dias: [\n    ", join(",\n    ", @dias), "\n  ]\n}\n];\n";
