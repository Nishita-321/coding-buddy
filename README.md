# Coding Buddy

An AI-powered code analysis tool that helps developers find bugs, get optimization suggestions, and receive corrected code — all powered by Google's Gemini API.

## Features

- **AI Code Analysis** — Paste any code and get a detailed review covering bugs, best practices, and improvements.
- **Syntax-Highlighted Editor** — Built-in CodeMirror editor with line numbers, bracket matching, code folding, and autocompletion.
- **Multi-Language Support** — JavaScript, TypeScript, Python, C, C++, Java, HTML, and CSS.
- **Formatted Output** — Gemini's response is rendered as rich Markdown with styled headings, code blocks, lists, and tables.
- **Responsive Design** — Works on desktop and mobile.

## Tech Stack

- **React 19** — UI framework
- **Vite 7** — Build tool and dev server
- **CodeMirror 6** — Code editor (via @uiw/react-codemirror)
- **React Router** — Client-side routing
- **React Markdown** — Renders AI output as formatted HTML
- **Gemini API** — Google's generative AI for code analysis
- **CSS** — Custom styling with CSS variables, no external UI library

## Project Structure

```
src/
  main.jsx                  Entry point, wraps app in BrowserRouter
  App.jsx                   Router shell with Navbar and Routes
  style.css                 All styles (variables, layout, components, responsive)
  components/
    Navbar.jsx              Navigation bar with active link state
    CodeEditor.jsx          CodeMirror editor with language selection
    OutputPanel.jsx         Displays AI response, loading, error, and empty states
  pages/
    Home.jsx                Main page with editor and output panel
    About.jsx               Project description and feature overview
    Contact.jsx             Developer contact links (GitHub, LinkedIn)
  utils/
    gemini.js               Gemini API integration
```

## Getting Started

1. **Clone the repository**

```bash
git clone https://github.com/nishita-321/coding-buddy.git
cd coding-buddy
```

2. **Install dependencies**

```bash
npm install
```

3. **Add your Gemini API key**

Open `src/utils/gemini.js` and replace `YOUR_GEMINI_API_KEY` with your actual key from [Google AI Studio](https://aistudio.google.com/apikey).

4. **Start the development server**

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Pages

- **Home** (`/`) — Code editor on the left, AI analysis output on the right.
- **About** (`/about`) — Overview of what Coding Buddy does and the technologies used.
- **Contact** (`/contact`) — Links to the developer's GitHub and LinkedIn profiles.

## Author

**Nishita Garg**

- GitHub: [github.com/nishita-321](https://github.com/nishita-321)
- LinkedIn: [linkedin.com/in/nishitagarg](https://www.linkedin.com/in/nishitagarg/)
