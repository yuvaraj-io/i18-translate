import { Fragment, useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Box, Collapse, IconButton, Stack, Typography } from '@mui/material';
import type { JsonValue } from '../../types/translation';

interface JsonPreviewProps {
  data: JsonValue | null;
  title: string;
}

interface JsonNodeProps {
  name?: string;
  value: JsonValue;
  depth?: number;
}

const primitiveColor = (value: JsonValue) => {
  if (typeof value === 'string') return '#166534';
  if (typeof value === 'number') return '#7c2d12';
  if (typeof value === 'boolean') return '#1d4ed8';
  return '#6b7280';
};

const renderPrimitive = (value: JsonValue) => (
  <Box component="span" sx={{ color: primitiveColor(value) }}>
    {typeof value === 'string' ? `"${value}"` : String(value)}
  </Box>
);

function JsonNode({ name, value, depth = 0 }: JsonNodeProps) {
  const [expanded, setExpanded] = useState(depth < 2);
  const isExpandable = value !== null && typeof value === 'object';
  const entries = Array.isArray(value)
    ? value.map((item, index) => [String(index), item] as const)
    : isExpandable
      ? Object.entries(value)
      : [];
  const openSymbol = Array.isArray(value) ? '[' : '{';
  const closeSymbol = Array.isArray(value) ? ']' : '}';

  if (!isExpandable) {
    return (
      <Box sx={{ pl: depth * 2, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
        {name ? <Box component="span" sx={{ color: '#9333ea' }}>{`"${name}": `}</Box> : null}
        {renderPrimitive(value)}
      </Box>
    );
  }

  return (
    <Box sx={{ pl: depth * 2 }}>
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <IconButton
          size="small"
          onClick={() => setExpanded((current) => !current)}
          aria-label={expanded ? 'Collapse JSON node' : 'Expand JSON node'}
        >
          {expanded ? <ExpandMoreIcon fontSize="inherit" /> : <ChevronRightIcon fontSize="inherit" />}
        </IconButton>
        <Box component="span">
          {name ? <Box component="span" sx={{ color: '#9333ea' }}>{`"${name}": `}</Box> : null}
          <Box component="span" sx={{ color: '#111827' }}>
            {openSymbol}
            {!expanded && ` ${entries.length} item${entries.length === 1 ? '' : 's'} `}
            {!expanded && closeSymbol}
          </Box>
        </Box>
      </Stack>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        {entries.map(([key, child], index) => (
          <Fragment key={`${key}-${index}`}>
            <JsonNode name={Array.isArray(value) ? undefined : key} value={child} depth={depth + 1} />
          </Fragment>
        ))}
        <Box sx={{ pl: (depth + 1) * 2, color: '#111827' }}>{closeSymbol}</Box>
      </Collapse>
    </Box>
  );
}

export function JsonPreview({ data, title }: JsonPreviewProps) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={800} sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Box
        role="region"
        aria-label={title}
        sx={{
          bgcolor: '#f8fafc',
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          color: '#111827',
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
          fontSize: 13,
          maxHeight: 420,
          overflow: 'auto',
          p: 2,
        }}
      >
        {data ? (
          <JsonNode value={data} />
        ) : (
          <Typography color="text.secondary">Upload a JSON file to preview it here.</Typography>
        )}
      </Box>
    </Box>
  );
}
