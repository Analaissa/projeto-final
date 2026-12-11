# DOCUMENTAÇÃO DO PROJETO ECOLUMI
**Sistema de localização e gerenciamento de pontos de descarte de lixo eletrônico no Distrito Federal**

## 1. Apresentação do projeto

O EcoLumi é um sistema desenvolvido com o objetivo de facilitar a localização de pontos de descarte adequado de resíduos eletrônicos no Distrito Federal. A plataforma busca incentivar o descarte consciente e contribuir para a preservação ambiental por meio da divulgação de locais que recebem esse tipo de material.

O sistema permite consultar pontos de descarte, visualizar suas localizações em um mapa, filtrar os resultados e cadastrar ou editar informações sobre os locais.

Além das funcionalidades de consulta e gerenciamento, o projeto apresenta uma página informativa sobre Green IT, abordando a relação entre tecnologia e sustentabilidade.

## 2. Objetivos

- Facilitar a localização de pontos de descarte de lixo eletrônico no DF.
- Divulgar informações sobre os materiais aceitos em cada local.
- Incentivar práticas de descarte consciente.
- Permitir o cadastro, a edição e a exclusão de pontos.
- Promover a conscientização sobre sustentabilidade e Green IT.

## 3. Tecnologias utilizadas

Com base nos arquivos analisados, foram identificadas as seguintes tecnologias:

- **HTML:** estrutura das páginas do sistema.
- **CSS:** estilização, identidade visual e organização dos elementos.
- **JavaScript:** funcionalidades e interações do usuário.
- **Python:** desenvolvimento da aplicação backend.
- **FastAPI:** criação das rotas e comunicação com o frontend.
- **Leaflet:** exibição do mapa interativo.
- **SQLite ou outro banco configurado:** o banco de dados é acessado por meio dos arquivos de configuração, mas o tipo utilizado precisa ser confirmado no arquivo correspondente.
- **jsPDF:** geração de documentos PDF no frontend.

## 4. Estrutura do projeto

O projeto está organizado em duas partes principais:

### 4.1 Backend — pasta `api`

Responsável pelo processamento das informações, comunicação com o banco de dados e disponibilização dos endpoints utilizados pelo frontend.

Entre os arquivos analisados estão:

- `popular_banco.py`: realiza a carga inicial de dados no banco.
- `routers/pontos.py`: apresenta as rotas relacionadas ao gerenciamento dos pontos de descarte.

### 4.2 Frontend — pasta `frontend`

Responsável pela interface visual e pela interação com o usuário.

Arquivos analisados:

- `index.html`: página inicial e consulta dos pontos.
- `cadastrar_ponto.html`: formulário de cadastro e edição.
- `sobre.html`: página informativa sobre Green IT.
- `css/style.css`: estilização das páginas.
- `js/config.js`: configurações e funções compartilhadas.
- `js/listar_pontos.js`: funcionalidades de consulta e listagem.
- `js/cadastrar_ponto.js`: funcionalidades de cadastro e edição.

## 5. Banco de dados e carga inicial

O arquivo `popular_banco.py` é responsável por realizar a carga inicial das informações no banco de dados.

Ele importa os componentes de conexão e estrutura do banco, além dos modelos `Regiao` e `PontoDescarte`.

O arquivo contém uma lista chamada `PONTOS`, com registros de locais de descarte, incluindo informações como:

- Nome do estabelecimento ou ponto.
- Endereço.
- Região administrativa.
- Materiais aceitos.
- Horário de funcionamento.
- Contato.
- Fonte da informação.

A função `popular()` realiza a criação das tabelas, verifica se já existem pontos cadastrados e, caso não existam, insere os registros iniciais.

O código também procura associar cada ponto à sua respectiva região, evitando a duplicação da carga inicial quando já existem pontos cadastrados.

## 6. Backend — rotas de pontos

O arquivo `routers/pontos.py` apresenta um roteador FastAPI com o prefixo `/pontos`, responsável por agrupar as operações relacionadas aos pontos de descarte.

Foram identificadas operações correspondentes a:

- **GET:** consulta e listagem de pontos.
- **POST:** cadastro de um novo ponto.
- **PUT:** atualização de um ponto existente.
- **DELETE:** exclusão de um ponto.

Também existe uma proposta de filtragem por região e tipo de material.

**Observação técnica:** no código analisado, algumas funções retornam mensagens de demonstração em vez de consultar ou modificar efetivamente o banco de dados. Também foi identificada uma possível inconsistência de indentação e duplicidade na rota GET `/`. Portanto, a implementação dessas rotas precisa ser revisada antes de serem consideradas totalmente funcionais.

## 7. Desenvolvimento do frontend

O frontend foi desenvolvido utilizando HTML, CSS e JavaScript, com o objetivo de oferecer uma interface simples para consulta e gerenciamento dos pontos de descarte.

A estrutura é dividida em três páginas principais: página inicial, página de cadastro e edição e página informativa sobre Green IT.

### 7.1 Página inicial — `index.html`

A página inicial apresenta o sistema e permite que o usuário encontre pontos de descarte de lixo eletrônico.

Entre seus elementos estão:

- Cabeçalho com logo e navegação.
- Apresentação do objetivo do EcoLumi.
- Botão para localizar o ponto mais próximo.
- Botão para exibir ou ocultar o mapa.
- Opção para gerar PDF.
- Filtros por região e material.
- Atalhos para materiais específicos.
- Mapa interativo.
- Área de resultados com os pontos encontrados.
- Modal de confirmação de exclusão.
- Área de notificações.

A página utiliza a biblioteca Leaflet para apresentar o mapa e os arquivos JavaScript para executar as funcionalidades.

### 7.2 Funcionalidades de listagem — `listar_pontos.js`

