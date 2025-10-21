## 🚀 Blog do Agi - Automação de Testes 🎭

[![Playwright.dev](https://img.shields.io/badge/tested%20with-Playwright-green)](https://playwright.dev/docs/intro)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-ISC-blue)](https://opensource.org/licenses/ISC)

**Projeto de automação de testes para o Blog do Agi (https://blogdoagi.com.br/)**

- **Interpretador:** [Node.js v18+](https://nodejs.org/en/)
- **Ambiente de desenvolvimento:** [Visual Studio Code](https://code.visualstudio.com)
- **Linguagem:** [JavaScript](https://www.javascript.com)
- **Ferramenta de testes:** [Playwright v1.35+](https://playwright.dev/)
- **Relatório de teste:** [Allure v2.22+](https://www.npmjs.com/package/allure-playwright)
- **Site alvo:** [Blog do Agi](https://blogdoagi.com.br/)

## ✨ Pré-requisitos

### **Sistema Operacional**
- Windows 10/11, macOS 10.15+, ou Linux Ubuntu 18.04+
- Node.js v18 ou superior
- Git para controle de versão

### **Configuração do Ambiente**

**1. Clone o repositório:**
```bash
git clone <url-do-repositorio>
cd agi-blog-automation-tests
```

**2. Instale as dependências:**
```bash
npm install
```

**3. Instale os navegadores do Playwright:**
```bash
npx playwright install --with-deps
```

**4. Configure as variáveis de ambiente:**
```bash
cp .env.example .env.test
```

**5. Edite o arquivo .env.test com suas configurações:**
```env
BASE_URL=https://blogdoagi.com.br/
HEADLESS=true
BROWSER=chrome
VIEWPORT_WIDTH=1366
VIEWPORT_HEIGHT=728
```     

## ✨ Executando os Testes

### **Comandos Básicos**

**Executar todos os testes:**
```bash
npm run test
```

**Executar testes por categoria:**
```bash
# Testes de Smoke (rápidos e essenciais)
npm run test:smoke

# Testes de Regressão (completos)
npm run test:regression

# Testes de Integração (fluxos)
npm run test:integration

# Testes End-to-End (completos)
npm run test:e2e

# Todos os testes
npm run test:all
```

**Executar em modo headless (recomendado para CI/CD):**
```bash
npm run test:headless
```

**Executar com interface visual:**
```bash
npm run test:headed
```

**Executar com relatório Allure:**
```bash
npm run test:allure
```

**Gerar e abrir relatório Allure:**
```bash
npx allure generate ./allure-results --clean
npx allure open ./allure-report
```

**Executar com interface de debug:**
```bash
npm run test:ui
```

### **Categorias de Testes**

#### **🧪 Testes de Smoke (`tests/smoke/`)**
Testes rápidos e essenciais para verificar se o sistema está funcionando:
- ✅ Carregamento da página inicial
- ✅ Elementos essenciais presentes
- ✅ Execução rápida (< 30 segundos)

#### **🔄 Testes de Regressão (`tests/regression/`)**
Testes completos para garantir que funcionalidades existentes não quebraram:
- ✅ Responsividade em múltiplos dispositivos
- ✅ Navegação em diferentes artigos
- ✅ Validação de funcionalidades críticas

#### **🔗 Testes de Integração (`tests/integration/`)**
Testes de fluxos completos entre diferentes componentes:
- ✅ Fluxo completo de busca
- ✅ Integração entre páginas
- ✅ Validação de navegação

#### **🎯 Testes End-to-End (`tests/e2e/`)**
Testes completos que simulam o comportamento do usuário:
- ✅ Carregamento da página inicial
- ✅ Busca e navegação
- ✅ Responsividade
- ✅ Navegação para artigos específicos

### **Cenários de Teste Disponíveis**

1. **@homePage** - Validação da página inicial
   - Carregamento da página
   - Verificação do título
   - Listagem de artigos
   - Footer visível

2. **@searchAndNavigation** - Busca e navegação
   - Navegação para URL de busca
   - Validação de resultados
   - Verificação de URLs

3. **@articleContent** - Conteúdo de artigos
   - Navegação para artigo específico
   - Validação de conteúdo
   - Verificação de carregamento

4. **@responsiveness** - Responsividade
   - Teste em diferentes viewports
   - Desktop (1920x1080), tablet (768x1024) e mobile (375x667)

## 💡 Arquitetura do Projeto

### **Princípios da Arquitetura**

- **Reutilização:** Facilitar o desenvolvimento através de componentes reutilizáveis
- **Manutenibilidade:** Estrutura clara e organizada para fácil manutenção
- **Legibilidade:** Código limpo e bem documentado
- **Escalabilidade:** Arquitetura preparada para crescimento

### **Estrutura de Pastas**

```
├── .azure-pipelines/          # Configurações de CI/CD
│   ├── jenkins.yml           # Pipeline para Jenkins
│   ├── github-actions.yml    # Pipeline para GitHub Actions
│   └── gitlab-ci.yml         # Pipeline para GitLab CI
├── pages/                    # Page Objects
│   ├── base/                 # Classes base
│   ├── selectors/            # Seletores CSS/XPath
│   ├── BlogPage.js           # Página principal do blog
│   └── ArticlePage.js        # Página de artigos
├── steps/                    # Steps reutilizáveis
│   └── BlogSteps.js          # Steps do blog
├── tests/                    # Casos de teste organizados por categoria
│   ├── smoke/                # Testes de Smoke (rápidos e essenciais)
│   │   └── SmokeTests.spec.js
│   ├── regression/           # Testes de Regressão (completos)
│   │   └── RegressionTests.spec.js
│   ├── integration/          # Testes de Integração (fluxos)
│   │   └── IntegrationTests.spec.js
│   └── e2e/                  # Testes End-to-End (completos)
│       └── BlogTests.spec.js
├── utils/                    # Utilitários
├── environments/             # Configurações de ambiente
└── .env.example             # Exemplo de variáveis de ambiente
```

### **Padrões de Código**

- **Classes:** PascalCase (ex: `BlogPage`, `ArticlePage`)
- **Métodos:** camelCase (ex: `clickOnArticle()`, `getPageTitle()`)
- **Variáveis:** camelCase (ex: `pageTitle`, `articleContent`)
- **Constantes:** UPPER_SNAKE_CASE (ex: `BASE_URL`, `HEADLESS`)
- **Arquivos:** camelCase (ex: `blogPage.js`, `articlePage.js`)

### **Page Object Model (POM)**

O projeto utiliza o padrão Page Object Model para:
- **Separação de responsabilidades:** Lógica de teste separada da lógica de página
- **Reutilização:** Métodos podem ser reutilizados em diferentes testes
- **Manutenção:** Mudanças na UI requerem alterações apenas nos Page Objects

## 🔍 Camadas da Arquitetura

### **Camada de Testes**
- **tests/:** Casos de teste organizados por funcionalidade
- **BlogTests.spec.js:** Testes específicos do Blog do Agi

### **Camada de Páginas (Page Objects)**
- **pages/:** Representação das páginas web
- **BlogPage.js:** Página principal do blog
- **ArticlePage.js:** Página de artigos individuais
- **selectors/:** Seletores CSS/XPath organizados por página

### **Camada de Steps**
- **steps/:** Steps reutilizáveis para composição de testes
- **BlogSteps.js:** Steps específicos do blog

### **Camada de Utilitários**
- **utils/:** Classes e funções de suporte
- **BasePage.js:** Classe base para Page Objects

### **Camada de Configuração**
- **environments/:** Configurações de ambiente
- **.env.example:** Exemplo de variáveis de ambiente
- **playwright.config.js:** Configuração do Playwright

### **Camada de CI/CD**
- **.azure-pipelines/:** Configurações para diferentes plataformas de CI/CD
- **jenkins.yml:** Pipeline para Jenkins
- **github-actions.yml:** Pipeline para GitHub Actions
- **gitlab-ci.yml:** Pipeline para GitLab CI


## 📊 Relatórios e CI/CD

### **Relatórios Disponíveis**

**1. Relatório HTML do Playwright:**
```bash
npx playwright test --reporter=html
```
- Relatório interativo com screenshots
- Vídeos dos testes (se habilitado)
- Timeline de execução

**2. Relatório Allure:**
```bash
npm run test:allure
npx allure generate ./allure-results --clean
npx allure open ./allure-report
```
- Relatório detalhado com métricas
- Histórico de execuções
- Análise de tendências

### **Integração Contínua (CI/CD)**

O projeto inclui configurações para diferentes plataformas de CI/CD:

**Jenkins:**
```bash
# Usar o arquivo .azure-pipelines/jenkins.yml
# Configurar pipeline no Jenkins
```

**GitHub Actions:**
```bash
# Usar o arquivo .azure-pipelines/github-actions.yml
# Colocar na pasta .github/workflows/
```

**GitLab CI:**
```bash
# Usar o arquivo .azure-pipelines/gitlab-ci.yml
# Colocar na raiz do projeto como .gitlab-ci.yml
```

### **Configuração de CI/CD**

1. **Copie o arquivo apropriado:**
   - Para Jenkins: `.azure-pipelines/jenkins.yml`
   - Para GitHub: `.azure-pipelines/github-actions.yml` → `.github/workflows/`
   - Para GitLab: `.azure-pipelines/gitlab-ci.yml` → `.gitlab-ci.yml`

2. **Configure as variáveis de ambiente:**
   - `BASE_URL`: URL do site a ser testado
   - `HEADLESS`: Modo headless (true/false)
   - `BROWSER`: Navegador a ser usado

3. **Execute o pipeline:**
   - Os testes serão executados automaticamente
   - Relatórios serão gerados e disponibilizados