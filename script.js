// 1. ALTERNAR PÁGINAS (HOME <-> INSCRIÇÃO)
function alternarPagina() {
  const home = document.getElementById('pagina-home');
  const cadastro = document.getElementById('pagina-cadastro');
  const btnHeader = document.getElementById('btn-header');

  if (home.classList.contains('hidden')) {
    // Exibe a Landing Page e esconde o Formulário
    home.classList.remove('hidden');
    cadastro.classList.add('hidden');
    btnHeader.innerText = 'Inscrição Gratuita';
  } else {
    // Esconde a Landing Page e exibe o Formulário
    home.classList.add('hidden');
    cadastro.classList.remove('hidden');
    btnHeader.innerText = 'Voltar para o Início';
  }

  // Rola suavemente para o topo ao trocar de página
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. MÁSCARA AUTOMÁTICA DE CPF (000.000.000-00)
document.getElementById('cpf').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não for dígito
  if (value.length > 11) value = value.slice(0, 11);
  
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  
  e.target.value = value;
});

// 3. MÁSCARA AUTOMÁTICA DE TELEFONE/WHATSAPP ((00) 00000-0000)
document.getElementById('telefone').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não for dígito
  if (value.length > 11) value = value.slice(0, 11);
  
  value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
  value = value.replace(/(\d{5})(\d)/, '$1-$2');
  
  e.target.value = value;
});

// 4. SUBMISSÃO DO FORMULÁRIO DE INSCRIÇÃO
document.getElementById('formInscricao').addEventListener('submit', function (e) {
  e.preventDefault(); // Impede o recarregamento da página

  const nome = document.getElementById('nome').value;
  const curso = document.getElementById('curso_interesse').value;

  // Feedback visual para o usuário
  alert(
    `🎉 Parabéns, ${nome}!\n\n` +
    `Sua inscrição para a 6ª Feira de Profissões foi confirmada com sucesso.\n` +
    `Interesse registrado: ${curso}.\n\n` +
    `Esperamos por você no dia 19/09/2026!`
  );

  // Limpa os campos do formulário e retorna para a home
  this.reset();
  alternarPagina();
});

// Opcional: Fecha os outros itens do FAQ ao abrir um novo
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  item.addEventListener('toggle', (e) => {
    if (item.open) {
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    }
  });
});