import { defineConfig } from 'vite'
import nunjucks from 'nunjucks'
import fs from 'fs'
import path from 'path'

export default defineConfig({
    root: 'src',
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        rollupOptions: {
            input: {
                main: path.resolve(__dirname, 'src/templates/index.njk'),
                about: path.resolve(__dirname, 'src/templates/about.njk'),
                contact: path.resolve(__dirname, 'src/templates/contact.njk')
            },
            output: {
                entryFileNames: '[name].html'
            }
        }
    },
    plugins: [
        {
            name: 'nunjucks-render',
            buildStart() {
                const env = nunjucks.configure('src/templates', { autoescape: true })

                const pages = ['index', 'about', 'contact']

                pages.forEach(page => {
                    const html = env.render(`${page}.njk`)
                    fs.writeFileSync(`src/${page}.html`, html)
                })
            }
        }
    ]
})
