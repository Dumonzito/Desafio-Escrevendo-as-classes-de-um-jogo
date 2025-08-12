class heroi{
	constructor(nome, idade, tipoGuerreiro){
	this.nome = nome
	this.idade = idade
	this.tipoGuerreiro = tipoGuerreiro
	}

	atacar(){
		let ataque;
	switch (this.tipoGuerreiro){
		case "MAGO": ataque = "MAGIA";
		break;
		case "GUERREIRO": ataque = "ESPADA";
		break;
		case "MONGE": ataque = "ARTES MARCIAIS";
		break;
		case "NINJA": ataque = "SHURIKEN";
		break;
		default:
		ataque = "Um ataque muito louco.";
		}
        
	console.log(`O ${this.tipoGuerreiro} ${this.nome} atacou usando ${ataque}`);
	}
    
}

const heroi1 = new heroi("CONAN", 98, "GUERREIRO");
heroi1.atacar()
