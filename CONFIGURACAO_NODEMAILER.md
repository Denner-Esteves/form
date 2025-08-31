# Configuração do Nodemailer

## 1. Instalar dependências

Execute o comando para instalar o Nodemailer:

```bash
npm install
```

## 2. Configurar variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto com as seguintes variáveis:

```env
# Configurações do Nodemailer
EMAIL_USER=seu-email@gmail.com
EMAIL_PASS=sua-senha-de-app
EMAIL_TO=email-destino@exemplo.com
```

## 3. Configuração para Gmail

Para usar o Gmail como serviço de email:

1. Ative a verificação em duas etapas na sua conta Google
2. Gere uma "senha de app" em: https://myaccount.google.com/apppasswords
3. Use essa senha de app na variável `EMAIL_PASS`

## 4. Outros serviços de email

Se quiser usar outro serviço, modifique a configuração em `src/app/api/send-email/route.js`:

```javascript
const transporter = nodemailer.createTransporter({
  service: 'outlook', // ou 'yahoo', 'hotmail', etc.
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

## 5. Testar o formulário

1. Inicie o servidor: `npm run dev`
2. Acesse o formulário em `/form`
3. Preencha e envie o formulário
4. Verifique se o email foi recebido

## 6. Solução de problemas

- **Erro de autenticação**: Verifique se as credenciais estão corretas
- **Erro de conexão**: Verifique se o serviço de email está configurado corretamente
- **Email não recebido**: Verifique a pasta de spam e as configurações de firewall
