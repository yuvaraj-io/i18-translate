import TranslateOutlinedIcon from '@mui/icons-material/TranslateOutlined';
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { DownloadButton } from '../components/DownloadButton';
import { JsonPreview } from '../components/JsonPreview';
import { LanguageAutocomplete } from '../components/LanguageAutocomplete';
import { ProgressDialog } from '../components/ProgressDialog';
import { UploadBox } from '../components/UploadBox';
import { useTranslation } from '../hooks/useTranslation';
import { useTranslationStore } from '../store/translationStore';
import type { LanguageOption } from '../types/language';
import { AUTO_DETECT_LANGUAGE, languageList, sourceLanguageOptions } from '../utils/languageList';

interface TranslationFormValues {
  sourceLanguage: LanguageOption | null;
  targetLanguage: LanguageOption | null;
}

export default function Home() {
  const {
    uploadedFile,
    translatedData,
    progress,
    setUploadedFile,
    setTranslatedData,
    setProgress,
  } = useTranslationStore();
  const translation = useTranslation();

  const { control, handleSubmit, watch } = useForm<TranslationFormValues>({
    defaultValues: {
      sourceLanguage: AUTO_DETECT_LANGUAGE,
      targetLanguage: languageList.find((language) => language.code === 'fr') ?? null,
    },
  });

  const targetLanguage = watch('targetLanguage');

  const onSubmit = handleSubmit(({ sourceLanguage, targetLanguage }) => {
    if (!uploadedFile) {
      toast.error('Upload a JSON file before translating.');
      return;
    }

    if (!sourceLanguage || !targetLanguage) {
      toast.error('Choose both source and target languages.');
      return;
    }

    if (sourceLanguage.code === targetLanguage.code) {
      toast.error('Source and target languages must be different.');
      return;
    }

    translation.mutate(
      {
        data: uploadedFile.data,
        source: sourceLanguage.code,
        target: targetLanguage.code,
        onProgress: setProgress,
      },
      {
        onSuccess: (result) => {
          setTranslatedData(result.data);
          toast.success(
            `Translated ${result.translatedStrings} strings (${result.uniqueStrings} unique).`,
          );
        },
        onError: (error) => {
          const isAbort = error.name === 'AbortError';
          toast[isAbort ? 'success' : 'error'](
            isAbort ? 'Translation cancelled.' : error.message || 'Translation failed.',
          );
        },
      },
    );
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={0} color="transparent">
        <Toolbar>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <TranslateOutlinedIcon color="primary" />
            <Typography variant="h6" fontWeight={900}>
              React i18n Translation Studio
            </Typography>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h1">React i18n Translation Studio</Typography>
            <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 780 }}>
              Upload a translation JSON file, translate only string values, preserve everything else,
              and download the translated result.
            </Typography>
          </Box>

          <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider' }}>
            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              <Stack spacing={3} component="form" onSubmit={onSubmit}>
                <UploadBox uploadedFile={uploadedFile} onUpload={setUploadedFile} />

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Controller
                      name="sourceLanguage"
                      control={control}
                      render={({ field }) => (
                        <LanguageAutocomplete
                          label="Source Language"
                          options={sourceLanguageOptions}
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Controller
                      name="targetLanguage"
                      control={control}
                      render={({ field }) => (
                        <LanguageAutocomplete
                          label="Target Language"
                          options={languageList}
                          value={field.value}
                          onChange={field.onChange}
                          disableAutoDetect
                        />
                      )}
                    />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, lg: translatedData ? 6 : 12 }}>
                    <JsonPreview data={uploadedFile?.data ?? null} title="JSON Preview" />
                  </Grid>
                  {translatedData ? (
                    <Grid size={{ xs: 12, lg: 6 }}>
                      <JsonPreview data={translatedData} title="Translated Preview" />
                    </Grid>
                  ) : null}
                </Grid>

                <Divider />

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1.5}
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                  justifyContent="space-between"
                >
                  <Typography color="text.secondary">
                    {uploadedFile
                      ? 'Ready to translate string values in the uploaded JSON.'
                      : 'Upload a JSON file to begin.'}
                  </Typography>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={<TranslateOutlinedIcon />}
                      disabled={!uploadedFile || translation.isPending}
                    >
                      Translate
                    </Button>
                    <DownloadButton
                      data={translatedData}
                      targetLanguage={targetLanguage?.code ?? 'target'}
                      indentation={uploadedFile?.indentation ?? 2}
                    />
                  </Stack>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>

      <ProgressDialog
        open={translation.isPending}
        progress={progress}
        onCancel={translation.cancel}
      />
    </Box>
  );
}
