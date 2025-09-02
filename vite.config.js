const { defineConfig, splitVendorChunkPlugin } = require("vite");
const react = require("@vitejs/plugin-react-swc");
const babel = require("vite-plugin-es6-babel")

module.exports = defineConfig({
  plugins: [react(), splitVendorChunkPlugin(), babel()],
  server:{
    open: true,
    host: true,
  },
  hmr: {
      overlay: false,
  }
});
