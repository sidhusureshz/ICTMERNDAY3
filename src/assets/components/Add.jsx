import { Box, TextField, Button } from '@mui/material'
import React from 'react'

const Add = () => {
  return (
    <Box sx={{ width: 400, mx: 'auto', mt: 4 }}>
      <TextField fullWidth margin="normal" placeholder="Name" />
      <TextField fullWidth margin="normal" type="number" placeholder="Age" />
      <TextField fullWidth margin="normal" type="number" placeholder="Mark" />
      <TextField fullWidth margin="normal" placeholder="Department" />
      <Button variant="contained" fullWidth sx={{ mt: 2 }}>Submit</Button>
    </Box>
  )
}

export default Add

