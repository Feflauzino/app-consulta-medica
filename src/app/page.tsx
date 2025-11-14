'use client';

import Link from 'next/link';
import { Pill, Calculator, Stethoscope, Users, AlertTriangle, Heart, Search, CreditCard, Sparkles } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Search,
      title: 'Consulta de Medicamentos',
      description: 'Busque informações detalhadas sobre medicamentos e seus princípios ativos',
      href: '/medicamentos',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Pill,
      title: 'Interações Medicamentosas',
      description: 'Verifique se há interações perigosas entre medicamentos',
      href: '/interacao',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: Calculator,
      title: 'Calculadora de Dosagem',
      description: 'Calcule a dosagem correta baseada no perfil do paciente',
      href: '/dosagem',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Stethoscope,
      title: 'Análise de Sintomas',
      description: 'Identifique possíveis doenças baseadas nos sintomas',
      href: '/sintomas',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Users,
      title: 'Grupos Especiais',
      description: 'Informações para diabéticos, gestantes, recém-nascidos e mais',
      href: '/grupos-especiais',
      color: 'from-orange-500 to-amber-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-teal-600 via-emerald-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Heart className="w-16 h-16 sm:w-20 sm:h-20 animate-pulse" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              VitalCare
            </h1>
            <p className="text-xl sm:text-2xl text-emerald-100 mb-4 max-w-3xl mx-auto">
              IA médica que protege sua vida: evite erros fatais com medicamentos
            </p>
            <p className="text-base sm:text-lg text-emerald-200 max-w-2xl mx-auto mb-8">
              Verifique interações medicamentosas, calcule dosagens precisas e analise sintomas de forma segura
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/planos"
                className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <Sparkles className="w-5 h-5" />
                Experimente 7 Dias Grátis
              </Link>
              <Link
                href="/medicamentos"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-xl border-2 border-white/30 hover:border-white/50 transition-all duration-300"
              >
                Ver Funcionalidades
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Section */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mx-4 sm:mx-auto max-w-7xl mt-8">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-900 mb-1">Aviso Importante</h3>
            <p className="text-sm text-amber-800">
              Este aplicativo é uma ferramenta de apoio educacional. Sempre consulte um médico ou farmacêutico 
              qualificado antes de tomar decisões sobre medicamentos e tratamentos.
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
          Funcionalidades
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.href}
                href={feature.href}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-6 sm:p-8">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm sm:text-base">
                    {feature.description}
                  </p>
                </div>
                
                <div className={`h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Pricing Teaser */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Comece Gratuitamente Hoje
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            7 dias de teste grátis com acesso completo a todas as funcionalidades premium
          </p>
          <Link
            href="/planos"
            className="inline-flex items-center gap-2 bg-white text-amber-600 font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <CreditCard className="w-5 h-5" />
            Ver Planos e Preços
          </Link>
        </div>
      </div>

      {/* Info Section */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Tecnologia a Serviço da Saúde
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto text-sm sm:text-base">
              Desenvolvido com as melhores práticas médicas e farmacêuticas, 
              nosso aplicativo oferece informações confiáveis para auxiliar 
              profissionais de saúde e pacientes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
