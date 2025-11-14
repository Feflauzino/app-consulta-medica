'use client';

import { useState } from 'react';
import { Users, AlertCircle, CheckCircle, Pill } from 'lucide-react';

interface Medicamento {
  nome: string;
  dosagemMaxima: string;
  observacoes: string;
}

interface GrupoEspecial {
  id: string;
  nome: string;
  descricao: string;
  icon: string;
  medicamentosseguros: Medicamento[];
  alertas: string[];
}

const gruposEspeciais: GrupoEspecial[] = [
  {
    id: 'gestantes',
    nome: 'Gestantes',
    descricao: 'Medicamentos seguros durante a gravidez',
    icon: '🤰',
    medicamentosseguros: [
      {
        nome: 'Paracetamol',
        dosagemMaxima: '3g/dia (1g a cada 6-8h)',
        observacoes: 'Seguro em todas as fases da gestação. Preferencial para dor e febre.'
      },
      {
        nome: 'Metildopa',
        dosagemMaxima: '2g/dia',
        observacoes: 'Anti-hipertensivo de primeira escolha na gestação.'
      },
      {
        nome: 'Amoxicilina',
        dosagemMaxima: '1,5g/dia',
        observacoes: 'Antibiótico seguro. Categoria B na gravidez.'
      },
      {
        nome: 'Ácido Fólico',
        dosagemMaxima: '5mg/dia',
        observacoes: 'Essencial para prevenção de defeitos do tubo neural.'
      },
      {
        nome: 'Sulfato Ferroso',
        dosagemMaxima: '200mg/dia',
        observacoes: 'Suplementação de ferro para prevenir anemia.'
      }
    ],
    alertas: [
      'Evitar AINEs no terceiro trimestre',
      'Não usar Ibuprofeno após 28 semanas',
      'Evitar antibióticos da classe das quinolonas',
      'Sempre consultar obstetra antes de iniciar medicação'
    ]
  },
  {
    id: 'idosos',
    nome: 'Idosos (65+ anos)',
    descricao: 'Medicamentos com dosagem ajustada para terceira idade',
    icon: '👴',
    medicamentoseguros: [
      {
        nome: 'Paracetamol',
        dosagemMaxima: '2,5g/dia (500-750mg a cada 6-8h)',
        observacoes: 'Reduzir dose em 25% comparado a adultos jovens.'
      },
      {
        nome: 'Omeprazol',
        dosagemMaxima: '20mg/dia',
        observacoes: 'Protetor gástrico. Tomar em jejum pela manhã.'
      },
      {
        nome: 'Losartana',
        dosagemMaxima: '50-100mg/dia',
        observacoes: 'Anti-hipertensivo. Monitorar função renal.'
      },
      {
        nome: 'Atorvastatina',
        dosagemMaxima: '40mg/dia',
        observacoes: 'Controle de colesterol. Tomar à noite.'
      },
      {
        nome: 'Metformina',
        dosagemMaxima: '2g/dia',
        observacoes: 'Diabetes tipo 2. Ajustar conforme função renal.'
      }
    ],
    alertas: [
      'Maior risco de interações medicamentosas',
      'Ajustar doses conforme função renal e hepática',
      'Evitar benzodiazepínicos de longa ação',
      'Cuidado com anti-histamínicos de primeira geração',
      'Monitorar sinais de confusão mental'
    ]
  },
  {
    id: 'criancas',
    nome: 'Crianças (0-12 anos)',
    descricao: 'Medicamentos pediátricos com dosagem por peso',
    icon: '👶',
    medicamentosSeguro: [
      {
        nome: 'Paracetamol',
        dosagemMaxima: '60mg/kg/dia (dividido em 4-6 doses)',
        observacoes: 'Dose única: 10-15mg/kg a cada 4-6h. Máximo 5 doses/dia.'
      },
      {
        nome: 'Ibuprofeno',
        dosagemMaxima: '30mg/kg/dia (dividido em 3-4 doses)',
        observacoes: 'Dose única: 5-10mg/kg a cada 6-8h. Usar acima de 6 meses.'
      },
      {
        nome: 'Amoxicilina',
        dosagemMaxima: '50mg/kg/dia (dividido em 2-3 doses)',
        observacoes: 'Antibiótico comum. Completar todo o tratamento.'
      },
      {
        nome: 'Dipirona',
        dosagemMaxima: '50mg/kg/dia (dividido em 4 doses)',
        observacoes: 'Dose única: 10-15mg/kg a cada 6h.'
      },
      {
        nome: 'Loratadina',
        dosagemMaxima: '10mg/dia (acima de 2 anos)',
        observacoes: 'Antialérgico. 5mg para crianças de 2-12 anos.'
      }
    ],
    alertas: [
      'Sempre calcular dose baseada no PESO, não na idade',
      'Não usar AAS (Aspirina) em menores de 12 anos',
      'Evitar mel em bebês menores de 1 ano',
      'Atenção com formulações líquidas (concentração)',
      'Manter medicamentos fora do alcance das crianças'
    ]
  },
  {
    id: 'insuficiencia-renal',
    nome: 'Insuficiência Renal',
    descricao: 'Medicamentos seguros para pacientes com problemas renais',
    icon: '🫘',
    medicamentosSeguro: [
      {
        nome: 'Paracetamol',
        dosagemMaxima: '2g/dia (ajustado conforme clearance)',
        observacoes: 'Seguro em doses reduzidas. Evitar uso prolongado.'
      },
      {
        nome: 'Amlodipino',
        dosagemMaxima: '10mg/dia',
        observacoes: 'Anti-hipertensivo. Não requer ajuste de dose.'
      },
      {
        nome: 'Insulina',
        dosagemMaxima: 'Conforme glicemia',
        observacoes: 'Preferencial para diabetes. Ajustar dose conforme função renal.'
      },
      {
        nome: 'Omeprazol',
        dosagemMaxima: '20mg/dia',
        observacoes: 'Não requer ajuste de dose na insuficiência renal leve/moderada.'
      },
      {
        nome: 'Atorvastatina',
        dosagemMaxima: '20mg/dia',
        observacoes: 'Iniciar com doses baixas. Monitorar função hepática.'
      }
    ],
    alertas: [
      'EVITAR: AINEs (Ibuprofeno, Diclofenaco)',
      'EVITAR: Metformina em clearance <30ml/min',
      'Ajustar doses de antibióticos conforme função renal',
      'Monitorar níveis séricos de medicamentos',
      'Cuidado com acúmulo de metabólitos ativos'
    ]
  },
  {
    id: 'insuficiencia-hepatica',
    nome: 'Insuficiência Hepática',
    descricao: 'Medicamentos seguros para pacientes com problemas hepáticos',
    icon: '🫀',
    medicamentosSeguro: [
      {
        nome: 'Paracetamol',
        dosagemMaxima: '2g/dia (máximo 1,5g em casos graves)',
        observacoes: 'CUIDADO: Hepatotóxico em doses altas. Usar com cautela.'
      },
      {
        nome: 'Ranitidina',
        dosagemMaxima: '150mg/dia',
        observacoes: 'Protetor gástrico alternativo ao omeprazol.'
      },
      {
        nome: 'Lactulose',
        dosagemMaxima: '30-45ml 2-3x/dia',
        observacoes: 'Tratamento de encefalopatia hepática.'
      },
      {
        nome: 'Espironolactona',
        dosagemMaxima: '100-400mg/dia',
        observacoes: 'Diurético para ascite. Monitorar potássio.'
      },
      {
        nome: 'Propranolol',
        dosagemMaxima: '40-80mg 2x/dia',
        observacoes: 'Profilaxia de sangramento de varizes esofágicas.'
      }
    ],
    alertas: [
      'EVITAR: Paracetamol em doses altas (risco de hepatotoxicidade)',
      'EVITAR: AINEs (risco de sangramento e insuficiência renal)',
      'Reduzir doses de medicamentos metabolizados no fígado',
      'Cuidado com sedativos (risco de encefalopatia)',
      'Monitorar função hepática regularmente'
    ]
  },
  {
    id: 'lactantes',
    nome: 'Lactantes',
    descricao: 'Medicamentos seguros durante a amamentação',
    icon: '🤱',
    medicamentosSeguro: [
      {
        nome: 'Paracetamol',
        dosagemMaxima: '3g/dia',
        observacoes: 'Seguro durante amamentação. Baixa passagem para leite materno.'
      },
      {
        nome: 'Ibuprofeno',
        dosagemMaxima: '1,2g/dia',
        observacoes: 'Preferencial entre os AINEs. Uso de curta duração.'
      },
      {
        nome: 'Amoxicilina',
        dosagemMaxima: '1,5g/dia',
        observacoes: 'Antibiótico seguro. Monitorar diarreia no bebê.'
      },
      {
        nome: 'Loratadina',
        dosagemMaxima: '10mg/dia',
        observacoes: 'Antialérgico seguro. Baixa sedação.'
      },
      {
        nome: 'Metformina',
        dosagemMaxima: '2g/dia',
        observacoes: 'Seguro para diabetes. Baixa excreção no leite.'
      }
    ],
    alertas: [
      'Evitar medicamentos que reduzem produção de leite',
      'EVITAR: Pseudoefedrina (reduz lactação)',
      'Preferir medicamentos de meia-vida curta',
      'Tomar medicação logo após amamentar',
      'Monitorar sinais no bebê (sonolência, irritabilidade)'
    ]
  }
];

