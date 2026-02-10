import { AppBar, Box, CardMedia, Container, Grid, IconButton, Paper, Toolbar, Typography, Card, CardContent, CardActions, BottomNavigation, BottomNavigationAction, Dialog, DialogTitle, DialogContent, DialogContentText, TextField, DialogActions } from '@mui/material';
import './App.css'
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import { ThemeProvider, createTheme, easing } from '@mui/material/styles';
import LayersIcon from '@mui/icons-material/Layers';
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FolderIcon from '@mui/icons-material/Folder';
import { useState } from 'react';

function App() {
  const [value, setValue] = useState("recents");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  }

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  }

  const handleClose = () => {
    setOpen(false);
  }

  const customTheme = createTheme({

    palette: {
      primary: {
        light: '#757ce8',
        main: '#3f50b5',
        dark: '#002884',
        contrastText: '#fff',
      },
      secondary: {
        light: '#ff7961',
        main: '#f44336',
        dark: '#ba000d',
        contrastText: '#000',
      },
    },
  });

  const cards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

  return (
    <>
      <ThemeProvider theme={customTheme}>
        <AppBar position='fixed' sx={{ bgcolor: customTheme.palette.primary.main }}>
          <Container fixed>
            <Toolbar>
              <IconButton sx={{ mr: 1 }} edge="start" color='inherit' aria-label='menu'>
                <MenuIcon />
              </IconButton>

              <Typography variant="h6" sx={{ ml: 1 }} >
                Material UI prac
              </Typography>

              <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                <Button sx={{
                  color: customTheme.palette.primary.light,
                  borderColor: customTheme.palette.primary.light,
                  backgroundColor: customTheme.palette.primary.dark,
                  '&:hover': {
                    borderColor: customTheme.palette.primary.dark,
                    backgroundColor: customTheme.palette.primary.main,
                  },
                }} variant='outlined' onClick={handleClickOpen}>Log in</Button>

                <Dialog open={open} onClose={handleClose} aria-labelledby='form-dialog-title'>
                  <DialogTitle id="form-dialog-title">Log in</DialogTitle>
                  <DialogContent>
                    <DialogContentText>Log in to see information</DialogContentText>
                    <TextField autoFocus margin='dense' id="name" label="Email Adress" type='email' fullWidth />
                    <TextField autoFocus margin='dense' id="password" label="Password" type='password' fullWidth />
                  </DialogContent>

                  <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleClose}>Log in</Button>
                  </DialogActions>
                </Dialog>

                <Button color='secondary' variant='contained'>Sign up</Button>
              </Box>

            </Toolbar>
          </Container>
        </AppBar>
        <main>
          <Paper
            sx={{
              position: 'relative',
              color: '#fff',
              backgroundImage: 'url(/bg.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              minHeight: 400,
              display: 'flex',
              alignItems: 'center',
            }}
            style={{
              position: 'relative',
            }}
          >
            <Container fixed>
              <Grid container>
                <Grid item md={6} sx={{ textAlign: "left" }}>
                  <div>
                    <Typography
                      component="h1"
                      variant='h2'
                      color='inherit'
                      gutterBottom
                    >
                      Material UI prac
                    </Typography>

                    <Typography
                      component="h5"
                      variant='h5'
                      color='inherit'
                    >
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Itaque quibusdam voluptate commodi? Consequuntur consequatur
                      fuga accusantium alias dolore quisquam ipsa vel culpa impedit
                      tempore saepe, est, mollitia adipisci doloribus iusto!
                    </Typography>
                    <Button
                      variant='contained' color='secondary' sx={{ mt: 2 }}
                    >
                      Learn more
                    </Button>
                  </div>
                </Grid>
              </Grid>
            </Container>
          </Paper>

          {/* <div>
            <Container maxWidth="sm">
              <Typography variant='h2' align='center' color='textPrimary' gutterBottom>
                Material UI prac
              </Typography>
              <div>
                <Grid container spacing={3} justifyContent="center">
                  <Grid item>
                    <Button variant='contained' color='primary'>Start Now</Button>
                  </Grid>
                  <Grid item>
                    <Button variant='outlined' color='primary'>Learn More</Button>
                  </Grid>
                </Grid>
              </div>
            </Container>
          </div> */}

          <Container sx={{ py: 4 }} maxWidth="md">
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: 3,
                justifyItems: 'stretch'
              }}
            >
              {cards.map((card) => (
                <Card key={card} sx={{
                  height: '100%',
                  transition: "0.2s",
                  border: `1px solid transparent`,
                  '&:hover': {
                    scale: 1.05,
                    border: `1px solid ${customTheme.palette.primary.main}`
                  },
                }}>
                  <CardMedia
                    component="img"
                    image="/bg.jpg"
                    alt="random"
                    height="140"
                    sx={{ borderRadius: 1 }}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5">
                      Blog post
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Blog post content
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
                    <Box>
                      <Button size="small">View</Button>
                      <Button size="small">Edit</Button>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1, mr: 1 }}>
                      <LayersIcon />
                      <PlayCircleFilledIcon />
                    </Box>
                  </CardActions>
                </Card>
              ))}
            </Box>
          </Container>
        </main>

        <footer>
          <Typography variant='h6' align='center' gutterBottom>
            Footer
          </Typography>
          <BottomNavigation value={value} onChange={handleChange}>
            <BottomNavigationAction
              label="Recents"
              value="recents"
              icon={<RestoreIcon />}
            />

            <BottomNavigationAction
              label="Favorites"
              value="favorites"
              icon={<FavoriteIcon />}
            />

            <BottomNavigationAction
              label="Nearby"
              value="nearby"
              icon={<FolderIcon />}
            />

            <BottomNavigationAction
              label="Folder"
              value="folder"
              icon={<RestoreIcon />}
            />
          </BottomNavigation>
          <Typography align='center' color='textSecondary' component="p" variant='subtitle1'>
            Material UI prac by zzavalii
          </Typography>
        </footer>
      </ThemeProvider>
    </>
  )
}

export default App
