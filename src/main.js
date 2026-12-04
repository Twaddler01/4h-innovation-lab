import "./style.css";

import { EditorView, basicSetup } from "codemirror";

import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";

import { oneDark } from "@codemirror/theme-one-dark";

// Starter source code

const starter = {
    html: `<h1>My First Website</h1>
<p>Welcome to my 4-H project!</p>

<button id="helloButton">
    Click Me!
</button>

<p id="message"></p>`,

    css: `body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background: #f0f7ee;
    color: #26382b;
}

h1 {
    color: #26734d;
}

button {
    padding: 12px 20px;
    background: #26734d;
    color: white;
    border: none;
    border-radius: 8px;
}`,

    js: `document
    .getElementById("helloButton")
    .addEventListener("click", function() {

        document.getElementById("message")
            .textContent = "Great job!";

    });`
};

// Create editor instances

const htmlEditor = new EditorView({
    doc: starter.html,
    extensions: [basicSetup, html(), oneDark],
    parent: document.getElementById("htmlEditor")
});

const cssEditor = new EditorView({
    doc: starter.css,
    extensions: [basicSetup, css(), oneDark],
    parent: document.getElementById("cssEditor")
});

const jsEditor = new EditorView({
    doc: starter.js,
    extensions: [basicSetup, javascript(), oneDark],
    parent: document.getElementById("jsEditor")
});

// Run project in sandboxed preview

const preview = document.getElementById("preview");

document.getElementById("runButton").addEventListener("click", () => {
    const html = htmlEditor.state.doc.toString();
    const css = cssEditor.state.doc.toString();
    const js = jsEditor.state.doc.toString();

    preview.srcdoc = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>${css}</style>
            </head>
            <body>
                ${html}

                <script>
                    ${js}
                <\/script>
            </body>
            </html>
        `;
});

// Initial preview

document.getElementById("runButton").click();
