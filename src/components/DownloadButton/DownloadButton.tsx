import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import { Button } from '@mui/material';
import type { JsonValue } from '../../types/translation';
import { downloadJson } from '../../utils/downloadJson';

interface DownloadButtonProps {
  data: JsonValue | null;
  targetLanguage: string;
  indentation: number | '\t';
}

export function DownloadButton({ data, targetLanguage, indentation }: DownloadButtonProps) {
  return (
    <Button
      variant="contained"
      color="secondary"
      startIcon={<DownloadOutlinedIcon />}
      disabled={!data}
      onClick={() => {
        if (data) {
          downloadJson(data, `translation-${targetLanguage}.json`, indentation);
        }
      }}
    >
      Download JSON
    </Button>
  );
}
