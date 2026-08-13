import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    // "@/..." -> src/... (shadcn/ui convention).
    // fileURLToPath keeps this working on older Node than import.meta.dirname.
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  build: {
    rollupOptions: {
      output: {
        // ag-grid + xlsx are shared by every dashboard's
        // _shared/dashboardKit import.
        // Without this, they may be duplicated into each
        // dashboard's own lazy chunk.
        manualChunks(id) {
          if (
            id.includes('ag-grid-community') ||
            id.includes('ag-grid-react') ||
            id.includes('ag-stack') ||
            id.includes('/xlsx/')
          ) {
            return 'vendor-datagrid';
          }
        },
      },
    },
  },

  server: {
    // Allow access from all network interfaces.
    host: true,

    port: 8080,

    // Allow all hostnames/domains.
    allowedHosts: true,

    // The repo is bind-mounted into the container and dashboard
    // files are written by a different container.
    // Filesystem events don't cross those mounts, so watch by polling.
    watch: {
      usePolling: true,
      interval: 1000,
      binaryInterval: 2000,
      ignored: [
        '**/node_modules/**',
        '**/.git/**',
        '**/dist/**',
        '**/.tsbuildinfo',
      ],
    },

    proxy: {
      // Shared /api proxy — currently points at AI-Access-Hub's backend
      // container (ai-access-hub-backend-1, published on 4041). That backend
      // mounts its own routes under /api (e.g. /api/audit-log), so the path
      // is forwarded as-is — no prefix stripped. Note: RYTAIL's own backend
      // calls (auth/login, dashboards, admin/users, …) also go through this
      // same path, so they'll only work once this backend exposes RYTAIL's
      // routes too — see BACKEND_URL below.
      '/api': {
        target: process.env.BACKEND_URL || 'http://localhost:4041',
        changeOrigin: true,
      },
    },
  },
});