/* ===== CONFIGURAÇÃO DO FIREBASE =====
   Cole aqui os valores do SEU projeto (Firebase Console › Configurações do projeto › Seus aplicativos › Configuração do SDK).
   Estes valores NÃO são segredo (identificam o projeto). Quem protege os dados são as regras do Firestore (firestore.rules),
   publicadas no Console do Firebase. NUNCA coloque aqui chaves de administrador, "service account" ou senhas. */
window.FIREBASE_CONFIG = {
  apiKey: "COLE_AQUI_apiKey",
  authDomain: "COLE_AQUI_authDomain",
  projectId: "COLE_AQUI_projectId",
  storageBucket: "COLE_AQUI_storageBucket",
  messagingSenderId: "COLE_AQUI_messagingSenderId",
  appId: "COLE_AQUI_appId"
  /* OPCIONAL — só mude se o Firebase recusar o identificador interno ("auth/invalid-email") no primeiro cadastro:
     , aliasDomain: "meusite.com.br"
     O aluno nunca vê nem digita e-mail: o app transforma "usuário" em "usuario@<aliasDomain>" apenas para o Firebase Authentication.
     Nenhum e-mail é enviado a esse endereço. Se mudar depois que houver contas, TODAS as contas existentes deixam de entrar. */
};
