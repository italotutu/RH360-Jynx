import { ProcessDefinition } from './types';

export const PROCESS_DEFINITIONS: Record<string, ProcessDefinition> = {
  '1': {
    processId: '1',
    steps: [
      {
        name: 'Solicitação',
        fields: [
          // 2. Tipo da Requisição
          { name: 'motivoAdmissao', label: 'Tipo de Requisição', type: 'select', origin: 'C', options: ['Aumento de Quadro', 'Reposição', 'Substituição Temporária', 'Transformação de Vaga', 'Projeto'], required: true, section: 'Tipo da Requisição' },
          { name: 'colaboradorSubstituido', label: 'Colaborador Substituído', type: 'zoom', origin: 'C', condition: (data) => data.motivoAdmissao === 'Reposição', required: true, section: 'Tipo da Requisição' },
          
          // 3. Estrutura da Vaga
          { name: 'empresa', label: 'Empresa', type: 'select', origin: 'C', options: ['Empresa A', 'Empresa B'], required: true, section: 'Estrutura da Vaga' },
          { name: 'filial', label: 'Filial', type: 'select', origin: 'C', options: ['Matriz', 'Filial 1'], required: true, section: 'Estrutura da Vaga' },
          { name: 'unidade', label: 'Unidade', type: 'text', origin: 'C', required: true, section: 'Estrutura da Vaga' },
          { name: 'setor', label: 'Setor', type: 'text', origin: 'C', required: true, section: 'Estrutura da Vaga' },
          { name: 'centroCusto', label: 'Centro de Custo', type: 'text', origin: 'C', required: true, section: 'Estrutura da Vaga' },
          { name: 'cargo', label: 'Cargo', type: 'select', origin: 'C', options: ['Analista', 'Coordenador', 'Gerente', 'Diretor'], required: true, section: 'Estrutura da Vaga' },
          { name: 'nivel', label: 'Nível', type: 'select', origin: 'C', options: ['Junior', 'Pleno', 'Sênior', 'Especialista', 'Líder'], required: true, section: 'Estrutura da Vaga' },
          { name: 'quantidade', label: 'Quantidade de Vagas', type: 'number', origin: 'C', defaultValue: 1, required: true, validation: (val) => val < 1 ? 'Mínimo 1 vaga' : null, section: 'Estrutura da Vaga' },
          
          // Transformação de Vaga Fields
          { name: 'cargoAtual', label: 'Cargo Atual', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'cargoNovo', label: 'Cargo Novo', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'centroCustoAtual', label: 'Centro de Custo Atual', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'centroCustoNovo', label: 'Centro de Custo Novo', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'unidadeAtual', label: 'Unidade Atual', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'unidadeNova', label: 'Unidade Nova', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'turnoAtual', label: 'Turno Atual', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },
          { name: 'turnoNovo', label: 'Turno Novo', type: 'text', origin: 'C', condition: (data) => data.motivoAdmissao === 'Transformação de Vaga', required: true, section: 'Estrutura da Vaga (Transformação)' },

          // 4. Condições da Contratação
          { name: 'tipoFuncionario', label: 'Tipo de Funcionário', type: 'select', origin: 'C', options: ['Mensalista', 'Horista'], required: true, section: 'Condições da Contratação' },
          { name: 'tipoAdmissao', label: 'Tipo de Admissão', type: 'select', origin: 'C', options: ['CLT', 'PJ', 'Estágio', 'Temporário'], required: true, section: 'Condições da Contratação' },
          { name: 'tipoRecrutamento', label: 'Tipo de Recrutamento', type: 'select', origin: 'C', options: ['Interno', 'Externo', 'Misto'], required: true, section: 'Condições da Contratação' },
          { name: 'modalidade', label: 'Modalidade', type: 'select', origin: 'C', options: ['Presencial', 'Híbrido', 'Remoto'], required: true, section: 'Condições da Contratação' },
          { name: 'jornada', label: 'Jornada', type: 'select', origin: 'C', options: ['Seg à Sex', 'Escala 12x36', 'Escala 6x1'], required: true, section: 'Condições da Contratação' },
          { name: 'cargaHoraria', label: 'Carga Horária (horas)', type: 'number', origin: 'C', required: true, section: 'Condições da Contratação' },
          { name: 'turno', label: 'Turno', type: 'select', origin: 'C', options: ['Manhã', 'Tarde', 'Noite', 'Comercial'], required: true, section: 'Condições da Contratação' },
          { name: 'grauInstrucao', label: 'Grau de Instrução', type: 'select', origin: 'C', options: ['Superior Completo', 'Superior Cursando', 'Ensino Médio', 'Pós-Graduação'], required: true, section: 'Condições da Contratação' },
          { name: 'regiaoSalarial', label: 'Região Salarial', type: 'text', origin: 'C', section: 'Condições da Contratação' },
          { name: 'categoriaSalarial', label: 'Categoria Salarial', type: 'text', origin: 'C', section: 'Condições da Contratação' },
          { name: 'faixaSalarial', label: 'Tabela/Faixa Salarial', type: 'text', origin: 'C', section: 'Condições da Contratação' },
          { name: 'salarioSugerido', label: 'Salário Sugerido', type: 'currency', origin: 'C', required: true, section: 'Condições da Contratação' },
          { name: 'sindicato', label: 'Sindicato / CCT', type: 'text', origin: 'C', section: 'Condições da Contratação' },
          { name: 'dataDesejada', label: 'Data Desejada', type: 'date', origin: 'C', required: true, section: 'Condições da Contratação' },
          { name: 'prioridade', label: 'Prioridade', type: 'select', origin: 'C', options: ['Baixa', 'Média', 'Alta', 'Urgente'], required: true, section: 'Condições da Contratação' },

          // 5. Custos e Recursos
          { name: 'ajudaCusto', label: 'Ajuda de Custo', type: 'boolean', origin: 'C', section: 'Custos e Recursos' },
          { name: 'celular', label: 'Celular Corporativo', type: 'boolean', origin: 'C', section: 'Custos e Recursos' },
          { name: 'computador', label: 'Computador/Notebook', type: 'boolean', origin: 'C', section: 'Custos e Recursos' },
          { name: 'veiculo', label: 'Veículo da Empresa', type: 'boolean', origin: 'C', section: 'Custos e Recursos' },
          { name: 'estacionamento', label: 'Vaga de Estacionamento', type: 'boolean', origin: 'C', section: 'Custos e Recursos' },
          { name: 'beneficioAdicional', label: 'Benefício Adicional', type: 'textarea', origin: 'C', gridCols: 3, section: 'Custos e Recursos' },

          // 6. Justificativa e Anexos
          { name: 'justificativa', label: 'Justificativa', type: 'textarea', origin: 'C', gridCols: 3, required: true, section: 'Justificativa e Anexos' }
        ]
      }
    ]
  },
  '2': {
    processId: '2',
    steps: [
      {
        name: 'Triagem',
        fields: [
          { name: 'candidato', label: 'Candidato', type: 'text', origin: 'C', required: true },
          { name: 'vaga', label: 'Vaga Vinculada', type: 'text', origin: 'F' },
          { name: 'curriculo', label: 'Currículo', type: 'file', origin: 'C', required: true },
          { name: 'notaProva', label: 'Nota da Prova', type: 'number', origin: 'C' },
          { name: 'parecer', label: 'Parecer do Recrutador', type: 'textarea', origin: 'C' }
        ]
      }
    ]
  },
  '3': {
    processId: '3',
    steps: [
      {
        name: 'Validação Interna',
        fields: [
          { name: 'candidato', label: 'Candidato', type: 'text', origin: 'F' },
          { name: 'documentacaoOk', label: 'Documentação Validada?', type: 'boolean', origin: 'C', required: true },
          { name: 'parecerRH', label: 'Parecer RH', type: 'textarea', origin: 'C' }
        ]
      }
    ]
  },
  '4': {
    processId: '4',
    steps: [
      {
        name: 'Checklist Integração',
        fields: [
          { name: 'items', label: 'Itens de Onboarding', type: 'checklist', origin: 'C', options: [
            'Entrega de equipamentos',
            'Acessos aos sistemas',
            'Apresentação da equipe',
            'Treinamento institucional',
            'Primeira entrega'
          ]}
        ]
      }
    ]
  },
  '5': {
    processId: '5',
    steps: [
      {
        name: 'Confirmação',
        fields: [
          { name: 'beneficio', label: 'Benefício', type: 'text', origin: 'F' },
          { name: 'mesReferencia', label: 'Mês de Referência', type: 'text', origin: 'F' },
          { name: 'dataRecebimento', label: 'Data de Recebimento', type: 'date', origin: 'C', required: true },
          { name: 'confirmacao', label: 'Confirmo o recebimento integral', type: 'boolean', origin: 'C', required: true },
          { name: 'assinatura', label: 'Assinatura Digital', type: 'text', origin: 'C', placeholder: 'Digite seu nome completo' }
        ]
      }
    ]
  },
  '6': {
    processId: '6',
    steps: [
      {
        name: 'Solicitação',
        fields: [
          { name: 'dependentes', label: 'Dependentes', type: 'dependent-list', origin: 'C' }
        ]
      }
    ]
  },
  '7': {
    processId: '7',
    steps: [
      {
        name: 'Solicitação',
        fields: [
          { name: 'cargoAtual', label: 'Cargo Atual', type: 'text', origin: 'F' },
          { name: 'salarioAtual', label: 'Salário Atual', type: 'currency', origin: 'F' },
          { name: 'cargoNovo', label: 'Novo Cargo', type: 'select', origin: 'C', options: ['Analista Sr', 'Coordenador', 'Gerente'], required: true },
          { name: 'salarioNovo', label: 'Novo Salário', type: 'currency', origin: 'C', required: true },
          { 
            name: 'percentualAumento', 
            label: '% Aumento', 
            type: 'percent', 
            origin: 'K',
            calculate: (data) => {
              if (data.salarioAtual && data.salarioNovo) {
                return ((data.salarioNovo / data.salarioAtual) - 1) * 100;
              }
              return 0;
            }
          },
          { name: 'motivo', label: 'Motivo da Alteração', type: 'textarea', origin: 'C', required: true },
          { name: 'dataVigencia', label: 'Data de Vigência', type: 'date', origin: 'C', required: true }
        ]
      }
    ]
  },
  '8': {
    processId: '8',
    steps: [
      {
        name: 'Prestação de Contas',
        fields: [
          { name: 'numeroNF', label: 'Número da NF/Recibo', type: 'text', origin: 'C', required: true },
          { name: 'valorNF', label: 'Valor', type: 'currency', origin: 'C', required: true },
          { name: 'dataNF', label: 'Data do Comprovante', type: 'date', origin: 'C', required: true },
          { name: 'pedidosVinculados', label: 'Pedidos Vinculados (Viagem)', type: 'text', origin: 'C' },
          { name: 'comprovante', label: 'Anexo do Comprovante', type: 'file', origin: 'C', required: true }
        ]
      }
    ]
  },
  '9': {
    processId: '9',
    steps: [
      {
        name: 'Solicitação de Férias',
        fields: [
          // Saldo e Período
          { name: 'periodoAquisitivo', label: 'Período Aquisitivo', type: 'text', origin: 'F', section: 'Saldo e Período' },
          { name: 'diasDireito', label: 'Dias de Direito', type: 'number', origin: 'F', section: 'Saldo e Período' },
          { name: 'diasGozados', label: 'Dias já Gozados', type: 'number', origin: 'F', section: 'Saldo e Período' },
          { name: 'saldoDisponivel', label: 'Saldo Atual', type: 'number', origin: 'F', section: 'Saldo e Período' },
          { 
            name: 'saldoFuturo', 
            label: 'Saldo Futuro (após pedido)', 
            type: 'number', 
            origin: 'K',
            section: 'Saldo e Período',
            calculate: (data) => {
              const saldo = data.saldoDisponivel || 0;
              const solicitados = data.diasSolicitados || 0;
              return saldo - solicitados;
            }
          },
          { name: 'ultimaFerias', label: 'Última Férias', type: 'text', origin: 'F', section: 'Saldo e Período' },
          
          // Pedido
          { name: 'dataInicio', label: 'Data de Início', type: 'date', origin: 'C', required: true, section: 'Pedido' },
          { name: 'dataFim', label: 'Data de Fim', type: 'date', origin: 'C', required: true, section: 'Pedido' },
          { 
            name: 'diasSolicitados', 
            label: 'Dias Solicitados', 
            type: 'number', 
            origin: 'K',
            section: 'Pedido',
            calculate: (data) => {
              if (data.dataInicio && data.dataFim) {
                const start = new Date(data.dataInicio);
                const end = new Date(data.dataFim);
                const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                return diff > 0 ? diff : 0;
              }
              return 0;
            },
            validation: (val, data) => {
              const saldo = data.saldoDisponivel || 0;
              if (val > saldo) return `Não pode exceder o saldo de ${saldo} dias`;
              if (data.dataInicio && data.dataFim) {
                const start = new Date(data.dataInicio);
                const end = new Date(data.dataFim);
                if (end < start) return 'Data fim deve ser posterior ao início';
                
                // Saldo validation
                const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                if (data.saldoDisponivel && days > data.saldoDisponivel) {
                  return `Saldo insuficiente (${data.saldoDisponivel} dias disponíveis).`;
                }

                // Antecedência (exemplo: mínimo 30 dias)
                const today = new Date();
                const daysAhead = Math.ceil((start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
                if (daysAhead < 30) return 'Aviso: antecedência menor que 30 dias.'; // This acts as a warning or block depending on logic, let's make it block if needed, but it's a validation error. Let's return error.
              }
              return null;
            }
          },
          { name: 'abonoPecuniario', label: 'Abono Pecuniário', type: 'boolean', origin: 'C', section: 'Pedido' },
          { 
            name: 'diasAbono', 
            label: 'Dias de Abono', 
            type: 'number', 
            origin: 'K', 
            section: 'Pedido',
            calculate: (data) => data.abonoPecuniario ? 10 : 0,
            condition: (data) => data.abonoPecuniario
          },
          { name: 'adiantamento13', label: 'Adiantamento 13º', type: 'boolean', origin: 'C', section: 'Pedido' },
          
          // Observações
          { name: 'observacao', label: 'Observações', type: 'textarea', origin: 'C', section: 'Observações' },
          { name: 'anexos', label: 'Anexos', type: 'file', origin: 'C', section: 'Observações' }
        ]
      }
    ]
  },
  '10': {
    processId: '10',
    steps: [
      {
        name: 'Registro Disciplinar',
        fields: [
          { name: 'colaborador', label: 'Colaborador', type: 'text', origin: 'C', required: true },
          { name: 'tipoOcorrencia', label: 'Tipo de Ocorrência', type: 'select', origin: 'C', options: ['Advertência Verbal', 'Advertência Escrita', 'Suspensão'], required: true },
          { name: 'dataOcorrencia', label: 'Data da Ocorrência', type: 'date', origin: 'C', required: true },
          { name: 'detalhamento', label: 'Detalhamento dos Fatos', type: 'textarea', origin: 'C', required: true },
          { name: 'evidencias', label: 'Evidências (Anexo)', type: 'file', origin: 'C' },
          { 
            name: 'diasSuspensao', 
            label: 'Dias de Suspensão', 
            type: 'number', 
            origin: 'C', 
            condition: (data) => data.tipoOcorrencia === 'Suspensão',
            required: true
          }
        ]
      }
    ]
  },
  '11': {
    processId: '11',
    steps: [
      {
        name: 'Movimentação',
        fields: [
          { name: 'colaborador', label: 'Colaborador', type: 'text', origin: 'F' },
          { name: 'matricula', label: 'Matrícula', type: 'text', origin: 'F' },
          { name: 'cargo', label: 'Cargo', type: 'text', origin: 'F' },
          { name: 'filial', label: 'Filial', type: 'text', origin: 'F' },
          { name: 'gestorDireto', label: 'Gestor Direto', type: 'text', origin: 'F' },
          { name: 'centroCusto', label: 'Centro de Custo', type: 'text', origin: 'F' },
          { name: 'tipoMovimentacao', label: 'Tipo', type: 'select', origin: 'C', options: ['Transferência de Filial', 'Mudança de Departamento', 'Troca de Turno'], required: true },
          { name: 'deptoOrigem', label: 'Depto Origem', type: 'text', origin: 'F' },
          { name: 'deptoDestino', label: 'Depto Destino', type: 'text', origin: 'C', required: true },
          { name: 'vigencia', label: 'Data de Vigência', type: 'date', origin: 'C', required: true },
          { name: 'observacoes', label: 'Observações', type: 'textarea', origin: 'C' }
        ]
      }
    ]
  },
  '12': {
    processId: '12',
    steps: [
      {
        name: 'Solicitação de HE',
        fields: [
          { name: 'modalidade', label: 'Modalidade', type: 'radio', origin: 'C', options: ['Individual', 'Múltipla'], defaultValue: 'Individual' },
          { name: 'colaborador', label: 'Colaborador', type: 'text', origin: 'F', condition: (data) => data.modalidade === 'Individual' },
          { name: 'matricula', label: 'Matrícula', type: 'text', origin: 'F', condition: (data) => data.modalidade === 'Individual' },
          { name: 'dataHE', label: 'Data', type: 'date', origin: 'C', required: true },
          { name: 'horaInicio', label: 'Hora Início', type: 'text', origin: 'C', placeholder: '00:00', required: true },
          { name: 'horaFim', label: 'Hora Fim', type: 'text', origin: 'C', placeholder: '00:00', required: true },
          { 
            name: 'qtdHoras', 
            label: 'Qtd Horas', 
            type: 'number', 
            origin: 'K',
            calculate: (data) => {
              // Simplificado: diferença em horas decimais
              if (data.horaInicio && data.horaFim) {
                const [h1, m1] = data.horaInicio.split(':').map(Number);
                const [h2, m2] = data.horaFim.split(':').map(Number);
                if (!isNaN(h1) && !isNaN(h2)) {
                  const t1 = h1 + m1/60;
                  const t2 = h2 + m2/60;
                  return Math.max(0, t2 - t1);
                }
              }
              return 0;
            }
          },
          { name: 'motivo', label: 'Motivo', type: 'textarea', origin: 'C', required: true }
        ]
      }
    ]
  },
  '13': {
    processId: '13',
    steps: [
      {
        name: 'Hierarquia',
        fields: [
          { name: 'setor', label: 'Setor', type: 'text', origin: 'C', required: true },
          { name: 'responsavel', label: 'Responsável', type: 'text', origin: 'C', required: true },
          { name: 'filial', label: 'Filial', type: 'text', origin: 'C', required: true },
          { name: 'supervisor', label: 'Supervisor', type: 'text', origin: 'C' },
          { name: 'subordinados', label: 'Subordinados', type: 'textarea', origin: 'C' }
        ]
      }
    ]
  },
  '14': {
    processId: '14',
    steps: [
      {
        name: 'Treinamento',
        fields: [
          { name: 'colaborador', label: 'Colaborador', type: 'text', origin: 'F' },
          { name: 'matricula', label: 'Matrícula', type: 'text', origin: 'F' },
          { name: 'cargo', label: 'Cargo', type: 'text', origin: 'F' },
          { name: 'nomeCurso', label: 'Nome do Curso', type: 'text', origin: 'C', required: true },
          { name: 'cargaHoraria', label: 'Carga Horária (h)', type: 'number', origin: 'C', required: true },
          { name: 'dataRealizacao', label: 'Data de Realização', type: 'date', origin: 'C', required: true },
          { name: 'certificado', label: 'Anexo do Certificado', type: 'file', origin: 'C' }
        ]
      }
    ]
  },
  '15': {
    processId: '15',
    steps: [
      {
        name: 'Solicitação de Desligamento',
        fields: [
          { name: 'colaborador', label: 'Colaborador', type: 'text', origin: 'F' },
          { name: 'matricula', label: 'Matrícula', type: 'text', origin: 'F' },
          { name: 'cargo', label: 'Cargo', type: 'text', origin: 'F' },
          { name: 'setor', label: 'Setor', type: 'text', origin: 'F' },
          { name: 'dataAdmissao', label: 'Data de Admissão', type: 'date', origin: 'F' },
          { name: 'tipoDesligamento', label: 'Tipo de Desligamento', type: 'select', origin: 'C', options: ['Pedido de Demissão', 'Sem Justa Causa', 'Justa Causa', 'Fim de Contrato'], required: true },
          { name: 'motivoDetalhado', label: 'Motivo Detalhado', type: 'textarea', origin: 'C', required: true },
          { name: 'dataAviso', label: 'Data do Aviso', type: 'date', origin: 'C', required: true },
          { name: 'tipoAviso', label: 'Tipo de Aviso', type: 'radio', origin: 'C', options: ['Trabalhado', 'Indenizado'], required: true },
          { name: 'dataUltimoDia', label: 'Último Dia Trabalhado', type: 'date', origin: 'C', required: true },
          { name: 'justaCausa', label: 'Justa Causa?', type: 'boolean', origin: 'C', condition: (data) => data.tipoDesligamento === 'Justa Causa' },
          { name: 'parecerGestor', label: 'Parecer do Gestor', type: 'textarea', origin: 'C', required: true },
          { name: 'cartaAnexo', label: 'Carta de Pedido/Documento', type: 'file', origin: 'C' }
        ]
      }
    ]
  }
};
