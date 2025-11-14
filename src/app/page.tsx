"use client";

import { Download, Zap, Users, Clock, Star, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-green-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8 border border-white/20">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300" />
              <span className="text-white text-xs sm:text-sm font-medium">Seu Parceiro Inteligente de Aprendizado</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
              Conheça o <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-green-400 bg-clip-text text-transparent">FlashGenius</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
              Você já sentiu que, por mais que estude, o conteúdo simplesmente não fixa na sua memória? Chegou a hora de transformar sua forma de aprender!
            </p>
            
            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 sm:mb-12 px-4">
              <a 
                href="#" 
                className="group w-full sm:w-auto bg-white hover:bg-gray-100 text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6 group-hover:animate-bounce" />
                <div className="text-left">
                  <div className="text-xs text-gray-600">Baixar na</div>
                  <div className="font-bold">Google Play</div>
                </div>
              </a>
              
              <a 
                href="#" 
                className="group w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-2xl font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6 group-hover:animate-bounce" />
                <div className="text-left">
                  <div className="text-xs text-purple-100">Baixar na</div>
                  <div className="font-bold">App Store</div>
                </div>
              </a>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto px-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/20">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">500K+</div>
                <div className="text-xs sm:text-sm text-gray-300">Usuários Ativos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/20">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">10M+</div>
                <div className="text-xs sm:text-sm text-gray-300">Flashcards Criados</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/20 col-span-2 md:col-span-1">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">4.9★</div>
                <div className="text-xs sm:text-sm text-gray-300">Avaliação Média</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is FlashGenius Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                🔍 O Que é o FlashGenius?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed">
                Imagine um aplicativo de flashcards aprimorado com inteligência artificial, que não apenas cria cartões de memória, mas também utiliza técnicas comprovadas de <span className="text-purple-400 font-semibold">repetição espaçada</span> e <span className="text-blue-400 font-semibold">recuperação ativa</span>. Com o FlashGenius, você se despede do método tradicional de estudo e dá as boas-vindas a uma maneira mais eficiente, interativa e divertida de aprender!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gamified Learning Section */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                🎮 Aprenda de Forma Gamificada
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-gradient-to-br from-purple-500/20 to-purple-700/20 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-purple-400/30 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Flashcards Dinâmicos</h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  Transforme o conteúdo que você já está aprendendo em flashcards dinâmicos que se adaptam ao seu ritmo.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-700/20 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-blue-400/30 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <Star className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Sistema de Pontos</h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  A cada resposta correta, você acumula pontos e avança nos níveis de aprendizado. Quanto mais você estuda, mais horas de diversão você ganha!
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-green-500/20 to-green-700/20 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-green-400/30 hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Competição Saudável</h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  Compare seu desempenho com amigos e conquiste troféus, estimulando uma competição saudável e motivadora.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Efficient Memorization Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                🧠 Memorização Eficiente
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-10">Com o FlashGenius, você:</p>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Memoriza tudo o que aprende</h3>
                  <p className="text-sm sm:text-base text-gray-200">
                    Com a ajuda de algoritmos que ajustam a frequência de revisão, garantindo que o conteúdo mais desafiador seja revisado com mais frequência.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300">
                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">Constrói conhecimento duradouro</h3>
                  <p className="text-sm sm:text-base text-gray-200">
                    Não apenas para provas, mas para a vida inteira!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
                ✨ Vantagens do FlashGenius
              </h2>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-white/20 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🎨</div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Interface Intuitiva</h3>
                <p className="text-sm sm:text-base text-gray-200">Simples e fácil de usar, ideal para todos os níveis de usuários.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-white/20 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🤖</div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Conteúdo Personalizado</h3>
                <p className="text-sm sm:text-base text-gray-200">A IA transforma suas anotações e materiais de estudo em flashcards personalizados.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-white/20 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 sm:col-span-2 lg:col-span-1">
                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">📱</div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Acesso a Qualquer Hora</h3>
                <p className="text-sm sm:text-base text-gray-200">Estude no ônibus, em casa ou durante uma pausa no trabalho.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-green-600/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
              Não perca mais tempo!
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-10 max-w-2xl mx-auto">
              Dê um passo rumo ao aprendizado efetivo e divertido. Baixe o FlashGenius agora e descubra como é fácil memorizar tudo o que você aprende!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 sm:mb-8">
              <a 
                href="#" 
                className="group w-full sm:w-auto bg-white hover:bg-gray-100 text-gray-900 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6 group-hover:animate-bounce" />
                <div className="text-left">
                  <div className="text-xs text-gray-600">Baixar na</div>
                  <div className="font-bold text-base sm:text-lg">Google Play</div>
                </div>
              </a>
              
              <a 
                href="#" 
                className="group w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
              >
                <Download className="w-5 h-5 sm:w-6 sm:h-6 group-hover:animate-bounce" />
                <div className="text-left">
                  <div className="text-xs text-purple-100">Baixar na</div>
                  <div className="font-bold text-base sm:text-lg">App Store</div>
                </div>
              </a>
            </div>
            
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
              Seja o gênio dos flashcards com o FlashGenius! 🌟
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 bg-black/30 backdrop-blur-sm border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4">
              © 2024 FlashGenius. Todos os direitos reservados.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
              <a href="#" className="hover:text-white transition-colors">Suporte</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
