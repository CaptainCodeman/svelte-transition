import process from 'node:process'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import adapter from '@sveltejs/adapter-static'
import { defineConfig } from 'vite'

const base = (
	process.argv.includes('dev') ? '' : (process.env.BASE_PATH ?? '')
) as '' | `/${string}`

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			adapter: adapter({
				fallback: '404.html',
			}),
			paths: {
				base,
			},
		}),
	],
})