export default function GruposEspeciaisPage() {
  const [grupoSelecionado, setGrupoSelecionado] = useState<string | null>(null);

  const grupo = grupoSelecionado
    ? gruposEspeciais.find((g) => g.id === grupoSelecionado)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="w-12 h-12 text-blue-600" />
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
              Grupos Especiais
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Medicamentos seguros e dosagens recomendadas para grupos que necessitam cuidados especiais
          </p>
        </div>

        {/* Grid de Grupos */}
        {!grupoSelecionado ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gruposEspeciais.map((grupo) => (
              <button
                key={grupo.id}
                onClick={() => setGrupoSelecionado(grupo.id)}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-left hover:scale-105 border-2 border-transparent hover:border-blue-500"
              >
                <div className="text-6xl mb-4">{grupo.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {grupo.nome}
                </h3>
                <p className="text-gray-600">{grupo.descricao}</p>
                <div className="mt-4 flex items-center text-blue-600 font-semibold">
                  Ver medicamentos
                  <span className="ml-2">→</span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Detalhes do Grupo Selecionado */
          <div className="space-y-6">
            {/* Botão Voltar */}
            <button
              onClick={() => setGrupoSelecionado(null)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              <span>←</span> Voltar para grupos
            </button>

            {/* Cabeçalho do Grupo */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
              <div className="flex items-center gap-4 mb-4">
                <div className="text-6xl">{grupo?.icon}</div>
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold">{grupo?.nome}</h2>
                  <p className="text-blue-100 text-lg mt-1">{grupo?.descricao}</p>
                </div>
              </div>
            </div>

            {/* Alertas Importantes */}
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-red-600" />
                <h3 className="text-xl font-bold text-red-900">Alertas Importantes</h3>
              </div>
              <ul className="space-y-2">
                {grupo?.alertas.map((alerta, index) => (
                  <li key={index} className="flex items-start gap-2 text-red-800">
                    <span className="text-red-600 font-bold mt-1">•</span>
                    <span>{alerta}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lista de Medicamentos Seguros */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Pill className="w-7 h-7 text-green-600" />
                Medicamentos Seguros
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {grupo?.medicamentosSeguro?.map((medicamento, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-lg border-2 border-green-200 p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-900 mb-2">
                          {medicamento.nome}
                        </h4>
                        <div className="bg-green-50 rounded-lg p-3 mb-3">
                          <p className="text-sm font-semibold text-green-800 mb-1">
                            Dosagem Máxima Diária:
                          </p>
                          <p className="text-lg font-bold text-green-900">
                            {medicamento.dosagemMaxima}
                          </p>
                        </div>
                        <div className="bg-blue-50 rounded-lg p-3">
                          <p className="text-sm font-semibold text-blue-800 mb-1">
                            Observações:
                          </p>
                          <p className="text-sm text-blue-900">
                            {medicamento.observacoes}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aviso Legal */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-yellow-900 mb-2">Aviso Importante</h4>
                  <p className="text-yellow-800 text-sm">
                    As informações apresentadas são apenas orientativas. Sempre consulte um médico ou farmacêutico antes de iniciar qualquer tratamento medicamentoso. Cada caso é único e requer avaliação profissional individualizada.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
