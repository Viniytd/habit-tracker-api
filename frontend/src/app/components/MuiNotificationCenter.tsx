import { useState } from 'react';
import {
  IconButton,
  Badge,
  Popover,
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Button,
  Divider,
  Tooltip,
} from '@mui/material';
import {
  Notifications as BellIcon,
  Close as CloseIcon,
  DoneAll as DoneAllIcon,
} from '@mui/icons-material';
import type { NotificacaoApi } from '../services/notifications';

interface MuiNotificationCenterProps {
  notifications: NotificacaoApi[];
  onMarkAsRead: (id: number) => void;
  onMarkAllAsRead: () => void;
  onDelete: (id: number) => void;
}

function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  const diffMs = Date.now() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return 'agora mesmo';
  if (diffMin < 60) return `há ${diffMin} min`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `há ${diffH}h`;
  const diffD = Math.floor(diffH / 24);
  if (diffD === 1) return 'ontem';
  return `há ${diffD} dias`;
}

export function MuiNotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
}: MuiNotificationCenterProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const unreadCount = notifications.filter((n) => !n.lida).length;
  const open = Boolean(anchorEl);

  return (
    <>
      <Tooltip title="Notificações">
        <IconButton color="primary" onClick={(e) => setAnchorEl(e.currentTarget)}>
          <Badge badgeContent={unreadCount} color="error">
            <BellIcon />
          </Badge>
        </IconButton>
      </Tooltip>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Box sx={{ width: 360, maxHeight: 480, display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography variant="h6">Notificações</Typography>
            {unreadCount > 0 && (
              <Button size="small" startIcon={<DoneAllIcon />} onClick={onMarkAllAsRead}>
                Marcar todas como lidas
              </Button>
            )}
          </Box>
          <Divider />

          {notifications.length === 0 ? (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                Nenhuma notificação por aqui.
              </Typography>
            </Box>
          ) : (
            <List sx={{ overflowY: 'auto', flex: 1 }}>
              {notifications.map((n) => (
                <ListItem
                  key={n.id}
                  onClick={() => !n.lida && onMarkAsRead(n.id)}
                  sx={{
                    cursor: n.lida ? 'default' : 'pointer',
                    bgcolor: n.lida ? 'transparent' : 'action.hover',
                    alignItems: 'flex-start',
                  }}
                >
                  <ListItemText
                    primary={n.mensagem}
                    secondary={formatRelativeTime(n.dataEnvio)}
                    primaryTypographyProps={{
                      variant: 'body2',
                      fontWeight: n.lida ? 400 : 600,
                    }}
                  />
                  <ListItemSecondaryAction>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(n.id);
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          )}
        </Box>
      </Popover>
    </>
  );
}
