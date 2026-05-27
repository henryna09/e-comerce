// ===== FUNÇÕES DE LOGIN =====
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
        `;
    } else {
        passwordInput.type = 'password';
        eyeIcon.innerHTML = `
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        `;
    }
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        const submitBtn = document.getElementById('submitBtn');
        const btnText = document.getElementById('btnText');
        const spinner = document.getElementById('spinner');
        
        // Limpa erros
        emailError.textContent = '';
        passwordError.textContent = '';
        
        let hasError = false;
        
        // Valida email
        if (!email) {
            emailError.textContent = 'O e-mail é obrigatório.';
            hasError = true;
        } else if (!validateEmail(email)) {
            emailError.textContent = 'Por favor, insira um e-mail válido.';
            hasError = true;
        }
        
        // Valida senha
        if (!password) {
            passwordError.textContent = 'A senha é obrigatória.';
            hasError = true;
        } else if (password.length < 6) {
            passwordError.textContent = 'A senha deve ter pelo menos 6 caracteres.';
            hasError = true;
        }
        
        if (hasError) return;
        
        // Mostra loading
        submitBtn.disabled = true;
        btnText.textContent = 'Entrando...';
        spinner.style.display = 'block';
        
        // Simula requisição
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Redireciona para dashboard
        window.location.href = 'dashboard.html';
    });
}

// ===== FUNÇÕES DE CADASTRO DE USUÁRIO =====
const perfilLabels = {
    'aluno': 'Aluno',
    'professor': 'Professor',
    'coordenacao': 'Coordenação',
    'secretaria': 'Secretaria',
    'suporte': 'Suporte Técnico'
};

function cadastrarUsuario() {
    const nomeCompleto = document.getElementById('nomeCompleto').value;
    const email = document.getElementById('emailCadastro').value;
    const perfil = document.getElementById('perfil').value;
    const matricula = document.getElementById('matricula').value;
    const senha = document.getElementById('senhaCadastro').value;
    const confirmarSenha = document.getElementById('confirmarSenha').value;
    
    // Valida senhas
    if (senha !== confirmarSenha) {
        alert('As senhas não coincidem!');
        return;
    }
    
    if (senha.length < 6) {
        alert('A senha deve ter pelo menos 6 caracteres.');
        return;
    }
    
    // Salva usuário no localStorage
    const userData = {
        nome: nomeCompleto,
        email: email,
        perfil: perfilLabels[perfil] || perfil,
        matricula: matricula
    };
    
    localStorage.setItem('userData', JSON.stringify(userData));
    
    alert('Usuário cadastrado com sucesso!');
    
    // Redireciona para o dashboard
    window.location.href = 'dashboard.html';
}

function limparCampos() {
    document.getElementById('nomeCompleto').value = '';
    document.getElementById('emailCadastro').value = '';
    document.getElementById('perfil').value = '';
    document.getElementById('matricula').value = '';
    document.getElementById('senhaCadastro').value = '';
    document.getElementById('confirmarSenha').value = '';
}

// ===== FUNÇÕES DE ABERTURA DE CHAMADO =====
function registrarChamado() {
    const nomeSolicitante = document.getElementById('nomeSolicitante').value;
    const categoria = document.getElementById('categoria').value;
    const setor = document.getElementById('setor').value;
    const prioridade = document.getElementById('prioridade').value;
    const titulo = document.getElementById('titulo').value;
    const descricao = document.getElementById('descricao').value;
    
    // Valida campos obrigatórios
    if (!nomeSolicitante || !categoria || !setor || !titulo || !descricao) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    alert('Chamado registrado com sucesso!');
    
    // Limpa o formulário
    document.getElementById('nomeSolicitante').value = '';
    document.getElementById('categoria').value = '';
    document.getElementById('setor').value = '';
    document.getElementById('prioridade').value = 'baixa';
    document.getElementById('titulo').value = '';
    document.getElementById('descricao').value = '';
}

function cancelarChamado() {
    if (confirm('Deseja cancelar o registro do chamado?')) {
        window.location.href = 'dashboard.html';
    }
}

// ===== FUNÇÕES DO DASHBOARD =====
function getInitials(name) {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function loadUserData() {
    const userDataStr = localStorage.getItem('userData');
    
    if (userDataStr) {
        const userData = JSON.parse(userDataStr);
        
        // Atualiza o avatar
        const userAvatar = document.getElementById('userAvatar');
        if (userAvatar) {
            userAvatar.textContent = getInitials(userData.nome);
        }
        
        // Atualiza o nome
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = userData.nome;
        }
        
        // Atualiza o perfil
        const userRole = document.getElementById('userRole');
        if (userRole) {
            userRole.textContent = userData.perfil;
        }
    }
}

// Carrega dados do usuário quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
});