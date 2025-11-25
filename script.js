const pergunta = ["O que é o enfermeiro e qual é o seu papel na sociedade?", "Qual a diferença entre técnico de enfermagem e enfermeiro?" , "Como funciona a triagem em hospitais e UPAs?" , "O que é aferir os sinais vitais e quais são os principais?" , "Quando devo procurar atendimento médico em vez de ficar em casa?"];
const resposta = ["A enfermagem é a área responsável pelo cuidado direto ao paciente. O enfermeiro avalia, organiza o atendimento, orienta e toma decisões clínicas importantes para garantir a saúde e segurança do paciente. " , "O técnico de enfermagem executa procedimentos, como aplicar medicação e fazer curativos. Já o enfermeiro tem formação superior, planeja cuidados, coordena equipes e toma decisões clínicas." , "A triagem é a etapa inicial do atendimento, onde um profissional avalia o paciente e classifica o nível de urgência. Isso serve para garantir que quem está em risco seja atendido mais rápido." , " Aferir os sinais vitais significa medir: temperatura, pressão arterial, frequência cardíaca, frequência respiratória e, às vezes, saturação de oxigênio. Eles mostram como o corpo está funcionando." , "Você deve procurar atendimento médico quando houver febre persistente, falta de ar, dor intensa, sangramentos, desmaios, alergias graves ou qualquer sintoma que esteja piorando rapidamente."]

function falar(texto) {
    const discurso = new SpeechSynthesisUtterance(texto);
    discurso.lang = "pt-br"
    discurso.rate = 1;

    window.SpeechSynthesis.speak(discurso);
}

function ouvir() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const reconhecer = new SpeechRecognition();

    reconhecer.lang = "pt-BR";
    reconhecer.interimResults = false;

    // muda o botão quando começar
    const botao = document.getElementById("texto");
    botao.innerHTML = "🔴 Ouvindo...";

    reconhecer.start();

    // quando ouvir e gerar resultado
    reconhecer.onresult = function (event) {
        const textoFalado = event.results[0][0].transcript.toLowerCase();

        for (let i = 0; i < pergunta.length; i++) {
            if (textoFalado.includes(pergunta[i].toLowerCase())) {
                falar(resposta[i]);
                return;
            }
        }

        falar("Desculpe, eu não entendi.");
    }

    // quando terminar (soltou o microfone)
    reconhecer.onend = function () {
        botao.innerHTML = "🎤 Falar";
    }

    // se der erro, também volta o texto
    reconhecer.onerror = function () {
        botao.innerHTML = "🎤 Falar";
        falar("Houve um erro ao ouvir.");
    }
}
