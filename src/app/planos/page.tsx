'use client';

import Link from 'next/link';
import { Check, Heart, Zap, Crown, ArrowRight, Star, Quote } from 'lucide-react';

export default function PlanosPage() {
  const plans = [
    {
      name: 'Teste Gratuito',
      price: 'R$ 0',
      period: '7 dias',
      description: 'Experimente todas as funcionalidades premium gratuitamente',
      features: [
        'Acesso completo por 7 dias',
        'Consulta ilimitada de medicamentos',
        'Verificação de interações medicamentosas',
        'Calculadora de dosagem',
        'Análise de sintomas com IA',
        'Informações sobre grupos especiais',
        'Suporte por email',
      ],
      color: 'from-emerald-500 to-teal-600',
      icon: Heart,
      cta: 'Começar Teste Grátis',
      highlight: false,
    },
    {
      name: 'Plano Mensal',
      price: 'R$ 29,90',
      period: '/mês',
      description: 'Acesso completo com pagamento mensal flexível',
      features: [
        'Acesso ilimitado a todas as funcionalidades',
        'Consulta ilimitada de medicamentos',
        'Verificação de interações medicamentosas',
        'Calculadora de dosagem personalizada',
        'Análise de sintomas com IA avançada',
        'Informações sobre grupos especiais',
        'Suporte prioritário 24/7',
        'Atualizações constantes do banco de dados',
      ],
      color: 'from-blue-500 to-indigo-600',
      icon: Zap,
      cta: 'Assinar Mensal',
      highlight: false,
    },
    {
      name: 'Plano Anual',
      price: 'R$ 299,90',
      period: '/ano',
      description: 'Melhor custo-benefício com economia de 16%',
      features: [
        'Acesso ilimitado a todas as funcionalidades',
        'Consulta ilimitada de medicamentos',
        'Verificação de interações medicamentosas',
        'Calculadora de dosagem personalizada',
        'Análise de sintomas com IA avançada',
        'Informações sobre grupos especiais',
        'Suporte prioritário VIP 24/7',
        'Atualizações constantes do banco de dados',
        'Economia de R$ 58,90 por ano',
        'Acesso antecipado a novas funcionalidades',
      ],
      color: 'from-amber-500 to-orange-600',
      icon: Crown,
      cta: 'Assinar Anual',
      highlight: true,
      badge: 'Mais Popular',
    },
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Enfermeira',
      avatar: 'MS',
      rating: 5,
      comment: 'Aplicativo incrível! Me ajuda diariamente a verificar interações medicamentosas dos meus pacientes. A interface é intuitiva e as informações são muito precisas. Vale cada centavo!',
      plan: 'Plano Anual',
    },
    {
      name: 'Dr. Carlos Mendes',
      role: 'Médico Clínico Geral',
      avatar: 'CM',
      rating: 5,
      comment: 'Ferramenta essencial para minha prática médica. A calculadora de dosagem é extremamente útil e a análise de sintomas com IA me surpreendeu positivamente. Recomendo!',
      plan: 'Plano Mensal',
    },
    {
      name: 'Ana Paula Costa',
      role: 'Farmacêutica',
      avatar: 'AC',
      rating: 5,
      comment: 'Uso todos os dias na farmácia. Os clientes adoram quando consigo dar informações detalhadas sobre os medicamentos. O banco de dados é completo e sempre atualizado!',
      plan: 'Plano Anual',
    },
    {
      name: 'Roberto Oliveira',
      role: 'Estudante de Medicina',
      avatar: 'RO',
      rating: 5,
      comment: 'Como estudante, esse app tem sido um grande aliado nos meus estudos. As informações são confiáveis e me ajudam muito nas aulas práticas. O teste grátis me convenceu!',
      plan: 'Plano Mensal',
    },
    {
      name: 'Juliana Santos',
      role: 'Cuidadora de Idosos',
      avatar: 'JS',
      rating: 5,
      comment: 'Cuido de vários idosos que tomam múltiplos medicamentos. Este app me dá segurança ao verificar interações e dosagens. Não consigo mais trabalhar sem ele!',
      plan: 'Plano Anual',
    },
    {
      name: 'Pedro Almeida',
      role: 'Técnico em Enfermagem',
      avatar: 'PA',
      rating: 5,
      comment: 'Excelente custo-benefício! A análise de sintomas com IA é impressionante e me ajuda a orientar melhor os pacientes. Suporte rápido e eficiente. Super recomendo!',
      plan: 'Plano Mensal',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-teal-600 via-emerald-600 to-green-600 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Escolha Seu Plano
          </h1>
          <p className="text-xl sm:text-2xl text-emerald-100 mb-4 max-w-3xl mx-auto">
            Comece com 7 dias grátis e tenha acesso completo a todas as funcionalidades
          </p>
          <p className="text-base sm:text-lg text-emerald-200 max-w-2xl mx-auto">
            Cancele quando quiser, sem compromisso
          </p>
        </div>
      </div>

      {/* Plans Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                  plan.highlight ? 'ring-4 ring-amber-400 transform scale-105' : ''
                }`}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {plan.badge}
                  </div>
                )}

                {/* Header */}
                <div className={`bg-gradient-to-br ${plan.color} text-white p-6 sm:p-8`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-bold">{plan.name}</h3>
                  </div>
                  
                  <div className="mb-2">
                    <span className="text-4xl sm:text-5xl font-bold">{plan.price}</span>
                    <span className="text-lg text-white/80 ml-2">{plan.period}</span>
                  </div>
                  
                  <p className="text-white/90 text-sm">{plan.description}</p>
                </div>

                {/* Features */}
                <div className="p-6 sm:p-8">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full bg-gradient-to-r ${plan.color} text-white font-semibold py-4 px-6 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              O Que Nossos Usuários Dizem
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Milhares de profissionais de saúde e usuários confiam em nossa plataforma diariamente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-emerald-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="flex items-start justify-between mb-4">
                  <Quote className="w-8 h-8 text-emerald-600 opacity-50" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <p className="text-gray-700 mb-6 text-sm leading-relaxed">
                  "{testimonial.comment}"
                </p>

                {/* User Info */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-emerald-600 font-medium mt-1">
                      {testimonial.plan}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-50 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Perguntas Frequentes
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Como funciona o teste gratuito?
              </h3>
              <p className="text-gray-700">
                Você tem acesso completo a todas as funcionalidades premium por 7 dias, sem necessidade de cartão de crédito. 
                Após o período, você pode escolher continuar com um plano pago ou cancelar sem custos.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Posso cancelar a qualquer momento?
              </h3>
              <p className="text-gray-700">
                Sim! Você pode cancelar sua assinatura a qualquer momento, sem multas ou taxas adicionais. 
                Seu acesso continuará até o final do período pago.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Qual a diferença entre os planos?
              </h3>
              <p className="text-gray-700">
                Todos os planos oferecem acesso completo às funcionalidades. A diferença está no período de cobrança: 
                o plano anual oferece economia de 16% comparado ao mensal, além de benefícios exclusivos como acesso antecipado a novas funcionalidades.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Os dados são atualizados regularmente?
              </h3>
              <p className="text-gray-700">
                Sim! Nosso banco de dados de medicamentos é atualizado constantemente com informações das principais fontes médicas 
                e farmacêuticas, garantindo que você tenha sempre as informações mais recentes e precisas.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Pronto para começar?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Experimente gratuitamente por 7 dias, sem compromisso
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-white text-emerald-600 font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Começar Agora
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
