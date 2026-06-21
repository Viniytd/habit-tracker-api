import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  Switch,
  FormControlLabel,
  IconButton,
  AppBar,
  Toolbar,
  CircularProgress,
} from '@mui/material';
import {
  ArrowBack,
  Person as PersonIcon,
  Lock as LockIcon,
  Brightness4 as MoonIcon,
  Brightness7 as SunIcon,
  Notifications as BellIcon,
  Save as SaveIcon,
} from '@mui/icons-material';
import { useTheme } from './ThemeProvider';
import { toast } from 'sonner';
import { updateProfile } from '../services/auth';
import { getApiErrorMessage } from '../services/api';

interface User {
  id: number;
  email: string;
  name: string;
}

interface MuiSettingsPageProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (name: string) => void;
}

export function MuiSettingsPage({ user, onBack, onUpdateUser }: MuiSettingsPageProps) {
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState(user.name);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [isSavingName, setIsSavingName] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name === user.name) return;

    setIsSavingName(true);
    try {
      await updateProfile(user.id, { nome: name });
      onUpdateUser(name);
      toast.success('Nome atualizado com sucesso!');
    } catch (error) {
      toast.error('Não foi possível atualizar o nome', { description: getApiErrorMessage(error) });
    } finally {
      setIsSavingName(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('As senhas não coincidem!');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('A senha deve ter no mínimo 8 caracteres!');
      return;
    }

    setIsSavingPassword(true);
    try {
      await updateProfile(user.id, { senha: newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      toast.success('Senha alterada com sucesso!');
    } catch (error) {
      toast.error('Não foi possível alterar a senha', { description: getApiErrorMessage(error) });
    } finally {
      setIsSavingPassword(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        backgroundImage: (t) =>
          `repeating-linear-gradient(to bottom, transparent, transparent 35px, ${t.palette.divider} 35px, ${t.palette.divider} 36px)`,
      }}
    >
      <AppBar position="static" color="transparent" elevation={0} sx={{ bgcolor: 'transparent' }}>
        <Toolbar>
          <IconButton onClick={onBack} edge="start" color="primary">
            <ArrowBack />
          </IconButton>
          <Typography variant="h5" sx={{ ml: 2, fontStyle: 'italic' }}>
            Configurações
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <PersonIcon color="primary" />
                <Box>
                  <Typography variant="h6">Perfil</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Atualize suas informações pessoais
                  </Typography>
                </Box>
              </Box>
              <form onSubmit={handleUpdateName}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    value={user.email}
                    disabled
                    helperText="O email não pode ser alterado"
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={isSavingName ? <CircularProgress size={16} color="inherit" /> : <SaveIcon />}
                    disabled={!name.trim() || name === user.name || isSavingName}
                    sx={{ alignSelf: 'flex-start' }}
                  >
                    Salvar Alterações
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <LockIcon color="primary" />
                <Box>
                  <Typography variant="h6">Segurança</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Altere sua senha
                  </Typography>
                </Box>
              </Box>
              <form onSubmit={handleChangePassword}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    type="password"
                    label="Senha Atual"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                  <TextField
                    fullWidth
                    type="password"
                    label="Nova Senha"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  <TextField
                    fullWidth
                    type="password"
                    label="Confirmar Nova Senha"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={isSavingPassword ? <CircularProgress size={16} color="inherit" /> : <LockIcon />}
                    disabled={isSavingPassword}
                    sx={{ alignSelf: 'flex-start' }}
                  >
                    Alterar Senha
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                {theme === 'dark' ? <MoonIcon color="primary" /> : <SunIcon color="primary" />}
                <Box>
                  <Typography variant="h6">Aparência</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Personalize a interface
                  </Typography>
                </Box>
              </Box>
              <FormControlLabel
                control={<Switch checked={theme === 'dark'} onChange={toggleTheme} />}
                label={
                  <Box>
                    <Typography variant="body1">
                      Tema {theme === 'dark' ? 'Escuro' : 'Claro'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {theme === 'dark' ? 'Modo noturno ativado' : 'Modo diurno ativado'}
                    </Typography>
                  </Box>
                }
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <BellIcon color="primary" />
                <Box>
                  <Typography variant="h6">Notificações</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Gerencie alertas e lembretes
                  </Typography>
                </Box>
              </Box>
              <FormControlLabel
                control={
                  <Switch
                    checked={notifications}
                    onChange={() => {
                      setNotifications(!notifications);
                      toast.success(
                        !notifications ? 'Notificações ativadas!' : 'Notificações desativadas!'
                      );
                    }}
                  />
                }
                label={
                  <Box>
                    <Typography variant="body1">Lembretes de Hábitos</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Receba notificações para completar seus hábitos
                    </Typography>
                  </Box>
                }
              />
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
