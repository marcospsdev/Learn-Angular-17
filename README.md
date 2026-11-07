# Estudos de Angular 17+

Exemplos dos recursos novos do Angular: control flow, standalone e input transform.

---

## Sumário

- [Visão geral](#visão-geral)
- [Stack e versões](#stack-e-versões)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Primeiros passos](#primeiros-passos)
- [Scripts](#scripts)
- [Autor](#autor)

---

## Visão geral

Projeto de estudo dos recursos que chegaram a partir do Angular 17: componentes standalone, a nova sintaxe de control flow (`@if`, `@for`) e as transformações de `@Input` (`numberAttribute` e `booleanAttribute`), com SSR habilitado.

Principais funcionalidades:

- Componentes standalone
- Control flow com `@if`
- Input transform com `numberAttribute` e `booleanAttribute`
- SSR com Angular SSR

Feito em 2024, nos estudos de Angular.

---

## Stack e versões

| Categoria | Tecnologia | Versão |
| --- | --- | --- |
| Linguagem | TypeScript | 5.6 |
| Framework | Angular | 19.0 |
| Build | Angular CLI | 19.0 |
| Back-end | Express | 4.18 |
| Reatividade | RxJS | 7.8 |
| SSR | Angular SSR | 19.0 |
| Testes | Jasmine + Karma | 5.4 / 6.4 |
| Qualidade | Prettier | 3.4 |

As versões exatas estão no `package.json`.

---

## Estrutura do projeto

```
src/
  app/
    components/
    app.component.html
    app.component.scss
    app.component.spec.ts
    app.component.ts
    app.config.server.ts
    app.config.ts
    … (+1)
  index.html
  main.server.ts
  main.ts
  server.ts
  styles.scss
```

---

## Primeiros passos

### Pré-requisitos

- Node.js 18.19 ou mais recente
- npm

### Instalação

```bash
git clone https://github.com/marcospsdev/Learning-Angular-17.git
cd Learning-Angular-17
npm install
npm start                 # http://localhost:4200
```

---

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm start` | Servidor de desenvolvimento em http://localhost:4200 |
| `npm run build` | Build de produção em `dist/` |
| `npm run watch` | Build em modo watch |
| `npm test` | Testes unitários |
| `npm run serve:ssr:learnAngular17` | Serve o build com SSR |

---

## Autor

**Marcos Paulo** · Desenvolvedor Full-Stack

- LinkedIn: [in/marcospsdev](https://www.linkedin.com/in/marcospsdev)
- GitHub: [@marcospsdev](https://github.com/marcospsdev)
