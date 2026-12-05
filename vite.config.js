import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr';
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repositoryName && repositoryName !== 'webinferly.github.io'
  ? `/${repositoryName}/`
  : '/'

export default defineConfig(({ mode }) => ({
	// vite-react-ssg creates its dev server without forwarding its resolved mode.
	// Keep the selected mode on the config so Vite loads the matching .env file.
  base,
	mode: process.env.MODE || mode,
	plugins: [
		react(),svgr(),tailwindcss()],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		}
	},
	server: {
    allowedHosts: ['devapp.facefusion.app'],
		host: '0.0.0.0',
		port: 8100
	}
}))

