import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
  IconButton,
  Slider,
  Grid,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { CATEGORY_PRESETS, fontMono } from '../theme/tokens';

interface MuiNewHabitModalProps {
  onClose: () => void;
  onSave: (habit: {
    name: string;
    category: string;
    icon: string;
    color: string;
    goal: number;
  }) => void;
  editingHabit?: {
    name: string;
    category: string;
    goal: number;
  } | null;
}

export function MuiNewHabitModal({ onClose, onSave, editingHabit = null }: MuiNewHabitModalProps) {
  const isEditing = Boolean(editingHabit);
  const initialCategory =
    CATEGORY_PRESETS.find((c) => c.name === editingHabit?.category) ?? CATEGORY_PRESETS[0];

  const [name, setName] = useState(editingHabit?.name ?? '');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [goal, setGoal] = useState(editingHabit?.goal ?? 7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      category: selectedCategory.name,
      icon: selectedCategory.icon,
      color: selectedCategory.color,
      goal,
    });
    onClose();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5">{isEditing ? 'Editar Hábito' : 'Novo Hábito'}</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
              fullWidth
              label="Nome do hábito"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Meditar 10 minutos"
              required
            />

            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Categoria
              </Typography>
              <Grid container spacing={1}>
                {CATEGORY_PRESETS.map((cat) => {
                  const selected = selectedCategory.name === cat.name;
                  return (
                    <Grid item xs={3} key={cat.name}>
                      <Box
                        onClick={() => setSelectedCategory(cat)}
                        sx={{
                          p: 1.25,
                          borderRadius: 2,
                          border: '1.5px solid',
                          borderColor: selected ? cat.color : 'divider',
                          bgcolor: selected ? `${cat.color}14` : 'transparent',
                          cursor: 'pointer',
                          textAlign: 'center',
                          transition: 'all 0.15s',
                          '&:hover': { borderColor: cat.color },
                        }}
                      >
                        <Typography fontSize="1.4rem" sx={{ lineHeight: 1 }}>
                          {cat.icon}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{ fontSize: '0.65rem', display: 'block', mt: 0.25 }}
                          color={selected ? undefined : 'text.secondary'}
                        >
                          {cat.name}
                        </Typography>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>

            <Box>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Meta semanal:{' '}
                <Typography component="span" sx={{ fontFamily: fontMono, fontWeight: 700 }}>
                  {goal}
                </Typography>{' '}
                {goal === 1 ? 'dia' : 'dias'}
              </Typography>
              <Slider
                value={goal}
                onChange={(_, value) => setGoal(value as number)}
                min={1}
                max={7}
                marks
                valueLabelDisplay="auto"
                sx={{ color: selectedCategory.color }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">
                  1 dia
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  7 dias
                </Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={onClose} variant="outlined">
            Cancelar
          </Button>
          <Button type="submit" variant="contained">
            {isEditing ? 'Salvar Alterações' : 'Criar Hábito'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
