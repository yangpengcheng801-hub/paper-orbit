import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { BACKEND, FRONTEND, MIRROR, findPython, run, venvPythonPath } from './lib.mjs'

const python = findPython()
if (!python) {
  console.error('[错误] 未找到 Python，请先安装 Python 3.10+')
  process.exit(1)
}

let venvPy = venvPythonPath()
if (!venvPy) {
  console.log('[1/3] 创建 Python 虚拟环境...')
  if (run(python[0], [...python.slice(1), '-m', 'venv', '.venv'], { cwd: BACKEND }) !== 0) {
    console.error('[错误] 虚拟环境创建失败')
    process.exit(1)
  }
  venvPy = venvPythonPath()
}

if (!venvPy) {
  console.error('[错误] 找不到虚拟环境 Python')
  process.exit(1)
}

console.log('[2/3] 安装后端依赖（首次较慢）...')
if (run(venvPy, ['-m', 'pip', 'install', '--upgrade', 'pip'], { cwd: BACKEND }) !== 0) {
  process.exit(1)
}

let pipOk = run(venvPy, ['-m', 'pip', 'install', '-r', 'requirements.txt'], { cwd: BACKEND }) === 0
if (!pipOk) {
  console.log('默认源失败，尝试清华镜像...')
  pipOk = run(venvPy, ['-m', 'pip', 'install', '-r', 'requirements.txt', '-i', MIRROR], { cwd: BACKEND }) === 0
}
if (!pipOk) {
  console.error('[错误] pip 安装失败')
  process.exit(1)
}

console.log('[3/3] 安装前端依赖...')
if (run('npm', ['install'], { cwd: FRONTEND }) !== 0) {
  process.exit(1)
}

const envPath = join(BACKEND, '.env')
const examplePath = join(BACKEND, '.env.example')
if (!existsSync(envPath) && existsSync(examplePath)) {
  copyFileSync(examplePath, envPath)
  console.log('\n已生成 backend/.env，请填写 LLM_API_KEY\n')
}

console.log('setup 完成。')
