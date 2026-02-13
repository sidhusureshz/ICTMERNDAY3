import React from 'react'
import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <AppBar position='static'>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          StudentApp
        </Typography>
        <Link to="/view">
            <Button  variant='contained' color='info'>View</Button></Link>&nbsp;&nbsp;
            <Link to="/add">
            <Button  variant='contained' color='info'>Add</Button></Link>&nbsp;&nbsp;
      </Toolbar>
    </AppBar>
  )
}

export default NavBar

