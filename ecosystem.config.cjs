const rootDir = __dirname;
const houseOpsRoot = process.env.HOUSE_OPS_ROOT || "/home/brandon/house-ops";
const webHost = process.env.CHURCHOS_WEB_HOST || "127.0.0.1";
const webPort = process.env.CHURCHOS_WEB_PORT || "4173";
const tunnelProtocol = process.env.CHURCHOS_TUNNEL_PROTOCOL || "http";
const tunnelId = process.env.CHURCHOS_TUNNEL_ID || "churchos-web-local";
const healthPath = process.env.CHURCHOS_PUBLIC_HEALTH_PATH || "/";
const metadataFile =
  process.env.CHURCHOS_PUBLIC_METADATA_FILE || `${rootDir}/.runtime/public/churchos-web.json`;

module.exports = {
  apps: [
    {
      name: "churchos-web-public",
      cwd: rootDir,
      script: `${houseOpsRoot}/scripts/public-dev-service.js`,
      interpreter: "node",
      args: [
        "--name",
        "churchos-web-public",
        "--cwd",
        rootDir,
        "--host",
        webHost,
        "--port",
        webPort,
        "--protocol",
        tunnelProtocol,
        "--tunnel-id",
        tunnelId,
        "--health-path",
        healthPath,
        "--metadata-file",
        metadataFile,
        "--",
        "npm",
        "--workspace",
        "@churchos/web",
        "run",
        "dev",
        "--",
        "--host",
        webHost,
        "--port",
        webPort,
        "--strictPort",
      ],
      env: {
        HOUSE_OPS_ROOT: houseOpsRoot,
        CHURCHOS_WEB_HOST: webHost,
        CHURCHOS_WEB_PORT: webPort,
        CHURCHOS_TUNNEL_PROTOCOL: tunnelProtocol,
        CHURCHOS_TUNNEL_ID: tunnelId,
        CHURCHOS_PUBLIC_HEALTH_PATH: healthPath,
        CHURCHOS_PUBLIC_METADATA_FILE: metadataFile,
      },
      autorestart: true,
      restart_delay: 5000,
      max_restarts: 20,
      time: true,
    },
  ],
};
