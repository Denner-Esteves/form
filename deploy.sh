#!/bin/bash

echo "🚀 Iniciando deploy do formulário..."

# Parar o PM2 se estiver rodando
echo "📦 Parando aplicação anterior..."
pm2 stop teste-form 2>/dev/null || true
pm2 delete teste-form 2>/dev/null || true

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Fazer build
echo "🔨 Fazendo build..."
npm run build

# Iniciar com PM2
echo "🚀 Iniciando aplicação..."
pm2 start ecosystem.config.js

# Salvar configuração do PM2
echo "💾 Salvando configuração..."
pm2 save

# Mostrar status
echo "✅ Deploy concluído!"
echo "📊 Status da aplicação:"
pm2 status

echo ""
echo "🌐 Aplicação rodando em: http://localhost:3000"
echo "📧 Formulário disponível em: http://localhost:3000/form"
echo ""
echo "📝 Para ver os logs: pm2 logs teste-form"
echo "🔄 Para reiniciar: pm2 restart teste-form"
