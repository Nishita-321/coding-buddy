import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { cpp } from "@codemirror/lang-cpp";

const languageExtensions = {
    javascript: [javascript({ jsx: true })],
    typescript: [javascript({ jsx: true, typescript: true })],
    html: [html()],
    css: [css()],
    python: [python()],
    java: [java()],
    cpp: [cpp()],
    c: [cpp()],
};

function CodeEditor({ code, setCode, language, setLanguage, onAnalyze, onClear, loading }) {

    const extensions = language && languageExtensions[language]
        ? languageExtensions[language]
        : [javascript({ jsx: true })];

    return (
        <div className="leftBox">
            <div className="codeEditorTopBar">
                <p>Code Editor</p>
                <select
                    name="language"
                    id="language"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option value="">Auto Detect</option>
                    <option value="html">HTML</option>
                    <option value="css">CSS</option>
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                    <option value="c">C</option>
                    <option value="typescript">TypeScript</option>
                </select>
            </div>

            <div className="editor-wrapper">
                <CodeMirror
                    value={code}
                    onChange={(value) => setCode(value)}
                    extensions={extensions}
                    placeholder="// Paste your code here..."
                    theme="dark"
                    basicSetup={{
                        lineNumbers: true,
                        highlightActiveLineGutter: true,
                        highlightActiveLine: true,
                        foldGutter: true,
                        bracketMatching: true,
                        autocompletion: true,
                        indentOnInput: true,
                        closeBrackets: true,
                    }}
                    style={{
                        fontSize: "14px",
                        borderRadius: "8px",
                        overflow: "hidden",
                    }}
                />
            </div>

            <div className="codeEditorBottomBar">
                <button className="btn btn-clear" onClick={onClear}>
                    ✕ Clear
                </button>
                <button
                    className="btn btn-analyze"
                    onClick={onAnalyze}
                    disabled={loading}
                >
                    {loading ? "Analyzing..." : "⚡ Analyze with AI"}
                </button>
            </div>
        </div>
    )
}

export default CodeEditor
