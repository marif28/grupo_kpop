var escolha = parseInt(prompt(`Selecione seu grupo de kpop favorito:
    1 - Stray Kids
    2 - Ateez
    3 - Seventeen
    4 - Twice
    5 - Enhypen
    6 - TXT`))

switch (escolha) {
case 1:
    document.write("Seu grupo de kpop favorito é: Stray Kids")
    break;
case 2:
    document.write("Seu grupo de kpop favorito é: Ateez")
    break;
case 3:
    document.write("Seu grupo de kpop favorito é: Seventeen")
    break;
case 4:
    document.write("Seu grupo de kpop favorito é: Twice")
    break;
case 5:
    document.write("Seu grupo de kpop favorito é: Enhypen")
    break;
case 6:
    document.write("Seu grupo de kpop favorito é: TXT")
    break;
default:
    document.write("DADOS INVALIDOS")
}