<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/4da86632-2cb5-49a2-a692-469dda26cd86

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

# Plano Estratégico de Governança de TI 2026 - Serviços SP

## 📌 Visão Geral do Projeto

Este projeto demonstra a capacidade de transformar um planejamento estratégico complexo em formatos profissionais e acessíveis. O desafio central foi processar um **Plano Estratégico de Governança de TI** fornecido em um PDF de difícil extração, convertendo-o em um documento formatado em **ABNT para Word**, além de gerar materiais de comunicação estratégica como um **Pitch Executivo** e um **Post para LinkedIn**.

## 🎯 Objetivos

*   Extrair e estruturar dados de um PDF complexo (formato de imagem única).
*   Gerar um documento técnico completo seguindo as normas da **ABNT**.
*   Criar um **Pitch Curto** detalhando a metodologia de resolução.
*   Desenvolver um **Post Estratégico** para LinkedIn focado em autoridade e resultados.

## 🛠️ Metodologia e Etapas Técnicas

O projeto foi executado através de um pipeline de processamento de dados e automação:

1.  **Extração de Dados (PDF to Image):** Devido à estrutura do PDF original, utilizei `pdftocairo` para converter o documento em uma imagem PNG de alta definição.
2.  **Processamento de Imagem (Python):** Desenvolvi um script em Python utilizando a biblioteca `Pillow` para segmentar a imagem gigante em partes menores, otimizando o reconhecimento de texto.
3.  **OCR (Optical Character Recognition):** Apliquei o motor `Tesseract OCR` para transcrever o conteúdo visual em texto estruturado.
4.  **Estruturação em Markdown:** Organizei o conteúdo bruto em um arquivo `.md`, aplicando a hierarquia de títulos, tabelas de indicadores (BSC/KPIs) e matrizes de decisão (RACI/RICE).
5.  **Conversão ABNT (Pandoc):** Utilizei o `Pandoc` para converter o Markdown em um arquivo `.docx` perfeitamente formatado para o Microsoft Word.

## 📊 Principais Frameworks Abordados no Plano

O plano estratégico consolidado no documento inclui:
*   **Balanced Scorecard (BSC):** Dashboards de performance técnica e financeira.
*   **COBIT 2019 & ITIL 4:** Estruturas de governança e gestão de serviços.
*   **Matriz RACI:** Definição clara de papéis e responsabilidades.
*   **Priorização RICE:** Modelo matemático para alocação de recursos em projetos de TI.
*   **ISO 31000 & 27001:** Gestão de riscos e conformidade bancária.

## 🚀 Resultados Entregues

*   `Plano_Estrategico_ServicosSP_2026_ABNT.docx`: Documento final pronto para uso oficial.
*   `project_pitch.md`: Explicação técnica do processo de resolução.
*   `linkedin_post_singular.md`: Conteúdo para redes sociais focado em Personal Branding.

## 💻 Tecnologias Utilizadas

*   **Linguagem:** Python 3.11
*   **Bibliotecas:** Pillow (PIL), Tesseract OCR
*   **Ferramentas de Conversão:** Pandoc, pdftocairo
*   **Formatos:** Markdown, DOCX, PNG

---
*Projeto desenvolvido individualmente para demonstrar competências em Governança de TI, Engenharia de Prompt e Automação de Documentos.*
