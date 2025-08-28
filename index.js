// constructor do endereco
function Endereco(rua, numero, cidade, estado) {
  this.rua = rua;          
  this.numero = numero;    
  this.cidade = cidade;    
  this.estado = estado;    

  this.getRua = () => this.rua;
  this.setRua = (rua) => this.rua = rua;

  this.getNumero = () => this.numero;
  this.setNumero = (numero) => this.numero = numero;

  this.getCidade = () => this.cidade;
  this.setCidade = (cidade) => this.cidade = cidade;

  this.getEstado = () => this.estado;
  this.setEstado = (estado) => this.estado = estado;

  this.getRuaUpper = () => this.rua.toUpperCase();
  this.getRuaLower = () => this.rua.toLowerCase();

  this.getCidadeUpper = () => this.cidade.toUpperCase();
  this.getCidadeLower = () => this.cidade.toLowerCase();

  this.getEstadoUpper = () => this.estado.toUpperCase();
  this.getEstadoLower = () => this.estado.toLowerCase();
}

// constructor do telefone
function Telefone(ddd, numero) {
  this.ddd = ddd;        
  this.numero = numero;  

  this.getDdd = () => this.ddd;
  this.setDdd = (ddd) => this.ddd = ddd;

  this.getNumero = () => this.numero;
  this.setNumero = (numero) => this.numero = numero;

  this.getNumeroUpper = () => this.numero.toString().toUpperCase();
  this.getNumeroLower = () => this.numero.toString().toLowerCase();
}

// constructo do cliente
function Cliente(nome, idade, email, telefone, endereco) {
  this.nome = nome;
  this.idade = idade;
  this.email = email;
  this.telefone = telefone;
  this.endereco = endereco;

  this.getNome = () => this.nome;
  this.setNome = (nome) => this.nome = nome;

  this.getIdade = () => this.idade;
  this.setIdade = (idade) => this.idade = idade;

  this.getEmail = () => this.email;
  this.setEmail = (email) => this.email = email;

  this.getNomeUpper = () => this.nome.toUpperCase();
  this.getNomeLower = () => this.nome.toLowerCase();

  // saida 
  this.getInfo = () => {
    return "-------------------------\n" +
           "Informações do Cliente:\n" +
           `${this.nome}\n` +
           "-------------------------\n" +
           `Telefone:\nDDD: ${this.telefone.getDdd()}\nNúmero: ${this.telefone.getNumero()}\n` +
           "-------------------------\n" +
           `Endereço:\nRua: ${this.endereco.getRua()}\nNúmero: ${this.endereco.getNumero()}\nCidade: ${this.endereco.getCidade()}\nEstado: ${this.endereco.getEstado()}\n` +
           "-------------------------\n" +
           `E-mail: ${this.email}\n` +
           "-------------------------";
  };
}

// ordenar clientes
function ordenarClientesPorNome(clientes) {
  return clientes.slice().sort((a, b) => a.getNome().localeCompare(b.getNome()));
}

// zona de testes
let endereco1 = new Endereco("Av. Paulista", 487, "São Paulo", "SP");
let telefone1 = new Telefone("11", "904379928");
let cliente1 = new Cliente("Ana Beatriz Silva", 28, "aninhadograu@email.com", telefone1, endereco1);

let endereco2 = new Endereco("Rua das Flores", 123, "Rio de Janeiro", "RJ");
let telefone2 = new Telefone("21", "972936483");
let cliente2 = new Cliente("Bruno Martins", 35, "naofalamosdobruno@email.com", telefone2, endereco2);

let endereco3 = new Endereco("Av. dos Narcisos", 824, "Conceicao do Rio Verde", "MG");
let telefone3 = new Telefone("31", "999492945");
let cliente3 = new Cliente("Carla Souza", 42, "thaiscarla@email.com", telefone3, endereco3);

// exibicao no terminal
console.log(cliente1.getInfo());
console.log(cliente2.getInfo());
console.log(cliente3.getInfo());

// ordenacao por nome
let clientes = [cliente1, cliente2, cliente3];
let clientesOrdenados = ordenarClientesPorNome(clientes);

console.log("----- Clientes Ordenados por Nome -----");
clientesOrdenados.forEach(c => console.log(c.getNome()));