O arquivo `listar_pontos.js` é responsável pelas funcionalidades relacionadas à consulta e apresentação dos pontos de descarte.

Entre as funcionalidades identificadas estão:

- Carregamento dos pontos disponibilizados pela API.
- Apresentação dos pontos em cartões.
- Aplicação de filtros por região e material.
- Exibição dos locais no mapa.
- Busca do ponto mais próximo por meio da localização do usuário.
- Geração de arquivo PDF.
- Confirmação de exclusão de pontos.

O arquivo também contempla um modo de demonstração para situações em que a API não está disponível, permitindo apresentar dados locais.

### 7.3 Página de cadastro — `cadastrar_ponto.html`

A página `cadastrar_ponto.html` contém o formulário utilizado para cadastrar ou editar pontos de descarte.

Os campos identificados são:

- Nome do ponto.
- Região administrativa.
- Contato.
- Endereço.
- Tipos de materiais aceitos.
- Horário de funcionamento.
- Fonte da informação.

A página também apresenta botões para salvar ou cancelar a operação, além de uma área de status da API.

### 7.4 Funcionalidades de cadastro e edição — `cadastrar_ponto.js`

O arquivo `cadastrar_ponto.js` controla o funcionamento do formulário.

Suas principais responsabilidades são:

- Identificar se o usuário está cadastrando ou editando um ponto.
- Obter o identificador do ponto pela URL.
- Carregar as regiões disponíveis.
- Buscar os dados de um ponto existente.
- Preencher os campos do formulário durante a edição.
- Validar os campos obrigatórios.
- Enviar os dados para a API.

Para cadastrar um novo ponto, utiliza uma requisição POST. Para atualizar um registro existente, utiliza uma requisição PUT.

O código também apresenta tratamento para o modo de demonstração e mensagens de retorno ao usuário.

### 7.5 Configurações compartilhadas — `config.js`

O arquivo `config.js` reúne configurações e funções utilizadas em diferentes partes do frontend.

Entre suas responsabilidades estão:

- Definir o endereço da API.
- Controlar a variável `modoDemo`.
- Armazenar as regiões carregadas em cache.
- Disponibilizar uma lista de regiões para o modo de demonstração.
- Exibir notificações por meio da função `mostrarToast()`.
- Atualizar o indicador de conexão com a API.
- Carregar as regiões por meio de uma requisição à API.
- Preencher os campos de seleção de regiões.
- Identificar o nome de uma região a partir de seu código.

Quando a API não está disponível, o arquivo utiliza regiões previamente definidas para manter parte da interface funcionando.

### 7.6 Página informativa — `sobre.html`

A página `sobre.html` apresenta informações sobre Green IT, conceito relacionado ao uso sustentável da tecnologia da informação.

O conteúdo aborda:

- Impactos ambientais do lixo eletrônico.
- Consequências do descarte inadequado.
- Contaminação do solo e da água.
- Presença de substâncias como chumbo, mercúrio, cádmio e lítio em determinados resíduos.
- Dados e estatísticas sobre resíduos eletrônicos e consumo energético.
- Legislação brasileira relacionada à gestão de resíduos sólidos.
- Orientações sobre o descarte correto de materiais eletrônicos.

A página também apresenta alertas sobre locais que não recebem esse tipo de resíduo, reforçando a importância de verificar os materiais aceitos antes de realizar o descarte.

## 8. Estilização e identidade visual — `style.css`

O arquivo `style.css` define a identidade visual e a organização das páginas do sistema EcoLumi.

Ele utiliza variáveis CSS para padronizar cores, bordas, arredondamentos e sombras dos elementos.

A paleta de cores combina tons escuros no fundo, verdes associados à proposta ecológica do projeto e detalhes em rosa, seguindo a identidade da logo.

O arquivo organiza visualmente os principais componentes:

- Cabeçalho e navegação.
- Banner principal.
- Barra de filtros e busca.
- Botões e ferramentas adicionais.
- Mapa interativo.
- Cartões dos pontos de descarte.
- Formulários de cadastro e edição.
- Página informativa sobre Green IT.
- Modal de confirmação e notificações.
- Rodapé com identificação da equipe.

Também são aplicados efeitos visuais, como mudanças de cor ao passar o cursor, animações e transições.

Por meio de regras de responsividade, a interface se adapta a telas menores, como celulares e tablets, reorganizando filtros, formulários, conteúdo informativo e outros elementos.

## 9. Considerações sobre a implementação

A análise dos arquivos demonstra que o EcoLumi possui uma estrutura dividida entre frontend e backend, com funcionalidades voltadas à consulta, localização e gerenciamento de pontos de descarte de resíduos eletrônicos.

O frontend apresenta as páginas e os recursos de interação, enquanto o backend possui a estrutura inicial de rotas e integração com o banco de dados.

Entretanto, a análise do código não substitui a execução e os testes do sistema. Algumas rotas do backend apresentam retornos demonstrativos e precisam de revisão para confirmar a integração completa com o banco de dados.

Também é necessário verificar o funcionamento conjunto das funcionalidades, incluindo cadastro, edição, exclusão, filtros, mapa e geração de PDF.

## 10. Conclusão

O EcoLumi busca unir tecnologia e sustentabilidade por meio de uma plataforma que facilita o acesso a informações sobre pontos de descarte de lixo eletrônico no Distrito Federal.

Além de oferecer recursos de localização e gerenciamento, o sistema possui uma proposta educativa, incentivando a conscientização ambiental e o uso responsável da tecnologia.

O desenvolvimento do projeto permite aplicar conhecimentos de desenvolvimento web, programação, banco de dados e integração entre sistemas, demonstrando como a tecnologia pode ser utilizada para contribuir com questões ambientais.
