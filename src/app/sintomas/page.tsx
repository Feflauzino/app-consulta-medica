'use client';

import { useState } from 'react';
import { Stethoscope, AlertCircle, Pill, Search, Loader2 } from 'lucide-react';

interface Diagnostico {
  doenca: string;
  probabilidade: string;
  descricao: string;
  remedios: string[];
  observacoes: string[];
}

export default function SintomasPage() {
  const [sintomas, setSintomas] = useState('');
  const [diagnosticos, setDiagnosticos] = useState<Diagnostico[]>([]);
  const [carregando, setCarregando] = useState(false);

  // Base de conhecimento de sintomas -> doenças
  const baseDiagnostico = [
    {
      sintomas: ['febre', 'dor de cabeça', 'dor no corpo', 'cansaço', 'mal estar'],
      doenca: 'Gripe ou Resfriado',
      probabilidade: 'Alta',
      descricao: 'Infecção viral comum que afeta o sistema respiratório',
      remedios: ['Paracetamol 500mg', 'Dipirona 500mg', 'Ibuprofeno 400mg'],
      observacoes: [
        'Repouso é fundamental',
        'Beba bastante líquido',
        'Se febre persistir por mais de 3 dias, consulte um médico',
      ],
    },
    {
      sintomas: ['dor de cabeça', 'náusea', 'vômito', 'sensibilidade à luz'],
      doenca: 'Enxaqueca',
      probabilidade: 'Média',
      descricao: 'Dor de cabeça intensa, geralmente em um lado da cabeça',
      remedios: ['Paracetamol 500mg', 'Ibuprofeno 400mg', 'Naratriptana 2.5mg'],
      observacoes: [
        'Evite ambientes com luz forte',
        'Descanse em local silencioso',
        'Consulte neurologista se crises forem frequentes',
      ],
    },
    {
      sintomas: ['dor de garganta', 'febre', 'dificuldade para engolir', 'gânglios inchados'],
      doenca: 'Faringite ou Amigdalite',
      probabilidade: 'Alta',
      descricao: 'Inflamação da garganta ou amígdalas',
      remedios: ['Paracetamol 500mg', 'Ibuprofeno 400mg', 'Amoxicilina 500mg (se bacteriana)'],
      observacoes: [
        'Faça gargarejo com água morna e sal',
        'Evite alimentos muito quentes ou gelados',
        'Se não melhorar em 3 dias, consulte médico',
      ],
    },
    {
      sintomas: ['tosse', 'falta de ar', 'chiado no peito', 'cansaço'],
      doenca: 'Bronquite ou Asma',
      probabilidade: 'Média',
      descricao: 'Inflamação dos brônquios ou vias respiratórias',
      remedios: ['Salbutamol (inalação)', 'Prednisolona 20mg', 'Xarope expectorante'],
      observacoes: [
        'Evite fumaça e poluição',
        'Use umidificador de ar',
        'Procure pneumologista se sintomas persistirem',
      ],
    },
    {
      sintomas: ['dor abdominal', 'náusea', 'vômito', 'diarreia', 'febre'],
      doenca: 'Gastroenterite',
      probabilidade: 'Alta',
      descricao: 'Inflamação do estômago e intestino',
      remedios: ['Soro de reidratação oral', 'Ondansetrona 8mg', 'Probióticos'],
      observacoes: [
        'Mantenha-se hidratado',
        'Evite alimentos gordurosos',
        'Se diarreia persistir por mais de 2 dias, consulte médico',
      ],
    },
    {
      sintomas: ['dor no peito', 'azia', 'queimação', 'refluxo'],
      doenca: 'Refluxo Gastroesofágico',
      probabilidade: 'Média',
      descricao: 'Retorno do conteúdo do estômago para o esôfago',
      remedios: ['Omeprazol 20mg', 'Ranitidina 150mg', 'Antiácido (hidróxido de alumínio)'],
      observacoes: [
        'Evite deitar logo após as refeições',
        'Reduza alimentos gordurosos e ácidos',
        'Eleve a cabeceira da cama',
      ],
    },
    {
      sintomas: ['dor nas costas', 'dor muscular', 'rigidez', 'dificuldade de movimento'],
      doenca: 'Dor Muscular ou Lombalgia',
      probabilidade: 'Alta',
      descricao: 'Dor nos músculos das costas ou região lombar',
      remedios: ['Ibuprofeno 400mg', 'Paracetamol 500mg', 'Relaxante muscular (Ciclobenzaprina)'],
      observacoes: [
        'Aplique compressas quentes',
        'Faça alongamentos suaves',
        'Evite carregar peso',
      ],
    },
    {
      sintomas: ['ansiedade', 'palpitação', 'suor excessivo', 'tremor', 'falta de ar'],
      doenca: 'Crise de Ansiedade',
      probabilidade: 'Média',
      descricao: 'Episódio de ansiedade intensa',
      remedios: ['Chá de camomila', 'Passiflora (fitoterápico)', 'Clonazepam 0.5mg (com prescrição)'],
      observacoes: [
        'Pratique respiração profunda',
        'Procure um local calmo',
        'Considere acompanhamento psicológico',
      ],
    },
    {
      sintomas: ['congestão nasal', 'espirros', 'coriza', 'coceira no nariz'],
      doenca: 'Rinite Alérgica',
      probabilidade: 'Alta',
      descricao: 'Inflamação da mucosa nasal por alergia',
      remedios: ['Loratadina 10mg', 'Cetirizina 10mg', 'Spray nasal (budesonida)'],
      observacoes: [
        'Evite poeira e ácaros',
        'Mantenha ambiente limpo',
        'Use travesseiros antialérgicos',
      ],
    },
    {
      sintomas: ['insônia', 'dificuldade para dormir', 'cansaço', 'irritabilidade'],
      doenca: 'Insônia',
      probabilidade: 'Média',
      descricao: 'Dificuldade para iniciar ou manter o sono',
      remedios: ['Melatonina 3mg', 'Chá de valeriana', 'Zolpidem 10mg (com prescrição)'],
      observacoes: [
        'Evite cafeína à noite',
        'Mantenha rotina de sono',
        'Evite telas antes de dormir',
      ],
    },
  ];

  const analisarSintomas = () => {
    if (!sintomas.trim()) {
      alert('Por favor, descreva seus sintomas.');
      return;
    }

    setCarregando(true);

    // Simular processamento
    setTimeout(() => {
      const sintomasLower = sintomas.toLowerCase();
      const palavrasSintomas = sintomasLower.split(/[\s,;.]+/).filter(p => p.length > 2);

      const resultados: Diagnostico[] = [];

      baseDiagnostico.forEach((item) => {
        let pontos = 0;
        item.sintomas.forEach((sintoma) => {
          palavrasSintomas.forEach((palavra) => {
            if (sintoma.includes(palavra) || palavra.includes(sintoma)) {
              pontos++;
            }
          });
        });

        if (pontos > 0) {
          resultados.push({
            doenca: item.doenca,
            probabilidade: pontos >= 3 ? 'Alta' : pontos >= 2 ? 'Média' : 'Baixa',
            descricao: item.descricao,
            remedios: item.remedios,
            observacoes: item.observacoes,
          });
        }
      });

      // Ordenar por relevância
      resultados.sort((a, b) => {
        const ordem = { Alta: 3, Média: 2, Baixa: 1 };
        return ordem[b.probabilidade as keyof typeof ordem] - ordem[a.probabilidade as keyof typeof ordem];
      });

      setDiagnosticos(resultados.slice(0, 3)); // Mostrar top 3
      setCarregando(false);
    }, 1500);
  };

  const getProbabilidadeColor = (prob: string) => {
    switch (prob) {
      case 'Alta':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Média':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Baixa':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-emerald-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center">
              <Stethoscope className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Análise de Sintomas
          </h1>
          <p className="text-gray-600">
            Descreva seus sintomas e descubra possíveis diagnósticos
          </p>
        </div>

        {/* Formulário */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Descreva seus sintomas</h2>

          <div className="mb-4">
            <label className="text-sm font-semibold text-gray-700 mb-2 block">
              Sintomas *
            </label>
            <textarea
              value={sintomas}
              onChange={(e) => setSintomas(e.target.value)}
              placeholder="Ex: Estou com febre, dor de cabeça, dor no corpo e cansaço..."
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
            />
            <p className="text-xs text-gray-500 mt-2">
              Seja o mais específico possível. Descreva todos os sintomas que está sentindo.
            </p>
          </div>

          <button
            onClick={analisarSintomas}
            disabled={carregando}
            className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-700 text-white rounded-lg font-bold hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {carregando ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analisando...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analisar Sintomas
              </>
            )}
          </button>
        </div>

        {/* Aviso Importante */}
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-lg mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-amber-900 mb-1">Aviso Importante</h3>
              <p className="text-sm text-amber-800">
                Esta ferramenta é apenas informativa e não substitui uma consulta médica.
                Sempre procure um profissional de saúde para diagnóstico e tratamento adequados.
              </p>
            </div>
          </div>
        </div>

        {/* Resultados */}
        {diagnosticos.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Possíveis Diagnósticos</h2>

            {diagnosticos.map((diag, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6">
                {/* Cabeçalho */}
                <div className="flex items-start justify-between mb-4 pb-4 border-b">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{diag.doenca}</h3>
                    <p className="text-gray-600">{diag.descricao}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold border ${getProbabilidadeColor(
                      diag.probabilidade
                    )}`}
                  >
                    {diag.probabilidade} probabilidade
                  </span>
                </div>

                {/* Remédios */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Pill className="w-5 h-5 text-teal-600" />
                    <h4 className="font-bold text-gray-900">Medicamentos para aliviar sintomas:</h4>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {diag.remedios.map((remedio, idx) => (
                      <div key={idx} className="bg-teal-50 px-4 py-3 rounded-lg border border-teal-200">
                        <p className="text-sm font-semibold text-teal-900">{remedio}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Observações */}
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 mb-2">Recomendações:</h4>
                  <ul className="space-y-1 text-sm text-blue-800">
                    {diag.observacoes.map((obs, idx) => (
                      <li key={idx}>• {obs}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Nenhum resultado */}
        {!carregando && diagnosticos.length === 0 && sintomas.trim() !== '' && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Não foi possível identificar diagnósticos
            </h3>
            <p className="text-gray-600">
              Tente descrever seus sintomas de forma mais detalhada ou consulte um médico.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
