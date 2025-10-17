import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  makeStyles
} from '@material-ui/core';
import axios from 'axios';

const useStyles = makeStyles((theme) => ({
  root: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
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
  cardMedia: {
    paddingTop: '56.25%', // 16:9
  },
  cardContent: {
    flexGrow: 1,
  },
  filters: {
    marginBottom: theme.spacing(4),
  },
  filterItem: {
    marginRight: theme.spacing(2),
  },
}));

function Courses() {
  const classes = useStyles();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    level: '',
    search: '',
    sort: 'newest'
  });

  useEffect(() => {
    fetchCourses();
  }, [filters]);

  const fetchCourses = async () => {
    try {
      const params = new URLSearchParams(filters);
      const response = await axios.get(`/api/courses?${params}`);
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <Container className={classes.root}>
      {/* Filters */}
      <Grid container spacing={3} className={classes.filters}>
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="ابحث عن دورة"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>المستوى</InputLabel>
            <Select
              name="level"
              value={filters.level}
              onChange={handleFilterChange}
            >
              <MenuItem value="">الكل</MenuItem>
              <MenuItem value="beginner">مبتدئ</MenuItem>
              <MenuItem value="intermediate">متوسط</MenuItem>
              <MenuItem value="advanced">متقدم</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>الترتيب حسب</InputLabel>
            <Select
              name="sort"
              value={filters.sort}
              onChange={handleFilterChange}
            >
              <MenuItem value="newest">الأحدث</MenuItem>
              <MenuItem value="price">السعر</MenuItem>
              <MenuItem value="rating">التقييم</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {/* Courses Grid */}
      <Grid container spacing={4}>
        {loading ? (
          <Typography>جاري التحميل...</Typography>
        ) : courses.length === 0 ? (
          <Typography>لا توجد دورات متاحة</Typography>
        ) : (
          courses.map((course) => (
            <Grid item key={course._id} xs={12} sm={6} md={4}>
              <Card className={classes.card}>
                <CardMedia
                  className={classes.cardMedia}
                  image={course.thumbnail}
                  title={course.title}
                />
                <CardContent className={classes.cardContent}>
                  <Typography gutterBottom variant="h5" component="h2">
                    {course.title}
                  </Typography>
                  <Typography>
                    {course.description.substring(0, 150)}...
                  </Typography>
                  <Typography color="textSecondary">
                    المستوى: {course.level}
                  </Typography>
                  <Typography color="primary" variant="h6">
                    {course.price} $
                  </Typography>
                </CardContent>
                <Button
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={() => window.location.href = `/courses/${course._id}`}
                >
                  عرض التفاصيل
                </Button>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Container>
  );
}

export default Courses;
