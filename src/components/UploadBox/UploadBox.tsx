import { useCallback, useState } from 'react';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import { z } from 'zod';
import type { UploadedJsonFile } from '../../types/translation';
import { detectIndentation } from '../../utils/jsonTraversal';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

const fileSchema = z
  .instanceof(File)
  .refine((file) => file.name.toLowerCase().endsWith('.json'), 'Only .json files are supported.')
  .refine((file) => file.size <= MAX_FILE_SIZE, 'JSON files must be 10MB or smaller.');

interface UploadBoxProps {
  uploadedFile: UploadedJsonFile | null;
  onUpload: (file: UploadedJsonFile) => void;
}

export function UploadBox({ uploadedFile, onUpload }: UploadBoxProps) {
  const [error, setError] = useState<string | null>(null);

  const parseFile = useCallback(
    async (file: File) => {
      setError(null);

      const validation = fileSchema.safeParse(file);
      if (!validation.success) {
        setError(validation.error.issues[0]?.message ?? 'Invalid file.');
        return;
      }

      try {
        const buffer = await file.arrayBuffer();
        const rawText = new TextDecoder('utf-8', { fatal: true }).decode(buffer);
        const data = JSON.parse(rawText);

        onUpload({
          name: file.name,
          size: file.size,
          rawText,
          data,
          indentation: detectIndentation(rawText),
          hasTrailingNewline: rawText.endsWith('\n'),
        });
      } catch (readError) {
        setError(
          readError instanceof SyntaxError
            ? 'The file is not valid JSON.'
            : 'The file must be valid UTF-8 text.',
        );
      }
    },
    [onUpload],
  );

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const [file] = acceptedFiles;
      if (file) {
        void parseFile(file);
      }
    },
    [parseFile],
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { 'application/json': ['.json'] },
    maxFiles: 1,
    noClick: true,
    noKeyboard: true,
    onDropRejected: () => setError('Please upload one valid .json file up to 10MB.'),
  });

  return (
    <Stack spacing={1.5}>
      <Box
        {...getRootProps()}
        sx={{
          border: '1.5px dashed',
          borderColor: isDragActive ? 'primary.main' : 'divider',
          bgcolor: isDragActive ? 'primary.50' : 'background.default',
          borderRadius: 2,
          p: { xs: 3, md: 4 },
          textAlign: 'center',
          transition: 'border-color 160ms ease, background-color 160ms ease',
        }}
      >
        <input {...getInputProps()} aria-label="Upload JSON translation file" />
        <CloudUploadOutlinedIcon color="primary" sx={{ fontSize: 44, mb: 1 }} />
        <Typography variant="h6" fontWeight={800}>
          Drop your JSON file here
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
          UTF-8 encoded .json, maximum 10MB
        </Typography>
        <Button variant="contained" onClick={open}>
          Browse files
        </Button>
      </Box>

      {uploadedFile ? (
        <Chip
          icon={<InsertDriveFileOutlinedIcon />}
          label={`${uploadedFile.name} (${(uploadedFile.size / 1024).toFixed(1)} KB)`}
          sx={{ alignSelf: 'flex-start' }}
        />
      ) : null}

      {error ? (
        <Typography color="error" role="alert">
          {error}
        </Typography>
      ) : null}
    </Stack>
  );
}
