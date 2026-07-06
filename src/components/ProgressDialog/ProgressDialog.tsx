import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import type { TranslationProgress } from '../../types/translation';

interface ProgressDialogProps {
  open: boolean;
  progress: TranslationProgress;
  onCancel: () => void;
}

export function ProgressDialog({ open, progress, onCancel }: ProgressDialogProps) {
  const percentage =
    progress.total === 0 ? 0 : Math.round((progress.translated / progress.total) * 100);

  return (
    <Dialog open={open} maxWidth="xs" fullWidth>
      <DialogTitle>Translating...</DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <LinearProgress variant="determinate" value={percentage} aria-label="Translation progress" />
          <Typography color="text.secondary">
            {progress.translated} / {progress.total} unique strings
          </Typography>
          <Typography variant="h5" fontWeight={800}>
            {percentage}%
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button color="error" onClick={onCancel}>
          Cancel translation
        </Button>
      </DialogActions>
    </Dialog>
  );
}
