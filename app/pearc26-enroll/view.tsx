'use client';

import { useState, type FormEvent } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';

type AccessCodeViewProps = {
  /** Hex SHA-256 digest of the access code. */
  codeHash: string;
  /** Where a correct code sends the visitor. */
  redirectUrl: string;
  prompt: string;
};

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

/** Asks for an access code and, when its SHA-256 matches, forwards to the redirect URL. */
export default function AccessCodeView({ codeHash, redirectUrl, prompt }: AccessCodeViewProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!window.crypto?.subtle) {
      setError('Your browser does not support this access check. Please use a modern browser.');
      return;
    }

    try {
      if ((await sha256Hex(code.trim())) === codeHash) {
        window.location.href = redirectUrl;
      } else {
        setError('Incorrect access code. Please try again.');
      }
    } catch {
      setError('Unable to verify access code in this browser/context.');
    }
  };

  return (
    <Box component='form' onSubmit={onSubmit} noValidate sx={{ mt: 3 }}>
      <Typography component='label' htmlFor='access-code' sx={{ display: 'block', mb: 2 }}>
        {prompt}
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <TextField
          id='access-code'
          type='password'
          autoComplete='off'
          autoFocus
          size='small'
          value={code}
          onChange={(event) => setCode(event.target.value)}
          error={error !== null}
          slotProps={{ htmlInput: { 'aria-describedby': 'access-error' } }}
          sx={{ width: '60%' }}
        />
        <Button type='submit' variant='contained'>
          Submit
        </Button>
      </Box>
      <Typography
        id='access-error'
        role='alert'
        sx={{ color: 'error.main', mt: 1.5, minHeight: '1.5em' }}
      >
        {error ?? ''}
      </Typography>
    </Box>
  );
}
