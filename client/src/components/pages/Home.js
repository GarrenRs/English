import React from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button,
  makeStyles 
} from '@material-ui/core';
import { 
  VideoLibrary, 
  LiveTv, 
  Assessment, 
  SportsEsports 
} from '@material-ui/icons';

const useStyles = makeStyles((theme) => ({
  hero: {
    padding: theme.spacing(8, 0, 6),
    backgroundColor: theme.palette.primary.main,
    color: '#fff',
  },
  card: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    transition: '0.3s',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: theme.shadows[4],
    },
  },
  icon: {
    fontSize: 40,
    marginBottom: theme.spacing(2),
  },
}));

function Home() {
  const classes = useStyles();

  const features = [
    {
      icon: <VideoLibrary className={classes.icon} />,
      title: 'Video Lessons',
      description: 'Access high-quality recorded lessons at your own pace',
    },
    {
      icon: <LiveTv className={classes.icon} />,
      title: 'Live Sessions',
      description: 'Join interactive live classes with expert teachers',
    },
    {
      icon: <Assessment className={classes.icon} />,
      title: 'Assessments',
      description: 'Track your progress with regular tests and exercises',
    },
    {
      icon: <SportsEsports className={classes.icon} />,
      title: 'Learning Games',
      description: 'Practice English through fun and engaging games',
    },
  ];

  return (
    <>
      <div className={classes.hero}>
        <Container maxWidth="sm">
          <Typography component="h1" variant="h2" align="center" gutterBottom>
            Learn English Online
          </Typography>
          <Typography variant="h5" align="center" paragraph>
            Master English with our comprehensive learning platform
          </Typography>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Button variant="contained" color="secondary" size="large">
              Start Learning
            </Button>
          </div>
        </Container>
      </div>
      
      <Container maxWidth="lg" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item key={index} xs={12} sm={6} md={3}>
              <Card className={classes.card}>
                <CardContent style={{ textAlign: 'center' }}>
                  {feature.icon}
                  <Typography gutterBottom variant="h5" component="h2">
                    {feature.title}
                  </Typography>
                  <Typography>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export default Home;
