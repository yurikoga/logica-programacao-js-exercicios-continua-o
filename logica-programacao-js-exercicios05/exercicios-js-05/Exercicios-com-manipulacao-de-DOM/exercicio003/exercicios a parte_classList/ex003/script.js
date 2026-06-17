/* Exercício 3: Menu Lateral Retrátil - Sidebar (Nível: Avançado)

Contexto: Muito comum em dashboards e aplicativos mobile. Um menu que fica escondido no canto esquerdo e desliza para dentro da tela.

HTML: Crie um botão com o texto "Menu" e uma tag <aside> (ou uma <div>) que será o seu menu lateral (coloque alguns links falsos dentro dela).

CSS: Estilize o menu lateral para que ele tenha largura fixa (ex: 250px), altura total da tela (height: 100vh) e uma cor de fundo escura. Crie uma classe chamada menu-aberto. Quando o menu não tiver essa classe, ele deve ficar escondido para fora da tela (Dica: use transform: translateX(-250px) e adicione transition: transform 0.3s para ficar suave). Quando ele ganhar a classe menu-aberto, use transform: translateX(0).

JavaScript: Ao clicar no botão "Menu", use o toggle para aplicar a classe menu-aberto no seu menu lateral. */