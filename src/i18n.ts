import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  "en-US": {
    translation: {
      "search": "Search...",
      "logout": "Log Out",
      "privacy": "Privacy",
      "links": "Links",
      "contact": "Contact",
      "language": "Language",

      "profile": {
        "menu": "Profile",
        "title": "Edit Profile",
        "description": "Make changes to your profile here. Click save when you're done.",
        "name": "Name",
        "role": "Role",
        "save": "Save changes",
        "saved": "Profile updated successfully",
        "permissions": "Permissions",
        "roles": {
          "superAdmin": "Super Administrator",
          "admin": "Administrator",
          "user": "Standard User",
          "custom": "Custom"
        },
        "perms": {
          "view": "View",
          "edit": "Edit",
          "customize": "Customize"
        },
        "selectRole": "Select role",
        "changePassword": "Change Password",
        "currentPassword": "Current Password",
        "newPassword": "New Password",
        "confirmNewPassword": "Confirm New Password",
        "passwordUpdated": "Password updated successfully",
        "error": {
          "currentPasswordRequired": "Current password is required",
          "passwordsDoNotMatch": "Passwords do not match",
          "passwordTooShort": "Password must be at least 6 characters",
          "cannotDeleteSuperAdmin": "Administrators cannot delete Super Administrators"
        },
        "deleteAccount": "Delete Account",
        "deleteConfirm": "Are you sure?",
        "deleteWarning": "This action cannot be undone. This will permanently delete your account."
      },
      "nav": {
        "dashboard": "Dashboard",
        "extensions": "Extensions",
        "ivr": "IVR",
        "trunks": "Trunks",
        "recordings": "Recordings",
        "settings": "Settings",
        "billing": "Billing",
        "support": "Support",
        "logout": "Log Out"
      },
      "users": {
        "title": "Users",
        "list": {
          "title": "Registered Users",
          "add": "Add User",
          "headers": {
            "name": "Name",
            "email": "Email",
            "role": "Role",
            "actions": "Actions"
          }
        },
        "dialog": {
          "addTitle": "Add User",
          "editTitle": "Edit User",
          "save": "Save User",
          "success": "User saved successfully",
          "deleteTitle": "Delete User",
          "deleteConfirm": "Are you sure you want to delete this user?"
        }
      },
      "notifications": {
        "title": "Notifications",
        "empty": "No notifications",
        "markAllRead": "Mark all as read",
        "new": "New",
        "viewAll": "View all notifications"
      },
      "login": {
        "subtitle": "Sign in to your account",
        "tabs": {
          "login": "Login",
          "register": "Register"
        },
        "email": "Email",
        "password": "Password",
        "confirmPassword": "Confirm Password",
        "signIn": "Sign In",
        "signingIn": "Signing in...",
        "createAccount": "Create account",
        "creatingAccount": "Creating account...",
        "orContinue": "Or continue with",
        "forgotPassword": "Forgot password?",
        "recoverTitle": "Recover Password",
        "recoverDescription": "Enter your email to receive a recovery link.",
        "sendLink": "Send Recovery Link",
        "sending": "Sending...",
        "backToLogin": "Back to login",
        "footer": "By clicking continue, you agree to our Terms of Service and Privacy Policy.",
        "error": {
          "fillFields": "Please fill in all fields",
          "login": "Login failed"
        },
        "success": {
          "login": "Login successful"
        }
      },
      "dashboard": {
        "title": "Fusion PBX Dashboard",
        "callVolume": "Call Volume",
        "chart": {
          "state": "State",
          "external": "External"
        },
        "extensions": {
          "title": "Extensions",
          "activeCalls": "Active Calls",
          "header": "Extensions",
          "status": "Status",
          "calls": "Calls"
        },
        "trunks": {
          "title": "Trunks",
          "firstName": "First Name",
          "status": "Trunks Status",
          "deserts": "Deserts",
          "badge": {
            "call": "Call",
            "idle": "Idle",
            "offline": "Offline"
          }
        }
      },
      "billing": {
        "title": "Billing & Consumption",
        "currentPlan": "Current Plan",
        "planName": "Business Pro",
        "planFeatures": "50 Extensions • Unlimited calls • 100GB Storage",
        "month": "/month",
        "upgrade": "Upgrade Plan",
        "cycle": "Billing Cycle",
        "currentPeriod": "Current Period",
        "nextInvoice": "Next Invoice",
        "daysRemaining": "Days Remaining",
        "days": "days",
        "stats": {
          "extensionsUsed": "Extensions Used",
          "minutesUsed": "Minutes Used",
          "storageUsed": "Storage Used",
          "unlimited": "Unlimited",
          "of": "of"
        },
        "history": {
          "title": "Invoice History",
          "export": "Export All",
          "paid": "Paid"
        }
      },
      "extensions": {
        "title": "Extensions Management",
        "stats": {
          "total": "Total Extensions",
          "registered": "Registered",
          "unregistered": "Unregistered",
          "activeCalls": "Active Calls",
          "online": "Online",
          "offline": "Offline"
        },
        "list": {
          "title": "Extensions List",
          "search": "Search extensions...",
          "new": "New Extension",
          "headers": {
            "extension": "Extension",
            "name": "Name",
            "email": "Email",
            "status": "Status",
            "callsToday": "Calls Today",
            "actions": "Actions"
          }
        }
      },
      "ivr": {
        "title": "IVR Management",
        "subtitle": "Configure and manage your Interactive Voice Response menus",
        "create": "Create IVR",
        "options": "Options",
        "calls": "Calls",
        "active": "Active",
        "inactive": "Inactive",
        "schedule": {
          "title": "Business Hours",
          "closed": "Closed"
        },
        "menus": {
          "main": "Main Menu",
          "mainDesc": "Principal menu with options",
          "support": "Support Queue",
          "supportDesc": "Technical support routing",
          "sales": "Sales Department",
          "salesDesc": "Sales team IVR",
          "afterHours": "After Hours",
          "afterHoursDesc": "Outside business hours menu"
        },
        "days": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      },
      "recordings": {
        "title": "Call Recordings",
        "stats": {
          "total": "Total Recordings",
          "duration": "Total Duration",
          "storage": "Storage Used"
        },
        "recent": "Recent Recordings",
        "search": "Search recordings...",
        "filter": "Filter by Date",
        "headers": {
          "date": "Date",
          "time": "Time",
          "caller": "Caller",
          "destination": "Destination",
          "duration": "Duration",
          "size": "Size",
          "actions": "Actions"
        }
      },
      "settings": {
        "title": "Settings",
        "company": {
          "title": "Company Information",
          "description": "Manage your organization details",
          "name": "Company Name",
          "domain": "FusionPBX Domain",
          "email": "Contact Email",
          "phone": "Contact Phone",
          "save": "Save Changes"
        },
        "security": {
          "title": "Security",
          "description": "Configure security preferences",
          "2fa": "Two-Factor Authentication",
          "2faDesc": "Add an extra layer of security to your account",
          "timeout": "Session Timeout",
          "timeoutDesc": "Automatically log out after inactivity",
          "whitelist": "IP Whitelist",
          "whitelistDesc": "Restrict access to specific IP addresses"
        },
        "notifications": {
          "title": "Notifications",
          "description": "Manage notification preferences",
          "email": "Email Notifications",
          "emailDesc": "Receive updates via email",
          "system": "System Alerts",
          "systemDesc": "Get notified about system status changes",
          "reports": "Call Reports",
          "reportsDesc": "Daily call activity summary"
        }
      },
      "support": {
        "title": "Technical Support",
        "stats": {
          "open": "Open Tickets",
          "inProgress": "In Progress",
          "resolved": "Resolved"
        },
        "tickets": {
          "title": "Support Tickets",
          "new": "New Ticket",
          "created": "Created",
          "updated": "Updated"
        },
        "form": {
          "title": "Quick Support",
          "subject": "Subject",
          "subjectPlace": "Brief description of the issue",
          "desc": "Description",
          "descPlace": "Describe your issue in detail...",
          "priority": "Priority",
          "low": "Low",
          "medium": "Medium",
          "high": "High",
          "submit": "Submit Ticket"
        },
        "status": {
          "open": "Open",
          "inProgress": "In Progress",
          "resolved": "Resolved"
        },
        "priority": {
          "low": "Low",
          "medium": "Medium",
          "high": "High"
        }
      },
      "trunks": {
        "title": "Trunks Management",
        "stats": {
          "total": "Total Trunks",
          "connected": "Connected",
          "active": "Active",
          "inbound": "Inbound Today",
          "outbound": "Outbound Today"
        },
        "list": {
          "title": "Configured Trunks",
          "add": "Add Trunk",
          "headers": {
            "name": "Name",
            "provider": "Provider",
            "type": "Type",
            "channels": "Channels",
            "status": "Status",
            "inbound": "Inbound",
            "outbound": "Outbound"
          }
        }
      },
      "footer": {
        "privacy": "Privacy",
        "links": "Links",
        "contact": "Contact",
        "logout": "Log Out"
      }
    }
  },
  "pt-BR": {
    translation: {
      "search": "Pesquisar...",
      "logout": "Sair",
      "privacy": "Privacidade",
      "links": "Links",
      "contact": "Contato",
      "language": "Idioma",

      "profile": {
        "menu": "Perfil",
        "title": "Editar Perfil",
        "description": "Faça alterações em seu perfil aqui. Clique em salvar quando terminar.",
        "name": "Nome",
        "role": "Função",
        "save": "Salvar alterações",
        "saved": "Perfil atualizado com sucesso",
        "permissions": "Permissões",
        "roles": {
          "superAdmin": "Super Administrador",
          "admin": "Administrador",
          "user": "Usuário Padrão",
          "custom": "Personalizado"
        },
        "perms": {
          "view": "Visualizar",
          "edit": "Editar",
          "customize": "Personalizar"
        },
        "selectRole": "Selecione a função",
        "changePassword": "Alterar Senha",
        "currentPassword": "Senha Atual",
        "newPassword": "Nova Senha",
        "confirmNewPassword": "Confirmar Nova Senha",
        "passwordUpdated": "Senha atualizada com sucesso",
        "error": {
          "currentPasswordRequired": "Senha atual é obrigatória",
          "passwordsDoNotMatch": "As senhas não coincidem",
          "passwordTooShort": "A senha deve ter pelo menos 6 caracteres",
          "cannotDeleteSuperAdmin": "Administradores não podem excluir Super Administradores"
        },
        "deleteAccount": "Excluir Conta",
        "deleteConfirm": "Tem certeza?",
        "deleteWarning": "Esta ação não pode ser desfeita. Isso excluirá permanentemente sua conta."
      },
      "nav": {
        "dashboard": "Painel",
        "extensions": "Ramais",
        "ivr": "URA",
        "trunks": "Troncos",
        "recordings": "Gravações",
        "settings": "Configurações",
        "billing": "Faturamento",
        "support": "Suporte",
        "logout": "Sair"
      },
      "users": {
        "title": "Usuários",
        "list": {
          "title": "Usuários Cadastrados",
          "add": "Novo Usuário",
          "headers": {
            "name": "Nome",
            "email": "Email",
            "role": "Perfil",
            "actions": "Ações"
          }
        },
        "dialog": {
          "addTitle": "Adicionar Usuário",
          "editTitle": "Editar Usuário",
          "save": "Salvar Usuário",
          "success": "Usuário salvo com sucesso",
          "deleteTitle": "Excluir Usuário",
          "deleteConfirm": "Tem certeza que deseja excluir este usuário?"
        }
      },
      "notifications": {
        "title": "Notificações",
        "empty": "Nenhuma notificação",
        "markAllRead": "Marcar todas como lidas",
        "new": "Nova",
        "viewAll": "Ver todas as notificações"
      },
      "login": {
        "subtitle": "Faça login na sua conta",
        "tabs": {
          "login": "Entrar",
          "register": "Cadastrar"
        },
        "email": "E-mail",
        "password": "Senha",
        "confirmPassword": "Confirmar Senha",
        "signIn": "Entrar",
        "signingIn": "Entrando...",
        "createAccount": "Criar conta",
        "creatingAccount": "Criando conta...",
        "orContinue": "Ou continue com",
        "forgotPassword": "Esqueceu a senha?",
        "recoverTitle": "Recuperar Senha",
        "recoverDescription": "Digite seu e-mail para receber um link de recuperação.",
        "sendLink": "Enviar Link de Recuperação",
        "sending": "Enviando...",
        "backToLogin": "Voltar para o login",
        "footer": "Ao clicar em continuar, você concorda com nossos Termos de Serviço e Política de Privacidade.",
        "error": {
          "fillFields": "Por favor, preencha todos os campos",
          "login": "Falha no login"
        },
        "success": {
          "login": "Login realizado com sucesso"
        }
      },
      "dashboard": {
        "title": "Painel Fusion PBX",
        "callVolume": "Volume de Chamadas",
        "chart": {
          "state": "Estado",
          "external": "Externo"
        },
        "extensions": {
          "title": "Ramais",
          "activeCalls": "Chamadas Ativas",
          "header": "Ramais",
          "status": "Status",
          "calls": "Chamadas"
        },
        "trunks": {
          "title": "Troncos",
          "firstName": "Primeiro Nome",
          "status": "Status do Tronco",
          "deserts": "Deserts",
          "badge": {
            "call": "Chamada",
            "idle": "Ocioso",
            "offline": "Offline"
          }
        }
      },
      "billing": {
        "title": "Faturamento e Consumo",
        "currentPlan": "Plano Atual",
        "planName": "Business Pro",
        "planFeatures": "50 Ramais • Chamadas ilimitadas • 100GB Armazenamento",
        "month": "/mês",
        "upgrade": "Upgrade de Plano",
        "cycle": "Ciclo de Faturamento",
        "currentPeriod": "Período Atual",
        "nextInvoice": "Próxima Fatura",
        "daysRemaining": "Dias Restantes",
        "days": "dias",
        "stats": {
          "extensionsUsed": "Ramais Usados",
          "minutesUsed": "Minutos Usados",
          "storageUsed": "Armazenamento Usado",
          "unlimited": "Ilimitado",
          "of": "de"
        },
        "history": {
          "title": "Histórico de Faturas",
          "export": "Exportar Tudo",
          "paid": "Pago"
        }
      },
      "extensions": {
        "title": "Gerenciamento de Ramais",
        "stats": {
          "total": "Total de Ramais",
          "registered": "Registrados",
          "unregistered": "Não Registrados",
          "activeCalls": "Chamadas Ativas",
          "online": "Online",
          "offline": "Offline"
        },
        "list": {
          "title": "Lista de Ramais",
          "search": "Buscar ramais...",
          "new": "Novo Ramal",
          "headers": {
            "extension": "Ramal",
            "name": "Nome",
            "email": "E-mail",
            "status": "Status",
            "callsToday": "Chamadas Hoje",
            "actions": "Ações"
          }
        }
      },
      "ivr": {
        "title": "Gerenciamento de URA",
        "subtitle": "Configure e gerencie seus menus de Resposta Audível (URA)",
        "create": "Criar URA",
        "options": "Opções",
        "calls": "Chamadas",
        "active": "Ativo",
        "inactive": "Inativo",
        "schedule": {
          "title": "Horário Comercial",
          "closed": "Fechado"
        },
        "menus": {
          "main": "Menu Principal",
          "mainDesc": "Menu principal com opções",
          "support": "Fila de Suporte",
          "supportDesc": "Roteamento de suporte técnico",
          "sales": "Departamento de Vendas",
          "salesDesc": "URA da equipe de vendas",
          "afterHours": "Fora de Hora",
          "afterHoursDesc": "Menu fora do horário comercial"
        },
        "days": ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
      },

      "recordings": {
        "title": "Gravações de Chamadas",
        "stats": {
          "total": "Total de Gravações",
          "duration": "Duração Total",
          "storage": "Armazenamento Usado"
        },
        "recent": "Gravações Recentes",
        "search": "Buscar gravações...",
        "filter": "Filtrar por Data",
        "headers": {
          "date": "Data",
          "time": "Hora",
          "caller": "Origem",
          "destination": "Destino",
          "duration": "Duração",
          "size": "Tamanho",
          "actions": "Ações"
        }
      },
      "settings": {
        "title": "Configurações",
        "company": {
          "title": "Informações da Empresa",
          "description": "Gerencie os detalhes da sua organização",
          "name": "Nome da Empresa",
          "domain": "Domínio FusionPBX",
          "email": "E-mail de Contato",
          "phone": "Telefone de Contato",
          "save": "Salvar Alterações"
        },
        "security": {
          "title": "Segurança",
          "description": "Configure preferências de segurança",
          "2fa": "Autenticação de Dois Fatores",
          "2faDesc": "Adicione uma camada extra de segurança à sua conta",
          "timeout": "Tempo Limite da Sessão",
          "timeoutDesc": "Sair automaticamente após inatividade",
          "whitelist": "Lista Branca de IP",
          "whitelistDesc": "Restringir acesso a endereços IP específicos"
        },
        "notifications": {
          "title": "Notificações",
          "description": "Gerencie preferências de notificação",
          "email": "Notificações por E-mail",
          "emailDesc": "Receba atualizações por e-mail",
          "system": "Alertas do Sistema",
          "systemDesc": "Receba notificações sobre mudanças de status do sistema",
          "reports": "Relatórios de Chamadas",
          "reportsDesc": "Resumo diário de atividade de chamadas"
        }
      },
      "support": {
        "title": "Suporte Técnico",
        "stats": {
          "open": "Tickets Abertos",
          "inProgress": "Em Andamento",
          "resolved": "Resolvidos"
        },
        "tickets": {
          "title": "Tickets de Suporte",
          "new": "Novo Ticket",
          "created": "Criado",
          "updated": "Atualizado"
        },
        "form": {
          "title": "Suporte Rápido",
          "subject": "Assunto",
          "subjectPlace": "Breve descrição do problema",
          "desc": "Descrição",
          "descPlace": "Descreva seu problema em detalhes...",
          "priority": "Prioridade",
          "low": "Baixa",
          "medium": "Média",
          "high": "Alta",
          "submit": "Enviar Ticket"
        },
        "status": {
          "open": "Aberto",
          "inProgress": "Em Andamento",
          "resolved": "Resolvido"
        },
        "priority": {
          "low": "Baixa",
          "medium": "Média",
          "high": "Alta"
        }
      },
      "trunks": {
        "title": "Gerenciamento de Troncos",
        "stats": {
          "total": "Total de Troncos",
          "connected": "Conectados",
          "active": "Ativo",
          "inbound": "Entrada Hoje",
          "outbound": "Saída Hoje"
        },
        "list": {
          "title": "Troncos Configurados",
          "add": "Adicionar Tronco",
          "headers": {
            "name": "Nome",
            "provider": "Provedor",
            "type": "Tipo",
            "channels": "Canais",
            "status": "Status",
            "inbound": "Entrada",
            "outbound": "Saída"
          }
        }
      },
      "footer": {
        "privacy": "Privacidade",
        "links": "Links",
        "contact": "Contato",
        "logout": "Sair"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt-BR", // Default language set to Portuguese (Brazil)
    fallbackLng: "pt-BR",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
