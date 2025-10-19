(() => {
  // Estado em memória
  let funcionarios = [];
  let indiceEdicao = null; // null = criando; número = índice no array
  let autoId = 1;

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const form = $('#funcForm');
  const btnSubmit = $('#btnSubmit');
  const btnCancelarEdicao = $('#btnCancelarEdicao');
  const tbody = $('#tbodyFuncionarios');
  const status = $('#status');
  const saidaRel = $('#saidaRelatorios');

  const inputNome = $('#nome');
  const inputIdade = $('#idade');
  const inputCargo = $('#cargo');
  const inputSalario = $('#salario');

  // Utils
  const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const showStatus = (msg) => { status.textContent = msg; };
  const clearStatus = () => { status.textContent = ''; };
  const limparForm = () => {
    form.reset();
    indiceEdicao = null;
    btnSubmit.textContent = 'Cadastrar';
    btnCancelarEdicao.hidden = true;
  };

  const renderTabela = () => {
    tbody.innerHTML = '';
    funcionarios.forEach((f, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${f.id}</td>
        <td>${f.nome}</td>
        <td>${f.idade}</td>
        <td>${f.cargo}</td>
        <td>${BRL.format(f.salario)}</td>
        <td>
          <button class="small" data-acao="editar" data-index="${i}">Editar</button>
          <button class="small danger" data-acao="excluir" data-index="${i}">Excluir</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  };

  // Cadastro/Edição
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const nome = inputNome.value.trim();
    const idade = inputIdade.value;
    const cargo = inputCargo.value.trim();
    const salario = inputSalario.value;

    if (!nome || !idade || !cargo || salario === '') {
      alert('Preencha todos os campos!');
      return;
    }

    if (indiceEdicao === null) {
      // Criar
      const func = new window.Funcionario(autoId++, nome, idade, cargo, salario);
      funcionarios = [...funcionarios, func];
      showStatus(`Cadastrado: ${func.toString()}`);
    } else {
      // Editar (via setters)
      const f = funcionarios[indiceEdicao];
      f.nome = nome;
      f.idade = idade;
      f.cargo = cargo;
      f.salario = salario;
      showStatus(`Atualizado: ${f.toString()}`);
    }

    renderTabela();
    limparForm();
  });

  btnCancelarEdicao.addEventListener('click', () => {
    limparForm();
    clearStatus();
  });

  // Delegação: editar/excluir
  tbody.addEventListener('click', (ev) => {
    const btn = ev.target.closest('button');
    if (!btn) return;

    const index = Number(btn.dataset.index);
    const acao = btn.dataset.acao;

    if (acao === 'excluir') {
      const nome = funcionarios[index]?.nome ?? 'Funcionário';
      if (confirm(`Excluir ${nome}?`)) {
        funcionarios.splice(index, 1);
        renderTabela();
        showStatus(`Excluído: ${nome}`);
      }
    }

    if (acao === 'editar') {
      const f = funcionarios[index];
      indiceEdicao = index;
      inputNome.value = f.nome;
      inputIdade.value = f.idade;
      inputCargo.value = f.cargo;
      inputSalario.value = f.salario;
      btnSubmit.textContent = 'Salvar';
      btnCancelarEdicao.hidden = false;
      showStatus(`Editando: ${f.toString()}`);
    }
  });

  // ===== Relatórios (map, filter, reduce, Set) =====
  const btnSalarioMaior5k = $('#btnSalarioMaior5k');
  const btnMediaSalarial = $('#btnMediaSalarial');
  const btnCargosUnicos = $('#btnCargosUnicos');
  const btnNomesMaiusculos = $('#btnNomesMaiusculos');

  const media = (nums) => nums.reduce((s, n) => s + n, 0) / (nums.length || 1);

  btnSalarioMaior5k.addEventListener('click', () => {
    const lista = funcionarios
      .filter(f => f.salario > 5000)
      .map(f => `${f.id} - ${f.nome} (${f.cargo}) — ${BRL.format(f.salario)}`);

    saidaRel.textContent = lista.length ? lista.join('\n') : 'Nenhum funcionário com salário > R$ 5.000.';
  });

  btnMediaSalarial.addEventListener('click', () => {
    const m = media(funcionarios.map(f => f.salario));
    saidaRel.textContent = `Média salarial: ${BRL.format(m || 0)}`;
  });

  btnCargosUnicos.addEventListener('click', () => {
    const cargos = [...new Set(funcionarios.map(f => f.cargo))].sort((a, b) => a.localeCompare(b));
    saidaRel.textContent = cargos.length ? cargos.join('\n') : 'Sem cargos cadastrados.';
  });

  btnNomesMaiusculos.addEventListener('click', () => {
    const nomes = funcionarios.map(f => f.nome.toUpperCase());
    saidaRel.textContent = nomes.length ? nomes.join('\n') : 'Sem nomes cadastrados.';
  });

  // Render inicial
  renderTabela();
})();