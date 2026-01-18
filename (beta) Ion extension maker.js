class IonExtensionMaker {
  constructor() {
    this.extension = null;
    this.lastBlock = null;
  }

  getInfo() {
    return {
      id: "ionext",
      name: "Ion Extension Maker",
      color1: "#5d7cff",
      color2: "#3c52c9",

      // ✅ SAFE SVG ICON (DO NOT FORMAT)
      iconURI:
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><rect x='3' y='3' width='18' height='18' rx='4' fill='%235d7cff'/><path d='M8 7h8v2H8zm0 4h8v2H8zm0 4h5v2H8z' fill='white'/></svg>",

      blocks: [
        // ===== EXTENSION CORE =====
        {
          opcode: "createExtension",
          blockType: Scratch.BlockType.COMMAND,
          text: "create extension named [NAME]",
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "My Extension"
            }
          }
        },

        {
          opcode: "setExtensionId",
          blockType: Scratch.BlockType.COMMAND,
          text: "set extension id to [ID]",
          arguments: {
            ID: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "myextension"
            }
          }
        },

        // ===== BLOCK CREATION =====
        {
          opcode: "createBlock",
          blockType: Scratch.BlockType.COMMAND,
          text: "create block [TEXT] type [TYPE] opcode [OPCODE] code [CODE]",
          arguments: {
            TEXT: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "do thing"
            },
            TYPE: {
              type: Scratch.ArgumentType.STRING,
              menu: "blockTypes"
            },
            OPCODE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "doThing"
            },
            CODE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "return 0;"
            }
          }
        },

        // ===== ARGUMENTS =====
        {
          opcode: "addNumberArg",
          blockType: Scratch.BlockType.COMMAND,
          text: "add number input [NAME]",
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "value"
            }
          }
        },

        {
          opcode: "addStringArg",
          blockType: Scratch.BlockType.COMMAND,
          text: "add text input [NAME]",
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "text"
            }
          }
        },

        {
          opcode: "addBooleanArg",
          blockType: Scratch.BlockType.COMMAND,
          text: "add boolean input [NAME]",
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "flag"
            }
          }
        },

        // ===== CODE TOOLS =====
        {
          opcode: "appendCode",
          blockType: Scratch.BlockType.COMMAND,
          text: "add code line [LINE]",
          arguments: {
            LINE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "// code"
            }
          }
        },

        {
          opcode: "clearCode",
          blockType: Scratch.BlockType.COMMAND,
          text: "clear block code"
        },

        {
          opcode: "setAsync",
          blockType: Scratch.BlockType.COMMAND,
          text: "make last block async"
        },

        {
          opcode: "useVM",
          blockType: Scratch.BlockType.COMMAND,
          text: "allow Scratch VM access"
        },

        // ===== UI / METADATA =====
        {
          opcode: "addHTML",
          blockType: Scratch.BlockType.COMMAND,
          text: "add HTML [HTML]",
          arguments: {
            HTML: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "<div></div>"
            }
          }
        },

        {
          opcode: "addCSS",
          blockType: Scratch.BlockType.COMMAND,
          text: "add CSS [CSS]",
          arguments: {
            CSS: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "body {}"
            }
          }
        },

        {
          opcode: "setIcon",
          blockType: Scratch.BlockType.COMMAND,
          text: "set SVG icon [SVG]",
          arguments: {
            SVG: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "<svg></svg>"
            }
          }
        },

        // ===== OUTPUT =====
        {
          opcode: "compiledCode",
          blockType: Scratch.BlockType.REPORTER,
          text: "compiled extension code"
        },

        {
          opcode: "openViewer",
          blockType: Scratch.BlockType.COMMAND,
          text: "open extension code viewer"
        }
      ],

      menus: {
        blockTypes: ["command", "reporter", "boolean"]
      }
    };
  }

  // ===== CORE =====

  createExtension({ NAME }) {
    this.extension = {
      name: NAME,
      id: "myextension",
      blocks: [],
      html: "",
      css: "",
      icon: ""
    };
  }

  setExtensionId({ ID }) {
    if (!this.extension) return;
    this.extension.id = ID.toLowerCase().replace(/[^a-z0-9_]/g, "");
  }

  // ===== BLOCK BUILDING =====

  createBlock({ TEXT, TYPE, OPCODE, CODE }) {
    if (!this.extension) return;

    this.lastBlock = {
      text: TEXT,
      type: TYPE,
      opcode: OPCODE,
      args: {},
      code: CODE,
      async: false,
      useVM: false
    };

    this.extension.blocks.push(this.lastBlock);
  }

  addNumberArg({ NAME }) {
    this._addArg(NAME, Scratch.ArgumentType.NUMBER);
  }

  addStringArg({ NAME }) {
    this._addArg(NAME, Scratch.ArgumentType.STRING);
  }

  addBooleanArg({ NAME }) {
    this._addArg(NAME, Scratch.ArgumentType.BOOLEAN);
  }

  _addArg(name, type) {
    if (!this.lastBlock) return;
    this.lastBlock.args[name] = { type };
  }

  appendCode({ LINE }) {
    if (!this.lastBlock) return;
    this.lastBlock.code += "\n" + LINE;
  }

  clearCode() {
    if (this.lastBlock) this.lastBlock.code = "";
  }

  setAsync() {
    if (this.lastBlock) this.lastBlock.async = true;
  }

  useVM() {
    if (this.lastBlock) this.lastBlock.useVM = true;
  }

  // ===== UI =====

  addHTML({ HTML }) {
    if (this.extension) this.extension.html += HTML;
  }

  addCSS({ CSS }) {
    if (this.extension) this.extension.css += CSS;
  }

  setIcon({ SVG }) {
    if (this.extension) this.extension.icon = SVG;
  }

  // ===== OUTPUT =====

  compiledCode() {
    if (!this.extension) return "";

    const blocks = this.extension.blocks
      .map(
        b => `
{
  opcode: "${b.opcode}",
  blockType: Scratch.BlockType.${b.type.toUpperCase()},
  text: "${b.text}",
  arguments: ${JSON.stringify(b.args, null, 2)}
}`
      )
      .join(",");

    const funcs = this.extension.blocks
      .map(
        b => `
${b.async ? "async " : ""}${b.opcode}(args) {
${b.code}
}`
      )
      .join("\n");

    return `
class ${this.extension.name.replace(/\s+/g, "")} {
  getInfo() {
    return {
      id: "${this.extension.id}",
      name: "${this.extension.name}",
      blocks: [${blocks}]
    };
  }
${funcs}
}
Scratch.extensions.register(
  new ${this.extension.name.replace(/\s+/g, "")}()
);
`;
  }

  openViewer() {
    const tab = window.open("", "_blank");
    tab.document.body.style.background = "black";
    tab.document.body.style.color = "white";
    tab.document.body.style.fontFamily = "monospace";
    tab.document.body.style.whiteSpace = "pre";
    tab.document.body.textContent = this.compiledCode();
  }
}

Scratch.extensions.register(new IonExtensionMaker());
