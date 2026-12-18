# Vó Lita – Sistema de pedidos

O garçom lança o pedido no celular e ele aparece na hora no tablet da cozinha.
O site fica no **GitHub Pages** (grátis). Os pedidos ficam no **Firebase** (grátis no plano Spark).

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O sistema inteiro |
| `firebase-config.js` | A configuração do seu Firebase (você preenche) |
| `firestore.rules` | As regras do banco (já coladas no Firebase) |
| `manifest.webmanifest`, pasta `img/` | Logo e ícones para "Adicionar à tela inicial" |

---

## 1. Criar o projeto no Firebase (5 min)

1. Entre em https://console.firebase.google.com com uma conta Google.
2. Clique em **Adicionar projeto**, dê o nome `vo-lita-pedidos` e conclua. Pode desligar o Google Analytics.

## 2. Ligar o banco de dados (Firestore)

1. No menu, vá em **Build → Firestore Database → Criar banco de dados**.
2. Escolha o local **southamerica-east1 (São Paulo)**.
3. Escolha **Iniciar no modo de produção**.
4. Abra a aba **Regras**, apague tudo, cole o conteúdo do arquivo `firestore.rules` e clique em **Publicar**.

## 3. Pegar a configuração

1. Clique na engrenagem → **Configurações do projeto**.
2. Em "Seus apps", clique no ícone **`</>`** (Web), dê um apelido e registre. **Não** marque Firebase Hosting.
3. Vai aparecer um bloco `const firebaseConfig = { ... }`. Copie os valores para o arquivo `firebase-config.js`, trocando os de exemplo.

## 4. Ativar o acesso sem conta

1. Vá em **Build → Authentication → Vamos começar**.
2. Em **Método de login**, ative **Anônimo**.
   O sistema entra sozinho em cada aparelho, sem e-mail nem senha.
   Atenção: quem tiver o endereço do site consegue usar o sistema. Compartilhe o link só com a família.

## 5. Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `volita-pedidos`).
2. Envie todos os arquivos desta pasta (**Add file → Upload files**).
3. Vá em **Settings → Pages**, em "Source" escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve.
4. Em 1 ou 2 minutos o endereço aparece, algo como `https://seu-usuario.github.io/volita-pedidos/`.
5. No Firebase, em **Authentication → Configurações → Domínios autorizados**, adicione `seu-usuario.github.io`.

## 6. Primeiro uso

1. Abra o endereço e digite seu nome (fica salvo no aparelho).
   Todo aparelho começa no **modo garçom**: só a tela de pedidos, sem Cozinha, Gestão e Cardápio.
2. No aparelho do dono, toque em **Modo** (canto de cima) → **Gerente** e crie o **PIN do gerente** (4 a 8 números).
   No tablet da cozinha, toque em **Modo** → **Tablet da cozinha** e digite o PIN.
   O PIN pode ser trocado em **Cardápio → Trocar PIN do gerente**.
3. Vá em **Cardápio**, clique em **Carregar cardápio de exemplo** (ou cadastre os seus pratos). Defina o número de mesas.
4. **Celular do garçom:** abra o endereço → menu do navegador → **Adicionar à tela inicial**. Fica como um app.
   Toque em **Ativar avisos** e permita as notificações.
   Quando a cozinha marca **Pronto**, o celular apita, vibra e mostra a mesa e os pratos na tela inteira.
   O aviso só sai quando o garçom toca em **Já servi na mesa** ou **Vou buscar agora**; enquanto não servir, o celular volta a apitar a cada 20 segundos.
5. **Tablet ou celular da cozinha:** abra na aba **Cozinha** e toque na faixa amarela **Toque aqui para ligar o som** (o celular só libera som depois de um toque). Som e voz já vêm ligados. Toque em **Tela cheia** (a tela fica sempre ligada). Deixe o aparelho fora do modo silencioso.
   Cada mesa tem um card só, com tudo o que ela pediu (refeição, bebida, sorvete) e um único botão: **✓ PRONTO**. Errou? Use **Desfazer** em "Prontos esperando garçom".

---

## Como funciona no dia a dia

**Garçom**
- **Mapa de mesas** com cores: livre, ocupada, na cozinha, pronto para servir (verde piscando) e pediu a conta.
- Toca na mesa → **Adicionar itens** → busca ou categorias → observações rápidas (sem cebola, ao ponto, sem gelo…) → Enviar.
- Tudo vai para a cozinha. No cardápio, cada item é **Refeição** (aparece em destaque no card) ou **Bebida / sorvete**.
- **Urgente** passa o pedido na frente. **Segurar** deixa o prato principal esperando até o garçom tocar em **Liberar**.
- **Repetir** lança de novo uma rodada igual.
- Quando fica pronto, o celular apita e vibra. A aba **Para servir** mostra o que buscar.
- **Fechar conta** (sem taxa de serviço): desconto, divisão por pessoa, vários pagamentos (Pix, crédito, débito, dinheiro com troco) e **Copiar conta** para mandar no WhatsApp.

**Cozinha**
- Um card por mesa: se a mesa pedir mais coisas antes de ficar pronto, entra no mesmo card. Refeições em destaque no topo; bebidas e sorvetes embaixo, em "Acompanha". com urgentes primeiro e tempo correndo (laranja a partir de 15 min, vermelho a partir de 25).
- **Pronto** avisa o garçom de tudo da mesa de uma vez.
- **Produzir agora**: soma o que falta fazer (ex.: 5× Feijoada) para preparar em lote.
- **Esgotar itens**: o prato some na hora do celular dos garçons.
- **Desfazer** se marcou pronto por engano.

**Gestão**
- Escolha o período: Hoje, Ontem, Últimos 7 dias, Este mês, Mês passado ou datas no calendário.
- Pedidos por hora, formas de pagamento, mais vendidos e vendas por garçom.
- **Copiar planilha** das contas fechadas para colar no Excel ou Google Planilhas.

O "dia" do sistema vira às 5h da manhã, para não cortar o movimento da madrugada.

## Custos

O plano gratuito do Firebase permite 50 mil leituras e 20 mil gravações por dia, o que dá para um restaurante movimentado.
Em **Gestão → Manutenção**, apague de vez em quando os registros com mais de 60 dias.
