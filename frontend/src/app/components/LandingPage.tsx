import { Box, Button, Container, Typography, Stack } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { BrandMark } from './BrandMark';
import { PunchStrip } from './PunchStrip';
import { fontMono } from '../theme/tokens';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onNavigateToSignup: () => void;
}

const SAMPLE_PROGRESS = [true, true, false, true, true, true, true];

const FEATURES = [
  {
    icon: '✓',
    title: 'Carimbe o dia',
    description: 'Um toque marca o hábito de hoje. Sem formulário, sem fricção.',
  },
  {
    icon: '🔥',
    title: 'Não quebre a corrente',
    description: 'A sequência cresce carimbo a carimbo — e avisa quando ela corre risco.',
  },
  {
    icon: '📊',
    title: 'Enxergue o padrão',
    description: 'Gráficos reais por hábito e categoria, sem precisar adivinhar.',
  },
];

export function LandingPage({ onNavigateToLogin, onNavigateToSignup }: LandingPageProps) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: 'background.default',
        backgroundImage: (t) =>
          `repeating-linear-gradient(to bottom, transparent, transparent 35px, ${t.palette.divider} 35px, ${t.palette.divider} 36px)`,
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 6, md: 4 }} alignItems="center">
            {/* Coluna do texto */}
            <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  mb: 4,
                  justifyContent: { xs: 'center', md: 'flex-start' },
                }}
              >
                <BrandMark size={44} />
                <Typography sx={{ fontFamily: fontMono, fontWeight: 600, letterSpacing: '0.06em' }}>
                  HABBIT TRACKER
                </Typography>
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.6rem', md: '3.6rem' },
                  fontStyle: 'italic',
                  lineHeight: 1.05,
                  mb: 3,
                }}
              >
                Sua rotina,
                <br />
                carimbada todo dia.
              </Typography>

              <Typography
                variant="h6"
                sx={{ color: 'text.secondary', fontWeight: 400, mb: 5, maxWidth: 460 }}
              >
                Um cartão de hábitos simples: você marca, a sequência cresce, o progresso fica
                visível. Sem planilha, sem complicação.
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ maxWidth: 420, mx: { xs: 'auto', md: 0 } }}
              >
                <Button
                  variant="contained"
                  size="large"
                  onClick={onNavigateToSignup}
                  endIcon={<ArrowForward />}
                  sx={{ py: 1.5, px: 3 }}
                >
                  Começar agora
                </Button>
                <Button variant="outlined" size="large" onClick={onNavigateToLogin} sx={{ py: 1.5, px: 3 }}>
                  Já tenho conta
                </Button>
              </Stack>
            </Box>

            {/* Coluna da ilustração: a metáfora do app em ação */}
            <Box sx={{ flex: 1, width: '100%', maxWidth: 380 }}>
              <Box
                sx={{
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  p: 3,
                  boxShadow: (t) => `5px 6px 0 ${t.palette.divider}`,
                  transform: { md: 'rotate(-1.5deg)' },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      border: '1.5px solid',
                      borderColor: 'primary.main',
                      bgcolor: 'action.hover',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                    }}
                  >
                    💧
                  </Box>
                  <Box>
                    <Typography variant="body1" fontWeight={600}>
                      Beber água
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Saúde
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 0.75,
                    mb: 2.5,
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 1.5,
                    bgcolor: 'action.hover',
                  }}
                >
                  <Typography
                    sx={{ fontFamily: fontMono, fontWeight: 700, fontSize: '1.1rem', color: 'primary.main' }}
                  >
                    12
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    dias de sequência
                  </Typography>
                </Box>

                <PunchStrip progress={SAMPLE_PROGRESS} color="#3A5A8C" />
              </Box>

              <Typography
                variant="caption"
                sx={{ display: 'block', textAlign: 'center', mt: 2, color: 'text.secondary' }}
              >
                assim que cada hábito aparece no seu painel
              </Typography>
            </Box>
          </Stack>

          {/* Recursos */}
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={4}
            sx={{ mt: { xs: 8, md: 12 }, pt: 6, borderTop: '1px solid', borderColor: 'divider' }}
          >
            {FEATURES.map((f) => (
              <Box key={f.title} sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    border: '1.5px solid',
                    borderColor: 'primary.main',
                    bgcolor: 'action.hover',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    mb: 1.5,
                    mx: { xs: 'auto', md: 0 },
                  }}
                >
                  {f.icon}
                </Box>
                <Typography variant="h6" sx={{ fontSize: '1.05rem', mb: 0.5 }}>
                  {f.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {f.description}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Container>
      </Box>
  );
}
