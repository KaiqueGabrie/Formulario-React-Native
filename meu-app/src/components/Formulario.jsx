import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from "react-native";
import { globalStyles } from '../styles/globalStyles';

// Função auxiliar para calcular idade a partir da data (DD/MM/AAAA)
const calcularIdade = (dataNascimento) => {
  const partes = dataNascimento.split("/");
  if (partes.length !== 3) return null;

  const dia = parseInt(partes[0], 10);
  const mes = parseInt(partes[1], 10) - 1; // meses 0-11
  const ano = parseInt(partes[2], 10);

  const nascimento = new Date(ano, mes, dia);
  if (isNaN(nascimento)) return null;

  const hoje = new Date();
  let idade = hoje.getFullYear() - nascimento.getFullYear();
  const m = hoje.getMonth() - nascimento.getMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) {
    idade--;
  }
  return idade;
};

// Validação de CPF com algoritmo verificador
const validarCPF = (cpf) => {
  cpf = cpf.replace(/[^\d]+/g, '');
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i)) * (10 - i);
  let resto = 11 - (soma % 11);
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9))) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i)) * (11 - i);
  resto = 11 - (soma % 11);
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(10))) return false;

  return true;
};

export default function Formulario() {
  // Estados dos campos
  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefoneFixo, setTelefoneFixo] = useState('');
  const [celular, setCelular] = useState('');

  const [nomePai, setNomePai] = useState('');
  const [nomeMae, setNomeMae] = useState('');

  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState('');
  const [numero, setNumero] = useState('');
  const [complemento, setComplemento] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  // Erros
  const [errors, setErrors] = useState({});

  // Idade calculada
  const [idade, setIdade] = useState(null);

  // Atualiza idade quando muda dataNascimento
  useEffect(() => {
    const idadeCalculada = calcularIdade(dataNascimento);
    setIdade(idadeCalculada);
  }, [dataNascimento]);

  // Validação em tempo real
  const validarCampo = (field, value) => {
    let newErrors = {...errors};

    switch(field) {
      case 'nome':
        if (!value.trim()) {
          newErrors.nome = "Nome completo é obrigatório.";
        } else if (value.trim().split(" ").length < 2) {
          newErrors.nome = "Digite nome e sobrenome.";
        } else {
          delete newErrors.nome;
        }
        break;

      case 'dataNascimento':
        case 'dataNascimento':
            if (!value.trim()) {
              newErrors.dataNascimento = "Data de nascimento é obrigatória.";
            } else if (!/^(\d{2})\/(\d{2})\/(\d{4})$/.test(value)) {
              newErrors.dataNascimento = "Data deve estar no formato DD/MM/AAAA.";
            } else {
              const partes = value.split("/");
              const dia = parseInt(partes[0], 10);
              const mes = parseInt(partes[1], 10) - 1;
              const ano = parseInt(partes[2], 10);
              const data = new Date(ano, mes, dia);
              const hoje = new Date();
              
              if (isNaN(data)) {
                newErrors.dataNascimento = "Data inválida.";
              } else if (data > hoje) {
                newErrors.dataNascimento = "Data de nascimento não pode ser no futuro.";
              } else {
                delete newErrors.dataNascimento;
              }
            }
            break;

      case 'cpf':
        if (!value.trim()) {
          newErrors.cpf = "CPF é obrigatório.";
        } else if (!/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/.test(value)) {
          newErrors.cpf = "CPF inválido. Formato: XXX.XXX.XXX-XX";
        } else if (!validarCPF(value)) {
          newErrors.cpf = "CPF inválido.";
        } else {
          delete newErrors.cpf;
        }
        break;

      case 'telefoneFixo':
        if (value.trim() && !/^\(\d{2}\) \d{4}-\d{4}$/.test(value)) {
          newErrors.telefoneFixo = "Formato telefone fixo: (XX) XXXX-XXXX";
        } else {
          delete newErrors.telefoneFixo;
        }
        break;

      case 'celular':
        if (!value.trim()) {
          newErrors.celular = "Celular é obrigatório.";
        } else if (!/^\(\d{2}\) 9\d{4}-\d{4}$/.test(value)) {
          newErrors.celular = "Formato celular: (XX) 9XXXX-XXXX";
        } else {
          delete newErrors.celular;
        }
        break;

      case 'nomePai':
        if (idade !== null && idade < 18 && !value.trim()) {
          newErrors.nomePai = "Nome do pai é obrigatório para menores de 18 anos.";
        } else {
          delete newErrors.nomePai;
        }
        break;

      case 'nomeMae':
        if (idade !== null && idade < 18 && !value.trim()) {
          newErrors.nomeMae = "Nome da mãe é obrigatório para menores de 18 anos.";
        } else {
          delete newErrors.nomeMae;
        }
        break;

      case 'cep':
        if (!value.trim()) {
          newErrors.cep = "CEP é obrigatório.";
        } else if (!/^\d{5}-?\d{3}$/.test(value)) {
          newErrors.cep = "CEP inválido. Formato: XXXXX-XXX";
        } else {
          delete newErrors.cep;
        }
        break;

      case 'endereco':
        if (!value.trim()) {
          newErrors.endereco = "Endereço é obrigatório.";
        } else {
          delete newErrors.endereco;
        }
        break;

      case 'numero':
        if (!value.trim()) {
          newErrors.numero = "Número é obrigatório.";
        } else {
          delete newErrors.numero;
        }
        break;

      case 'cidade':
        if (!value.trim()) {
          newErrors.cidade = "Cidade é obrigatória.";
        } else {
          delete newErrors.cidade;
        }
        break;

      case 'estado':
        if (!value.trim()) {
          newErrors.estado = "Estado é obrigatório.";
        } else {
          delete newErrors.estado;
        }
        break;

      case 'email':
        if (!value.trim()) {
          newErrors.email = "Email é obrigatório.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = "Email inválido.";
        } else {
          delete newErrors.email;
        }
        break;

      case 'senha':
        if (!value.trim()) {
          newErrors.senha = "Senha é obrigatória.";
        } else if (value.length < 8) {
          newErrors.senha = "Senha deve ter no mínimo 8 caracteres.";
        } else if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/[0-9]/.test(value) || !/[^A-Za-z0-9]/.test(value)) {
          newErrors.senha = "Senha deve conter maiúsculas, minúsculas, números e caracteres especiais.";
        } else {
          delete newErrors.senha;
        }
        // confirmar senha também precisa ser validado se existe
        if (confirmarSenha && value !== confirmarSenha) {
          newErrors.confirmarSenha = "As senhas não coincidem.";
        } else {
          delete newErrors.confirmarSenha;
        }
        break;

      case 'confirmarSenha':
        if (!value.trim()) {
          newErrors.confirmarSenha = "Confirmação de senha é obrigatória.";
        } else if (value !== senha) {
          newErrors.confirmarSenha = "As senhas não coincidem.";
        } else {
          delete newErrors.confirmarSenha;
        }
        break;
    }

    setErrors(newErrors);
  };

  // Handle submit completo
  const handleSubmit = () => {
    // Dispara validação para todos os campos
    validarCampo('nome', nome);
    validarCampo('dataNascimento', dataNascimento);
    validarCampo('cpf', cpf);
    validarCampo('telefoneFixo', telefoneFixo);
    validarCampo('celular', celular);
    validarCampo('nomePai', nomePai);
    validarCampo('nomeMae', nomeMae);
    validarCampo('cep', cep);
    validarCampo('endereco', endereco);
    validarCampo('numero', numero);
    validarCampo('cidade', cidade);
    validarCampo('estado', estado);
    validarCampo('email', email);
    validarCampo('senha', senha);
    validarCampo('confirmarSenha', confirmarSenha);

    // Verifica se tem erros após validação
    if (Object.keys(errors).length === 0) {
      Alert.alert('Sucesso', 'Formulário enviado com sucesso!');
      // Limpar todos os campos
      setNome('');
      setDataNascimento('');
      setCpf('');
      setTelefoneFixo('');
      setCelular('');
      setNomePai('');
      setNomeMae('');
      setCep('');
      setEndereco('');
      setNumero('');
      setComplemento('');
      setCidade('');
      setEstado('');
      setEmail('');
      setSenha('');
      setConfirmarSenha('');
      setErrors({});
      setIdade(null);
    } else {
      Alert.alert('Erro', 'Por favor, corrija os erros antes de enviar.');
    }
  };

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Informações Pessoais</Text>
      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.nome && globalStyles.inputError]}
          placeholder="Nome Completo"
          value={nome}
          onChangeText={(text) => { setNome(text); validarCampo('nome', text); }}
        />
        {errors.nome && <Text style={globalStyles.errorText}>{errors.nome}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.dataNascimento && globalStyles.inputError]}
          placeholder="Data de Nascimento (DD/MM/AAAA)"
          value={dataNascimento}
          onChangeText={(text) => { setDataNascimento(text); validarCampo('dataNascimento', text); }}
          keyboardType="numeric"
        />
        {errors.dataNascimento && <Text style={globalStyles.errorText}>{errors.dataNascimento}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.cpf && globalStyles.inputError]}
          placeholder="CPF (XXX.XXX.XXX-XX)"
          value={cpf}
          onChangeText={(text) => { setCpf(text); validarCampo('cpf', text); }}
          keyboardType="numeric"
        />
        {errors.cpf && <Text style={globalStyles.errorText}>{errors.cpf}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.telefoneFixo && globalStyles.inputError]}
          placeholder="Telefone Fixo (DDD) XXXX-XXXX"
          value={telefoneFixo}
          onChangeText={(text) => { setTelefoneFixo(text); validarCampo('telefoneFixo', text); }}
          keyboardType="phone-pad"
        />
        {errors.telefoneFixo && <Text style={globalStyles.errorText}>{errors.telefoneFixo}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.celular && globalStyles.inputError]}
          placeholder="Celular (DDD) 9XXXX-XXXX"
          value={celular}
          onChangeText={(text) => { setCelular(text); validarCampo('celular', text); }}
          keyboardType="phone-pad"
        />
        {errors.celular && <Text style={globalStyles.errorText}>{errors.celular}</Text>}
      </View>

      {idade !== null && idade < 18 && (
        <>
          <Text style={globalStyles.title}>Informações Complementares (Menores de idade)</Text>

          <View style={globalStyles.inputContainer}>
            <TextInput
              style={[globalStyles.input, errors.nomePai && globalStyles.inputError]}
              placeholder="Nome do Pai"
              value={nomePai}
              onChangeText={(text) => { setNomePai(text); validarCampo('nomePai', text); }}
            />
            {errors.nomePai && <Text style={globalStyles.errorText}>{errors.nomePai}</Text>}
          </View>

          <View style={globalStyles.inputContainer}>
            <TextInput
              style={[globalStyles.input, errors.nomeMae && globalStyles.inputError]}
              placeholder="Nome da Mãe"
              value={nomeMae}
              onChangeText={(text) => { setNomeMae(text); validarCampo('nomeMae', text); }}
            />
            {errors.nomeMae && <Text style={globalStyles.errorText}>{errors.nomeMae}</Text>}
          </View>
        </>
      )}

      <Text style={globalStyles.title}>Endereço</Text>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.cep && globalStyles.inputError]}
          placeholder="CEP"
          value={cep}
          onChangeText={(text) => { setCep(text); validarCampo('cep', text); }}
          keyboardType="numeric"
        />
        {errors.cep && <Text style={globalStyles.errorText}>{errors.cep}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.endereco && globalStyles.inputError]}
          placeholder="Endereço"
          value={endereco}
          onChangeText={(text) => { setEndereco(text); validarCampo('endereco', text); }}
        />
        {errors.endereco && <Text style={globalStyles.errorText}>{errors.endereco}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.numero && globalStyles.inputError]}
          placeholder="Número"
          value={numero}
          onChangeText={(text) => { setNumero(text); validarCampo('numero', text); }}
          keyboardType="numeric"
        />
        {errors.numero && <Text style={globalStyles.errorText}>{errors.numero}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={globalStyles.input}
          placeholder="Complemento (opcional)"
          value={complemento}
          onChangeText={setComplemento}
        />
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.cidade && globalStyles.inputError]}
          placeholder="Cidade"
          value={cidade}
          onChangeText={(text) => { setCidade(text); validarCampo('cidade', text); }}
        />
        {errors.cidade && <Text style={globalStyles.errorText}>{errors.cidade}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.estado && globalStyles.inputError]}
          placeholder="Estado"
          value={estado}
          onChangeText={(text) => { setEstado(text); validarCampo('estado', text); }}
        />
        {errors.estado && <Text style={globalStyles.errorText}>{errors.estado}</Text>}
      </View>

      <Text style={globalStyles.title}>Informações da Conta</Text>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.email && globalStyles.inputError]}
          placeholder="Email"
          value={email}
          onChangeText={(text) => { setEmail(text); validarCampo('email', text); }}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        {errors.email && <Text style={globalStyles.errorText}>{errors.email}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.senha && globalStyles.inputError]}
          placeholder="Senha"
          value={senha}
          onChangeText={(text) => { setSenha(text); validarCampo('senha', text); }}
          secureTextEntry={true}
        />
        {errors.senha && <Text style={globalStyles.errorText}>{errors.senha}</Text>}
      </View>

      <View style={globalStyles.inputContainer}>
        <TextInput
          style={[globalStyles.input, errors.confirmarSenha && globalStyles.inputError]}
          placeholder="Confirmar Senha"
          value={confirmarSenha}
          onChangeText={(text) => { setConfirmarSenha(text); validarCampo('confirmarSenha', text); }}
          secureTextEntry={true}
        />
        {errors.confirmarSenha && <Text style={globalStyles.errorText}>{errors.confirmarSenha}</Text>}
      </View>

      <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
        <Text style={globalStyles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
