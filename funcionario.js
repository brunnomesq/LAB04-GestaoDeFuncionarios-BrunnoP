class Funcionario {
  constructor(id, nome, idade, cargo, salario) {
    this._id = Number(id);
    this._nome = nome;
    this._idade = Number(idade);
    this._cargo = cargo;
    this._salario = Number(salario);
  }

  // Getters
  get id() { return this._id; }
  get nome() { return this._nome; }
  get idade() { return this._idade; }
  get cargo() { return this._cargo; }
  get salario() { return this._salario; }

  // Setters (usados na edição)
  set nome(v) { this._nome = String(v); }
  set idade(v) { this._idade = Number(v); }
  set cargo(v) { this._cargo = String(v); }
  set salario(v) { this._salario = Number(v); }

  toString() {
    return `${this._id} | ${this._nome} | ${this._idade} anos | ${this._cargo} | R$ ${this._salario.toFixed(2)}`;
  }
}

window.Funcionario = Funcionario;
