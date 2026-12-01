"use strict";
const { spawn } = require("node:child_process");
const path = require("node:path");
const { preparar } = require("./prepare.cjs");
(async () => {
  const perfil = process.argv.includes("--professor") ? "professor" : "aluno";
  const base = await preparar(perfil, undefined, true);
  const ambiente = { ...process.env, HUB_PROFILE: perfil, HUB_DEV_PAYLOAD: base };
  delete ambiente.ELECTRON_RUN_AS_NODE;
  const filho = spawn(require("electron"), [path.resolve(__dirname, "..")], {
    stdio: "inherit",
    env: ambiente,
    windowsHide: true,
  });
  filho.on("exit", (c) => process.exit(c ?? 1));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
